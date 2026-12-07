// Modul Three.js WebGL untuk patung kinetik obsidian & partikel spasial interaktif
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';

// Inisialisasi scene WebGL dengan fallback aman jika browser tidak mendukung WebGL
function initThreeScene() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

  // Cek preferensi pengurangan animasi dari sistem operasi pengguna
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (_err) {
    // Jika konteks WebGL gagal dibuat, aktifkan latar CSS cadangan tanpa error
    document.body.classList.add('webgl-fallback');
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 7.6);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Grup utama agar seluruh elemen 3D bisa digerakkan harmonis mengikuti scroll & kursor
  const sculptureGroup = new THREE.Group();
  scene.add(sculptureGroup);

  // 1. Inti patung kinetik dengan custom GLSL Shader (metallic obsidian + Fresnel rim)
  const vertexShader = `
    uniform float uTime;
    uniform vec2 uPointer;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying float vDisplacement;

    void main() {
      // Pergeseran organik halus berbasis fungsi trigonometri 3D
      float freq = 1.65;
      float waveA = sin(position.x * freq + uTime * 0.65) * cos(position.y * freq - uTime * 0.45);
      float waveB = sin(position.z * 2.1 - uTime * 0.55) * 0.5;
      float pointerBoost = 1.0 + length(uPointer) * 0.22;
      float displacement = (waveA + waveB) * 0.12 * pointerBoost;

      vec3 newPosition = position + normal * displacement;
      vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);

      vNormal = normalize(normalMatrix * normal);
      vViewPosition = -mvPosition.xyz;
      vDisplacement = displacement;

      gl_Position = projectionMatrix * mvPosition;
    }
  `;

  const fragmentShader = `
    uniform vec2 uPointer;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying float vDisplacement;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);

      // Efek Fresnel di tepi siluet untuk nuansa titanium-kaca gelap
      float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.1);

      // Cahaya kunci halus dari arah kanan atas mengikuti kursor
      vec3 lightDir = normalize(vec3(0.65 + uPointer.x * 0.35, 0.75 + uPointer.y * 0.25, 0.85));
      float diffuse = max(dot(normal, lightDir), 0.0);

      vec3 obsidianBase = vec3(0.043, 0.051, 0.078); // #0B0D14
      vec3 cobaltMid = vec3(0.16, 0.23, 0.36);
      vec3 iceRim = vec3(0.576, 0.773, 0.992);       // #93C5FD
      vec3 crispHighlight = vec3(0.957, 0.957, 0.961); // #F4F4F5

      vec3 color = obsidianBase + cobaltMid * diffuse * 0.42;
      color = mix(color, iceRim, fresnel * 0.72);
      color += crispHighlight * pow(fresnel, 5.0) * 0.45;
      color += iceRim * smoothstep(0.06, 0.18, vDisplacement) * 0.14;

      gl_FragColor = vec4(color, 0.96);
    }
  `;

  const coreGeometry = new THREE.IcosahedronGeometry(1.52, 48);
  const coreUniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) }
  };
  const coreMaterial = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: coreUniforms,
    transparent: true
  });
  const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
  sculptureGroup.add(coreMesh);

  // 2. Sangkar wireframe arsitektural di bagian luar inti
  const cageBaseGeo = new THREE.IcosahedronGeometry(2.14, 2);
  const cageEdgesGeo = new THREE.EdgesGeometry(cageBaseGeo);
  const cageMaterial = new THREE.LineBasicMaterial({
    color: 0xe4e4e7,
    transparent: true,
    opacity: 0.15
  });
  const cageMesh = new THREE.LineSegments(cageEdgesGeo, cageMaterial);
  sculptureGroup.add(cageMesh);

  // 3. Dua cincin orbital tipis presisi
  const ringMatA = new THREE.MeshBasicMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.34
  });
  const ringMatB = new THREE.MeshBasicMaterial({
    color: 0xf4f4f5,
    transparent: true,
    opacity: 0.18
  });

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.006, 12, 160), ringMatA);
  ringA.rotation.x = Math.PI * 0.36;
  ringA.rotation.y = Math.PI * 0.14;
  sculptureGroup.add(ringA);

  const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.005, 12, 180), ringMatB);
  ringB.rotation.x = -Math.PI * 0.28;
  ringB.rotation.z = Math.PI * 0.22;
  sculptureGroup.add(ringB);

  // 4. Medan partikel spasial di latar belakang (~550 titik)
  const particleCount = 550;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const radius = 3.8 + Math.random() * 8.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    particlePositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    particlePositions[i3 + 1] = (Math.random() - 0.5) * 9.5;
    particlePositions[i3 + 2] = radius * Math.cos(phi) - 2.0;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xd4d4d8,
    size: 0.024,
    transparent: true,
    opacity: 0.45,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // State kursor dan scroll dengan interpolasi halus
  const targetPointer = new THREE.Vector2(0, 0);
  const smoothedPointer = new THREE.Vector2(0, 0);
  let targetScroll = 0;
  let smoothedScroll = 0;

  function updateScrollProgress() {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  }

  window.addEventListener('pointermove', (e) => {
    targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Penyesuaian posisi responsif antara layar lebar/tablet (kanan hero) dan mobile (tengah halus)
  function applyLayoutTransform(scrollProgress) {
    const w = window.innerWidth;
    const isDesktop = w >= 1024;
    const isTablet = w >= 768 && w < 1024;
    const heroX = isDesktop ? 2.35 : isTablet ? 1.65 : 0.0;
    const heroY = isDesktop || isTablet ? 0.05 : 0.85;
    const scaleBase = isDesktop ? 1.0 : isTablet ? 0.86 : 0.7;

    // Koreografi scroll: hero di kanan -> meredup ke tengah saat baca paket/karya -> naik lembut di kontak
    const midBlend = Math.sin(scrollProgress * Math.PI);
    const posX = THREE.MathUtils.lerp(heroX, isDesktop || isTablet ? 0.45 : 0.0, midBlend);
    const posY = THREE.MathUtils.lerp(heroY, -0.25, midBlend) + scrollProgress * 0.45;
    const posZ = -midBlend * 1.45;

    sculptureGroup.position.set(posX, posY, posZ);
    sculptureGroup.scale.setScalar(scaleBase - midBlend * 0.1);
  }

  function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    applyLayoutTransform(smoothedScroll);
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    }
  }

  window.addEventListener('resize', handleResize);

  // Jika pengguna memilih reduced-motion, render 1 frame statis yang tajam
  if (prefersReducedMotion) {
    applyLayoutTransform(0);
    renderer.render(scene, camera);
    return;
  }

  const clock = new THREE.Clock();
  let animationFrameId = null;

  function animate() {
    if (document.hidden) {
      animationFrameId = null;
      return;
    }

    const elapsed = clock.getElapsedTime();

    // Redam pergerakan kursor dan scroll agar terasa berat & presisi
    smoothedPointer.x += (targetPointer.x - smoothedPointer.x) * 0.05;
    smoothedPointer.y += (targetPointer.y - smoothedPointer.y) * 0.05;
    smoothedScroll += (targetScroll - smoothedScroll) * 0.06;

    coreUniforms.uTime.value = elapsed;
    coreUniforms.uPointer.value.copy(smoothedPointer);

    applyLayoutTransform(smoothedScroll);

    // Rotasi halus independen antara inti, sangkar wireframe, dan cincin orbital
    sculptureGroup.rotation.y = elapsed * 0.1 + smoothedPointer.x * 0.32 + smoothedScroll * 1.4;
    sculptureGroup.rotation.x = Math.sin(elapsed * 0.15) * 0.08 - smoothedPointer.y * 0.22;

    cageMesh.rotation.y = -elapsed * 0.14;
    cageMesh.rotation.z = elapsed * 0.06;

    ringA.rotation.z = elapsed * 0.18;
    ringB.rotation.y = -elapsed * 0.15;

    particles.rotation.y = elapsed * 0.02 + smoothedPointer.x * 0.05;
    particles.rotation.x = smoothedPointer.y * 0.03;

    renderer.render(scene, camera);
    animationFrameId = requestAnimationFrame(animate);
  }

  // Jeda animasi saat tab tidak aktif demi efisiensi baterai
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && animationFrameId === null) {
      clock.getDelta();
      animate();
    }
  });

  animate();
}

initThreeScene();
