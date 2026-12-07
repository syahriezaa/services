// Kamus terjemahan Bahasa Indonesia (default) dan Bahasa Inggris
const translations = {
  id: {
    nav_services: 'Layanan',
    nav_projects: 'Karya',
    nav_process: 'Proses',
    nav_contact: 'Kontak',
    nav_cta: 'Diskusi Proyek',
    nav_toggle_aria: 'Buka menu navigasi',
    hero_index: '00 / ENGINEER — BLITAR, ID (UTC+7)',
    hero_status: 'Tersedia • 5–15 jam/minggu',
    hero_title: 'Sistem produksi yang rapi—dari payment gateway hingga AI.',
    hero_subtitle:
      'Saya Syahrieza Ilham Noor Fauzi. Sejak Mei 2023 membangun aplikasi web, mobile Flutter, dan workflow AI end-to-end dengan fokus pada keandalan transaksi, arsitektur bersih, dan eksekusi cepat.',
    hero_cta_primary: 'Diskusi Proyek →',
    hero_cta_secondary: 'Lihat Paket & Harga',
    hero_fact_exp: 'Sejak Mei 2023',
    hero_fact_tz: 'Overlap 01.00 WIB',
    hero_hint: 'Interaktif 3D • Geser kursor',
    services_index: '01 / PAKET FIXED-SCOPE',
    services_title: 'Lingkup Jelas, Harga Transparan, Selesai dalam Hitungan Hari',
    services_desc:
      'Cocok untuk tim produk maupun bisnis yang butuh eksekusi teknis cepat tanpa proses rekrutmen panjang. Termin aman: DP 50% di awal dan 50% setelah demo staging disetujui.',
    pkg1_tag: 'Backend & Payment',
    pkg1_title: 'Integrasi Midtrans & Payment Webhook',
    pkg1_desc:
      'Integrasi Snap atau Core API yang tahan error di production: validasi signature key (HMAC/SHA), idempotency anti-duplikasi, retry asinkron, hingga audit log transaksi di Node.js, Python, atau Laravel.',
    pkg1_price: 'Rp 1jt – Rp 3,5jt',
    pkg1_time: 'Estimasi 2–5 hari',
    pkg2_tag: 'Flutter Mobile',
    pkg2_title: 'Flutter Bug Fix, Integrasi API & Sprint Fitur',
    pkg2_desc:
      'Perbaikan crash, UI overflow, atau kendala GetX/lifecycle; integrasi REST API (Dio) dengan bearer-token auth; serta modul notifikasi lokal terjadwal, kompresi gambar, atau realtime MQTT.',
    pkg2_price: 'Rp 750rb – Rp 2,5jt',
    pkg2_time: 'Estimasi 2–5 hari',
    pkg3_tag: 'AI & Automasi',
    pkg3_title: 'Pipeline AI / RAG & Automasi Workflow',
    pkg3_desc:
      'Pencarian dokumen internal (pgvector RAG) dengan sitasi jawaban, integrasi API OpenAI / Gemini / Anthropic lengkap dengan tool calling, atau automasi alur kerja n8n / Make ke database dan CRM.',
    pkg3_price: 'Rp 1,5jt – Rp 4jt',
    pkg3_time: 'Estimasi 3–7 hari',
    pkg4_tag: 'Web Frontend & Full-Stack',
    pkg4_title: 'Landing Page Cepat & Web App (React / Next.js)',
    pkg4_desc:
      'Halaman penawaran mobile-first dengan form konversi WhatsApp atau web app mini (auth + dashboard + CRUD API), siap deploy gratis di edge network.',
    pkg4_demo: 'Buka Demo Klinik Live ↗',
    pkg4_price: 'Rp 1jt – Rp 3,5jt',
    pkg4_time: 'Estimasi 3–7 hari',
    pkg_cta: 'Pesan Paket →',
    projects_index: '02 / KARYA TERVERIFIKASI',
    projects_title: 'Proyek Nyata di Lingkungan Produksi',
    projects_desc:
      'Seluruh studi kasus di bawah ini benar-benar dibangun, diuji, atau dijalankan secara live—bukan sekadar mockup latihan.',
    filter_all: 'Semua',
    filter_fullstack: 'Backend & Payment',
    filter_ai: 'AI & LLM',
    filter_mobile: 'Flutter Mobile',
    cat_fullstack: 'Backend & Payment',
    cat_ai: 'AI & LLM',
    cat_mobile: 'Flutter Mobile',
    proj_view_repo: 'GitHub Repo ↗',
    proj_view_live: 'Produk Live ↗',
    proj_view_github: 'Profil GitHub ↗',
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
    process_index: '03 / ALUR KERJA',
    process_title: 'Proses Ringkas dari Brief ke Serah Terima',
    step1_title: 'Diskusi 15 Menit',
    step1_desc:
      'Kirim detail kendala atau target fitur. Saya petakan solusi teknis tercepat beserta estimasi biaya dan waktu.',
    step2_title: 'Scope & DP 50%',
    step2_desc:
      'Ruang lingkup fitur, kriteria selesai, dan batas 2x revisi minor disepakati tertulis sebelum kode ditulis.',
    step3_title: 'Eksekusi & Demo',
    step3_desc:
      'Update progres berkala via staging link, video singkat, atau PR GitHub agar Anda bisa verifikasi langsung.',
    step4_title: 'Pelunasan & Handover',
    step4_desc:
      'Setelah demo disetujui dan pelunasan 50% selesai, source code penuh, akses repo, dan panduan singkat diserahkan.',
    contact_index: '04 / KONTAK & KOLABORASI',
    contact_title: 'Punya Proyek Mendesak atau Slot Remote?',
    contact_desc:
      'Kirim brief singkat atau tautan kontrak remote. Berbasis di Blitar (WIB / UTC+7) dan siap overlap internasional mulai pukul 01.00 WIB.',
    contact_copy: 'Salin Alamat Email',
    contact_email_btn: 'Buka Aplikasi Email →',
    meta_edu_label: 'Pendidikan',
    meta_lang_label: 'Bahasa',
    meta_lang_val: 'Indonesia (Native) • English (Profesional)',
    meta_links_label: 'Tautan Resmi',
    footer_copy: '© 2026 Syahrieza Ilham Noor Fauzi. Dibuat dengan Three.js & Poppins.',
    footer_top: 'Kembali ke atas ↑',
    toast_copied: 'Email berhasil disalin ke clipboard!',
    toast_copy_fail: 'Gagal menyalin otomatis. Email: syahriezafauzi1@gmail.com'
  },
  en: {
    nav_services: 'Services',
    nav_projects: 'Work',
    nav_process: 'Process',
    nav_contact: 'Contact',
    nav_cta: 'Discuss Project',
    nav_toggle_aria: 'Toggle navigation menu',
    hero_index: '00 / ENGINEER — BLITAR, ID (UTC+7)',
    hero_status: 'Available • 5–15 hrs/week',
    hero_title: 'Production systems built clean—from payment webhooks to AI.',
    hero_subtitle:
      'I am Syahrieza Ilham Noor Fauzi. Since May 2023 I have shipped web apps, Flutter mobile apps, and applied AI workflows focused on transaction reliability, clean architecture, and fast delivery.',
    hero_cta_primary: 'Discuss a Project →',
    hero_cta_secondary: 'Packages & Rates',
    hero_fact_exp: 'Since May 2023',
    hero_fact_tz: 'Overlap from 01:00 WIB',
    hero_hint: 'Interactive 3D • Move pointer',
    services_index: '01 / FIXED-SCOPE PACKAGES',
    services_title: 'Clear Scope, Transparent Pricing, Shipped in Days',
    services_desc:
      'Built for product teams and founders who need fast, senior-grade execution without lengthy hiring cycles. Safe milestones: 50% upfront deposit and 50% upon staging demo approval.',
    pkg1_tag: 'Backend & Payment',
    pkg1_title: 'Midtrans & Payment Webhook Integration',
    pkg1_desc:
      'Production-hardened Snap or Core API integration: HMAC/SHA signature validation, idempotency guards, async retries, and transaction audit logging in Node.js, Python, or Laravel.',
    pkg1_price: '$200 – $500',
    pkg1_time: 'Est. 2–5 days',
    pkg2_tag: 'Flutter Mobile',
    pkg2_title: 'Flutter Bug Fix, API Integration & Feature Sprint',
    pkg2_desc:
      'Root-cause fixes for crashes, layout overflows, and GetX/lifecycle bugs; Dio REST integrations with bearer-token auth; plus scheduled local notifications, image compression, or real-time MQTT.',
    pkg2_price: '$150 – $400',
    pkg2_time: 'Est. 2–5 days',
    pkg3_tag: 'AI & Automation',
    pkg3_title: 'AI / RAG Pipelines & Workflow Automation',
    pkg3_desc:
      'Grounded internal document retrieval (pgvector RAG), OpenAI / Gemini / Anthropic APIs with tool calling, or n8n / Make automations syncing webhooks, databases, and CRMs.',
    pkg3_price: '$200 – $500',
    pkg3_time: 'Est. 3–7 days',
    pkg4_tag: 'Web Frontend & Full-Stack',
    pkg4_title: 'Conversion Landing Page & Fast Web App (React / Next.js)',
    pkg4_desc:
      'Mobile-first landing pages with lead/WhatsApp conversion flows or focused web apps (auth + dashboard + CRUD API), deployed free on edge infrastructure.',
    pkg4_demo: 'Open Live Clinic Demo ↗',
    pkg4_price: '$200 – $500',
    pkg4_time: 'Est. 3–7 days',
    pkg_cta: 'Request Package →',
    projects_index: '02 / VERIFIED WORK',
    projects_title: 'Real Systems Shipped to Production',
    projects_desc:
      'Every project below represents actual shipped engineering across payment infrastructure, AI workflows, and Flutter mobile apps.',
    filter_all: 'All',
    filter_fullstack: 'Backend & Payment',
    filter_ai: 'AI & LLM',
    filter_mobile: 'Flutter Mobile',
    cat_fullstack: 'Backend & Payment',
    cat_ai: 'AI & LLM',
    cat_mobile: 'Flutter Mobile',
    proj_view_repo: 'GitHub Repo ↗',
    proj_view_live: 'Live Product ↗',
    proj_view_github: 'GitHub Profile ↗',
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
    process_index: '03 / WORKFLOW',
    process_title: 'Lean Process from Brief to Handover',
    step1_title: '15-Min Discovery',
    step1_desc:
      'Share your blocker or feature target. I map the fastest technical path with a clear fixed quote and timeline.',
    step2_title: 'Scope & 50% Deposit',
    step2_desc:
      'Deliverables, acceptance criteria, and a 2x minor revision cap are agreed in writing before coding starts.',
    step3_title: 'Build & Staging Demo',
    step3_desc:
      'Frequent async updates via staging links, short walkthroughs, or GitHub PRs so you can verify progress.',
    step4_title: 'Final 50% & Handover',
    step4_desc:
      'Once the demo is approved and final milestone paid, you receive full source code, repo access, and docs.',
    contact_index: '04 / CONTACT & COLLABORATION',
    contact_title: 'Have an Urgent Project or Remote Contract?',
    contact_desc:
      'Send a short brief or contract role link. Based in Blitar (UTC+7) and open to international overlap starting 01:00 WIB.',
    contact_copy: 'Copy Email Address',
    contact_email_btn: 'Open Email App →',
    meta_edu_label: 'Education',
    meta_lang_label: 'Languages',
    meta_lang_val: 'Indonesian (Native) • English (Professional)',
    meta_links_label: 'Official Links',
    footer_copy: '© 2026 Syahrieza Ilham Noor Fauzi. Built with Three.js & Poppins.',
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

// Menerapkan bahasa ID atau EN ke seluruh elemen antarmuka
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
  if (langToggle) {
    langToggle.setAttribute(
      'aria-label',
      lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'
    );
    langToggle.querySelectorAll('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === lang);
    });
  }
}

// Filter kategori proyek dengan tab garis bawah minimalis
function setupProjectFilter() {
  const buttons = document.querySelectorAll('.tab-btn');
  const items = document.querySelectorAll('.work-item');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');

      buttons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      items.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selected === 'all' || category === selected;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
}

// Efek sorotan kursor halus pada kartu karya arsitektural
function setupCardSpotlight() {
  const items = document.querySelectorAll('.work-item');
  items.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

// Tombol salin alamat email beserta fallback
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
      // Cadangan jika izin clipboard dibatasi browser
      showToast(dict.toast_copy_fail);
    }
  });
}

// Toggle menu navigasi pada layar kecil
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

// Animasi muncul saat elemen masuk viewport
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
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
}

// Inisialisasi seluruh interaksi halaman
document.addEventListener('DOMContentLoaded', () => {
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'id' ? 'en' : 'id');
    });
  }

  applyLanguage('id');
  setupProjectFilter();
  setupCardSpotlight();
  setupCopyEmail();
  setupMobileNav();
  setupRevealAnimations();
});
