// Kamus terjemahan antarmuka Bahasa Indonesia (default) dan Bahasa Inggris
const translations = {
  id: {
    nav_services: 'Layanan',
    nav_projects: 'Proyek',
    nav_process: 'Alur Kerja',
    nav_contact: 'Kontak',
    nav_cta: 'Diskusi Proyek',
    nav_toggle_aria: 'Buka menu navigasi',
    hero_status: 'Tersedia untuk Freelance & Remote • 5–15 jam/minggu',
    hero_title:
      'Solusi Cepat untuk <span class="text-accent">Integrasi Midtrans</span>, Aplikasi <span class="text-accent">Flutter</span>, <span class="text-accent">AI/RAG</span>, dan <span class="text-accent">Web App</span>.',
    hero_subtitle:
      'Saya Syahrieza Ilham Noor Fauzi, Software Engineer (sejak Mei 2023) yang terbiasa mengirim fitur produksi end-to-end: React/Next.js, Node.js/Fastify, Python/FastAPI, Flutter, dan integrasi AI/LLM. Paket fixed-scope dengan progres transparan dalam 2–7 hari.',
    hero_cta_primary: 'Hubungi via Email',
    hero_cta_secondary: 'Lihat Paket Jasa',
    hero_location: 'Blitar, Indonesia (WIB / UTC+7 • Siap overlap global mulai 01.00 WIB)',
    services_eyebrow: 'PAKET JASA FIXED-SCOPE',
    services_title: 'Fokus pada Masalah Spesifik, Cepat Selesai',
    services_desc:
      'Estimasi transparan tanpa biaya tersembunyi. Skema pembayaran aman: DP 50% di awal dan pelunasan 50% setelah demo siap rilis.',
    pkg1_tag: 'Backend & Payment',
    pkg1_time: '2–5 hari',
    pkg1_title: 'Integrasi Midtrans & Payment Webhook',
    pkg1_price: 'Rp 1jt – Rp 3,5jt',
    pkg1_desc:
      'Solusi tuntas untuk sistem pembayaran Snap atau Core API yang sering tersendat di verifikasi webhook, idempotency, atau pencatatan transaksi multi-tenant.',
    pkg1_f1: 'Integrasi Midtrans Snap / Core API ke Node.js, Python, atau Laravel',
    pkg1_f2: 'Validasi signature key (HMAC/SHA), webhook routing & retry otomatis',
    pkg1_f3: 'Audit log transaksi & dashboard pemantauan status dasar',
    pkg1_f4: 'Pengujian sandbox hingga siap production + dokumentasi endpoint',
    pkg2_tag: 'Mobile App',
    pkg2_time: '2–5 hari',
    pkg2_title: 'Flutter Bug Fix, Integrasi API & Sprint Fitur',
    pkg2_price: 'Rp 750rb – Rp 2,5jt',
    pkg2_desc:
      'Membantu tim atau pemilik aplikasi Flutter yang mengalami crash, kendala state management, atau butuh tambahan fitur baru dengan arsitektur bersih.',
    pkg2_f1: 'Perbaikan bug UI overflow, crash lifecycle, dan state GetX',
    pkg2_f2: 'Integrasi REST API (Dio), bearer-token auth & refresh flow',
    pkg2_f3: 'Notifikasi lokal terjadwal, upload/kompres gambar, atau MQTT realtime',
    pkg2_f4: 'Kode rapi terpisah (view, controller, repository, model)',
    pkg3_tag: 'AI & Automasi',
    pkg3_time: '3–7 hari',
    pkg3_title: 'Integrasi AI/LLM/RAG & Automasi Workflow',
    pkg3_price: 'Rp 1,5jt – Rp 4jt',
    pkg3_desc:
      'Hubungkan dokumen internal, API bisnis, dan model LLM (OpenAI, Gemini, Anthropic) atau otomasi tugas berulang menggunakan n8n, Make, dan Python/Node.',
    pkg3_f1: 'Pipeline RAG (pencarian dokumen & pgvector) dengan sitasi jawaban',
    pkg3_f2: 'Integrasi API LLM, tool/function calling, & guardrails output',
    pkg3_f3: 'Automasi workflow n8n / Make: webhook, form, email, hingga database',
    pkg3_f4: 'Endpoint FastAPI atau Fastify siap integrasi ke aplikasi Anda',
    pkg4_tag: 'Web Frontend & Fullstack',
    pkg4_time: '3–7 hari',
    pkg4_title: 'Landing Page & Web App Cepat (React / Next.js / Node)',
    pkg4_price: 'Rp 1jt – Rp 3,5jt',
    pkg4_desc:
      'Bangun halaman penawaran yang cepat, mobile-first, dan siap konversi, atau selesaikan fitur web app dengan React/Next.js dan backend SQL.',
    pkg4_f1: 'Desain modern responsif (mobile hingga desktop) & SEO dasar',
    pkg4_f2: 'Integrasi tombol order/konsultasi WhatsApp, formulir, & API',
    pkg4_f3: 'Dashboard admin atau autentikasi pengguna (jika dibutuhkan)',
    pkg4_f4: 'Deploy gratis ke Vercel / Cloudflare Pages / VPS Anda',
    pkg4_demo: 'Lihat Contoh Demo Landing Page →',
    pkg_cta: 'Pesan Paket Ini',
    projects_eyebrow: 'BUKTI KERJA NYATA',
    projects_title: 'Proyek Produksi & Portofolio Terverifikasi',
    projects_desc:
      'Seluruh sistem di bawah ini benar-benar dibangun dan dijalankan secara nyata—bukan sekadar template latihan.',
    filter_all: 'Semua',
    filter_fullstack: 'Fullstack & Backend',
    filter_ai: 'AI & LLM',
    filter_mobile: 'Flutter Mobile',
    cat_fullstack: 'Fullstack & Backend',
    cat_ai: 'AI & LLM',
    cat_mobile: 'Flutter Mobile',
    proj1_desc:
      'Infrastruktur pembayaran multi-tenant berbasis Node.js, TypeScript, dan Fastify: validasi & routing webhook, proxy Midtrans Snap, signing kriptografi HMAC/SHA, retry asinkron, audit logging, serta dashboard admin React/Vite dengan test unit, integrasi, dan E2E.',
    proj2_desc:
      'Platform aplikasi AI yang sudah live dan terus diiterasi end-to-end: antarmuka React, integrasi backend API, layanan LLM, serta pipeline retrieval/RAG untuk kebutuhan produk nyata.',
    proj3_desc:
      'Aplikasi alur kerja medis yang menghubungkan antarmuka pengguna dengan layanan backend cerdas dan pemrosesan data terstruktur, berfokus pada keandalan dan kemudahan pakai di konteks klinis.',
    proj4_desc:
      'Aplikasi Flutter untuk manajemen lahan & greenhouse: autentikasi bearer token, alur pembuatan multi-langkah, monitoring sensor & kontrol aktuator realtime via MQTT dengan reconnect handling, serta upload/crop/kompres gambar.',
    proj5_desc:
      'Aplikasi pengingat konsumsi obat dengan jadwal pagi/siang/malam, statistik kepatuhan mingguan & bulanan, penyimpanan lokal, integrasi REST API, dan penjadwalan notifikasi lokal berbasis timezone.',
    proj6_desc:
      'Backend ASP.NET Core 8 dengan Clean Architecture (API, Application, Infrastructure, Domain), autentikasi Identity + JWT, persistensi MySQL lewat EF Core, serta pola logika aplikasi bergaya CQRS untuk produk kesehatan pasar Jepang.',
    proj_view_repo: 'Lihat Repository GitHub →',
    proj_view_live: 'Kunjungi Produk Live →',
    proj_view_github: 'Lihat Profil GitHub →',
    process_eyebrow: 'ALUR KERJA TRANSPARAN',
    process_title: 'Proses Kerja Jelas dari Awal hingga Serah Terima',
    process_desc:
      'Dirancang agar klien tenang soal timeline, kualitas kode, dan keamanan pembayaran.',
    step1_title: 'Diskusi 15 Menit',
    step1_desc:
      'Kirim detail kendala atau target fitur Anda. Saya bantu petakan solusi tercepat beserta estimasi biaya dan waktu.',
    step2_title: 'Scope & DP 50%',
    step2_desc:
      'Ruang lingkup fitur, kriteria selesai, dan batas revisi disepakati tertulis sebelum pengerjaan dimulai.',
    step3_title: 'Eksekusi & Demo',
    step3_desc:
      'Update progres berkala via staging link, video singkat, atau PR GitHub agar Anda bisa cek langsung sebelum final.',
    step4_title: 'Pelunasan & Handover',
    step4_desc:
      'Setelah demo disetujui dan pelunasan 50% selesai, source code penuh, akses repo, dan panduan singkat diserahkan.',
    contact_eyebrow: 'MARI BERKOLABORASI',
    contact_title: 'Punya Proyek Mendesak atau Slot Remote?',
    contact_desc:
      'Kirim brief singkat atau tautan lowongan kontrak/freelance. Saya merespons dalam hitungan jam dan siap bekerja di zona waktu WIB (UTC+7) maupun overlap luar negeri mulai 01.00 WIB.',
    contact_copy: 'Salin Email: syahriezafauzi1@gmail.com',
    contact_email_btn: 'Kirim Email Langsung',
    meta_edu_label: 'Pendidikan',
    meta_lang_label: 'Bahasa',
    meta_lang_val: 'Indonesia (Native) • English (Profesional)',
    meta_links_label: 'Tautan Resmi',
    footer_copy: '© 2026 Syahrieza Ilham Noor Fauzi. Dibuat ringan dan siap deploy gratis.',
    footer_top: 'Kembali ke atas ↑',
    toast_copied: 'Email berhasil disalin ke clipboard!',
    toast_copy_fail: 'Gagal menyalin otomatis. Email: syahriezafauzi1@gmail.com'
  },
  en: {
    nav_services: 'Services',
    nav_projects: 'Projects',
    nav_process: 'Workflow',
    nav_contact: 'Contact',
    nav_cta: 'Discuss a Project',
    nav_toggle_aria: 'Toggle navigation menu',
    hero_status: 'Available for Freelance & Remote • 5–15 hrs/week',
    hero_title:
      'Fast Delivery for <span class="text-accent">Midtrans Payments</span>, <span class="text-accent">Flutter</span> Apps, <span class="text-accent">AI/RAG</span>, and <span class="text-accent">Web Apps</span>.',
    hero_subtitle:
      'I am Syahrieza Ilham Noor Fauzi, a Software Engineer (since May 2023) shipping end-to-end production systems across React/Next.js, Node.js/Fastify, Python/FastAPI, Flutter, and AI/LLM integrations. Fixed-scope sprints delivered in 2–7 days.',
    hero_cta_primary: 'Email Me Directly',
    hero_cta_secondary: 'View Service Packages',
    hero_location: 'Blitar, Indonesia (UTC+7 • Open to international overlap from 01:00 WIB)',
    services_eyebrow: 'FIXED-SCOPE PACKAGES',
    services_title: 'Focused Solutions with Fast Turnaround',
    services_desc:
      'Clear estimates with zero hidden fees. Safe milestone structure: 50% upfront deposit and 50% upon staging demo approval.',
    pkg1_tag: 'Backend & Payment',
    pkg1_time: '2–5 days',
    pkg1_title: 'Midtrans Integration & Payment Webhooks',
    pkg1_price: '$200 – $500',
    pkg1_desc:
      'Production-ready Midtrans Snap or Core API integration solving webhook verification, idempotency retries, and multi-tenant transaction logging.',
    pkg1_f1: 'Midtrans Snap / Core API integration in Node.js, Python, or Laravel',
    pkg1_f2: 'HMAC/SHA signature validation, webhook routing & async retries',
    pkg1_f3: 'Transaction audit logs & basic monitoring dashboard',
    pkg1_f4: 'Sandbox-to-production verification + endpoint documentation',
    pkg2_tag: 'Mobile App',
    pkg2_time: '2–5 days',
    pkg2_title: 'Flutter Bug Fix, API Integration & Feature Sprint',
    pkg2_price: '$150 – $400',
    pkg2_desc:
      'Unblock stalled Flutter apps with crash fixes, clean GetX/Dio API integration, or targeted new features built with maintainable architecture.',
    pkg2_f1: 'Fix UI overflows, lifecycle crashes, and GetX reactive state bugs',
    pkg2_f2: 'REST API integration (Dio), bearer-token auth & error handling',
    pkg2_f3: 'Scheduled local notifications, image crop/compress, or MQTT realtime',
    pkg2_f4: 'Clean separation across view, controller, repository, and model',
    pkg3_tag: 'AI & Automation',
    pkg3_time: '3–7 days',
    pkg3_title: 'AI/LLM/RAG Integration & Workflow Automation',
    pkg3_price: '$200 – $500',
    pkg3_desc:
      'Connect internal documents, business APIs, and LLMs (OpenAI, Gemini, Anthropic) or automate repetitive workflows using n8n, Make, and Python/Node.',
    pkg3_f1: 'RAG retrieval pipeline (pgvector / semantic search) with grounded responses',
    pkg3_f2: 'LLM API integration, tool/function calling, and structured outputs',
    pkg3_f3: 'n8n / Make automation connecting webhooks, forms, email, and databases',
    pkg3_f4: 'Clean FastAPI or Fastify endpoints ready for your frontend',
    pkg4_tag: 'Web Frontend & Fullstack',
    pkg4_time: '3–7 days',
    pkg4_title: 'Conversion Landing Page & Fast Web App (React / Next.js / Node)',
    pkg4_price: '$200 – $500',
    pkg4_desc:
      'Launch a fast, mobile-first landing page or ship full-stack React/Next.js features backed by SQL databases and clean APIs.',
    pkg4_f1: 'Modern responsive UI (mobile to desktop) with solid SEO basics',
    pkg4_f2: 'WhatsApp / lead form / API integration ready for conversions',
    pkg4_f3: 'Admin dashboard or user authentication when required',
    pkg4_f4: 'Free deployment setup on Vercel, Cloudflare Pages, or your VPS',
    pkg4_demo: 'View Live Landing Page Demo →',
    pkg_cta: 'Request This Package',
    projects_eyebrow: 'VERIFIED WORK',
    projects_title: 'Production Projects & Real Implementations',
    projects_desc:
      'Every project below represents real shipped work across backend infrastructure, AI workflows, and Flutter mobile apps.',
    filter_all: 'All',
    filter_fullstack: 'Fullstack & Backend',
    filter_ai: 'AI & LLM',
    filter_mobile: 'Flutter Mobile',
    cat_fullstack: 'Fullstack & Backend',
    cat_ai: 'AI & LLM',
    cat_mobile: 'Flutter Mobile',
    proj1_desc:
      'Multi-tenant payment infrastructure built with Node.js, TypeScript, and Fastify: webhook validation & routing, Midtrans Snap proxying, HMAC/SHA signing, async retries, audit logging, and a React/Vite admin dashboard with unit, integration, and E2E tests.',
    proj2_desc:
      'Live deployed AI application platform iterated end-to-end: React frontend, backend API integrations, LLM services, and retrieval/RAG workflows for real product use cases.',
    proj3_desc:
      'Medical workflow application connecting user-facing interfaces with intelligent backend services and structured data processing for practical clinical usability.',
    proj4_desc:
      'Flutter greenhouse management app featuring bearer-token auth, multi-step creation flows, real-time MQTT sensor monitoring & actuator controls with reconnect handling, and image upload/cropping/compression.',
    proj5_desc:
      'Flutter medication adherence app with morning/afternoon/evening schedules, weekly/monthly adherence stats, local storage, REST API integration, and timezone-aware local notifications.',
    proj6_desc:
      'ASP.NET Core 8 backend using Clean Architecture (API, Application, Infrastructure, Domain), Identity + JWT auth, MySQL persistence via EF Core, and CQRS-style logic for a Japan-market healthcare product.',
    proj_view_repo: 'View GitHub Repository →',
    proj_view_live: 'Visit Live Product →',
    proj_view_github: 'View GitHub Profile →',
    process_eyebrow: 'TRANSPARENT WORKFLOW',
    process_title: 'Clear Process from Scoping to Handover',
    process_desc:
      'Structured so you always know the timeline, deliverable quality, and payment milestones.',
    step1_title: '15-Min Discovery',
    step1_desc:
      'Share your blocker or feature goal. I map out the fastest technical path with a clear price and timeline.',
    step2_title: 'Scope & 50% Deposit',
    step2_desc:
      'Deliverables, acceptance criteria, and revision limits are agreed in writing before coding starts.',
    step3_title: 'Build & Staging Demo',
    step3_desc:
      'Frequent async updates via staging links, short walkthroughs, or GitHub PRs so you can verify progress.',
    step4_title: 'Final 50% & Handover',
    step4_desc:
      'Once the demo is approved and final milestone paid, you receive full source code, repo access, and docs.',
    contact_eyebrow: 'LET’S WORK TOGETHER',
    contact_title: 'Have an Urgent Project or Remote Contract?',
    contact_desc:
      'Send a brief or contract role link. I respond within hours and collaborate smoothly from UTC+7 with overlap availability starting 01:00 WIB.',
    contact_copy: 'Copy Email: syahriezafauzi1@gmail.com',
    contact_email_btn: 'Send Direct Email',
    meta_edu_label: 'Education',
    meta_lang_label: 'Languages',
    meta_lang_val: 'Indonesian (Native) • English (Professional)',
    meta_links_label: 'Official Links',
    footer_copy: '© 2026 Syahrieza Ilham Noor Fauzi. Lightweight static site ready for free deployment.',
    footer_top: 'Back to top ↑',
    toast_copied: 'Email copied to clipboard!',
    toast_copy_fail: 'Could not auto-copy. Email: syahriezafauzi1@gmail.com'
  }
};

let currentLang = 'id';
let toastTimer = null;

// Menampilkan notifikasi toast di bawah layar selama 3 detik
function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.hidden = false;

  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

// Menerapkan bahasa terpilih ke seluruh elemen bertanda data-i18n
function applyLanguage(lang) {
  const dict = translations[lang] || translations.id;
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key]) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  if (langToggle && langLabel) {
    langLabel.textContent = lang === 'id' ? 'ID / EN' : 'EN / ID';
    langToggle.setAttribute(
      'aria-label',
      lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'
    );
  }
}

// Menyiapkan filter kategori proyek
function setupProjectFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');

      buttons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selected === 'all' || category === selected;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
}

// Menyiapkan tombol salin email dengan fallback untuk browser lama
function setupCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email') || 'syahriezafauzi1@gmail.com';
    const dict = translations[currentLang];

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        showToast(dict.toast_copied);
        return;
      }

      const tempInput = document.createElement('input');
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(tempInput);

      showToast(copied ? dict.toast_copied : dict.toast_copy_fail);
    } catch (_err) {
      // Fallback jika izin clipboard ditolak browser
      showToast(dict.toast_copy_fail);
    }
  });
}

// Menyiapkan toggle menu mobile
function setupMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Menyiapkan animasi reveal yang menghormati preferensi reduced-motion
function setupRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

// Inisialisasi saat DOM siap
document.addEventListener('DOMContentLoaded', () => {
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'id' ? 'en' : 'id');
    });
  }

  applyLanguage('id');
  setupProjectFilter();
  setupCopyEmail();
  setupMobileNav();
  setupRevealAnimations();
});
