// Logika interaktif untuk demo landing page Klinik Sehat Nusantara
let demoToastTimer = null;

// Menampilkan toast notifikasi di bagian bawah layar selama 3 detik
function showDemoToast(message) {
  const toastEl = document.getElementById('demoToast');
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.hidden = false;

  if (demoToastTimer) {
    clearTimeout(demoToastTimer);
  }
  demoToastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

// Menyaring kartu layanan berdasarkan kategori poli
function setupServiceFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.service-card');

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
        const visible = selected === 'all' || category === selected;
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });
}

// Menyusun teks pesan WhatsApp dari input formulir
function buildWhatsAppMessage() {
  const nameInput = document.getElementById('patientName');
  const serviceSelect = document.getElementById('serviceSelect');
  const daySelect = document.getElementById('visitDay');
  const timeSelect = document.getElementById('visitTime');
  const notesInput = document.getElementById('notes');

  const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '[Nama Pasien]';
  const service = serviceSelect && serviceSelect.value ? serviceSelect.value : '[Pilih Layanan]';
  const day = daySelect ? daySelect.value : 'Hari Ini';
  const time = timeSelect ? timeSelect.value : 'Pagi (08.00 – 12.00)';
  const notes = notesInput && notesInput.value.trim() ? notesInput.value.trim() : '-';

  return [
    'Halo Admin Klinik Sehat Nusantara,',
    'Saya ingin membuat janji kunjungan:',
    `- Nama: ${name}`,
    `- Layanan: ${service}`,
    `- Jadwal: ${day} — ${time}`,
    `- Catatan: ${notes}`,
    '',
    'Mohon konfirmasi ketersediaan slotnya. Terima kasih.'
  ].join('\n');
}

// Memperbarui kotak pratinjau pesan WhatsApp secara langsung
function updateWhatsAppPreview() {
  const previewEl = document.getElementById('whatsappPreview');
  if (!previewEl) return;
  previewEl.textContent = buildWhatsAppMessage();
}

// Mengisi layanan otomatis saat tombol "Pilih Layanan Ini" ditekan
function setupQuickPickButtons() {
  const pickButtons = document.querySelectorAll('.pick-service');
  const serviceSelect = document.getElementById('serviceSelect');
  const bookingSection = document.getElementById('booking');
  const patientName = document.getElementById('patientName');

  pickButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.getAttribute('data-service');
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
        updateWhatsAppPreview();
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (patientName) {
        patientName.focus({ preventScroll: true });
      }
      showDemoToast('Layanan terpilih! Lengkapi nama Anda di formulir booking.');
    });
  });
}

// Menyiapkan validasi form dan tombol salin pesan booking
function setupBookingForm() {
  const form = document.getElementById('bookingForm');
  const errorEl = document.getElementById('formError');
  const nameInput = document.getElementById('patientName');
  const serviceSelect = document.getElementById('serviceSelect');
  const copyBtn = document.getElementById('copyBookingBtn');

  if (!form) return;

  // Perbarui pratinjau setiap kali ada perubahan input
  form.addEventListener('input', () => {
    if (errorEl) errorEl.hidden = true;
    updateWhatsAppPreview();
  });

  form.addEventListener('change', () => {
    if (errorEl) errorEl.hidden = true;
    updateWhatsAppPreview();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameVal = nameInput ? nameInput.value.trim() : '';
    const serviceVal = serviceSelect ? serviceSelect.value.trim() : '';

    if (!nameVal) {
      if (errorEl) {
        errorEl.textContent = 'Mohon isi nama lengkap pasien terlebih dahulu.';
        errorEl.hidden = false;
      }
      if (nameInput) nameInput.focus();
      return;
    }

    if (!serviceVal) {
      if (errorEl) {
        errorEl.textContent = 'Mohon pilih layanan klinik yang ingin dikunjungi.';
        errorEl.hidden = false;
      }
      if (serviceSelect) serviceSelect.focus();
      return;
    }

    if (errorEl) errorEl.hidden = true;
    updateWhatsAppPreview();
    showDemoToast('Pratinjau pesan WhatsApp siap disalin!');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const message = buildWhatsAppMessage();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(message);
          showDemoToast('Pesan booking berhasil disalin!');
          return;
        }
        const temp = document.createElement('textarea');
        temp.value = message;
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(temp);
        showDemoToast(ok ? 'Pesan booking berhasil disalin!' : 'Gagal menyalin pesan secara otomatis.');
      } catch (_err) {
        showDemoToast('Gagal menyalin otomatis. Silakan salin teks dari kotak pratinjau.');
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupServiceFilter();
  setupQuickPickButtons();
  setupBookingForm();
  updateWhatsAppPreview();
});
