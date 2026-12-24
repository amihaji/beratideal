// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// Konfigurasi URL Google Apps Script untuk Beratidealku.
// Jika deployment berubah, ganti hanya alamat /exec pada baris layanan terkait.
// File ini publik. Jangan simpan password, token, atau kunci API di sini.

// Login bersama Admin, Member dan Peserta (termasuk FIT Challenge).
const URL_loginBeratideal =
  'https://script.google.com/macros/s/AKfycbyqG-wRre6eHZAAbxFyvk58C5MxGWIjeij0UEGpEL0R7cu0h9krhpSn-9MhGSremrywhw/exec';

// Form pendaftaran lama memakai deployment tersendiri (formDaftar1.html).
const URL_dbDaftarLegacy =
  'https://script.google.com/macros/s/AKfycbxXc9AvIgxa8uhdC7RrR0tigO04QSL8hS-q15f0N5WPUWWykpnHNt5ripJYbdfS6dzS/exec';

// ********** Deklarasi Variabel URL Public ***********
// UNTUK APLIKASI BERATIDEAL DAN FILE-FILE PENDUKUNGNYA
// ****************************************************

// URl dbUSER (TabelUser, LogNotif) :
// jsDashboard.js, jsSetupUser.js untuk :
// - formDashboard.html
const URL_dbUser =
  'https://script.google.com/macros/s/AKfycbxXxje8Jxg-ZmTFMt21UdKGheJ1TFRdHSQLpffP2aZ53B63SklPVEvuGYcdK1q81ufRdg/exec';

// url dbProgram (PROGRAM , DATAKONSUMEN):
// jsFitTracker.js, jsFollowCrm.js, jsProg10hari untuk :
// - formDashboard.html
const URL_dbProgram =
  'https://script.google.com/macros/s/AKfycbxZM6wn-U8mJfNzLm3iXFNlWA1Mlt6Cjk-A_zYmErsezi2lsVpSEp628qj--I4alN_24Q/exec';

// URl dbWETools (SurveyData, DataWE) :
// jsDashboard.js, jsFollowWe.js
// untuk formDashboard.html
const URL_dbWETools =
  'https://script.google.com/macros/s/AKfycbyscUEUpSOywPEs2-V6_6MwkbpdiLcmraIAIgdP_oNbALIROB4l4NAeO_QT7aTymfvX/exec';

// url dbDaftarBeratideal (DAFTAR) :
// jsFrmDaftar.js, jsFrmBayar.js, jsFrmTandaTerima.js
// untuk formDaftar.html
const URL_dbDaftarBeratideal =
  'https://script.google.com/macros/s/AKfycbyVJryxrDDCCTtgSXGyOwrN9TEf3dXpzRuKb6dy8EPRwYFlXMKGF3XABxcxaxkteBc/exec';

// url dbReferral (REFERRAL) :
// jsReferral.js untuk formDashboard.html
// untuk Fiture Referral
const URL_dbReferral =
  'https://script.google.com/macros/s/AKfycbxAoOfeJpeu074u0NiFSmaFS2C7jqCY2OXly9EYYAQSr-IxI6rmApUKuVET6lYeBq8cFQ/exec';

// url dbEstihtools (DataInput, DataKonsumen, TabelHarga, TabelDiskon, TabelByKirim, TabelKategori) :
// jsEstihTools.js
// untuk estihtoolsBeratideal.html
const URL_dbEstihtools =
  'https://script.google.com/macros/s/AKfycbxhoeqdIgSvcyuv7sytNFAkm6iTt0Cpa9nE0FhgRvGuzBX_ONUjPZ5kSU8buyqxfbt_/exec';

// ===========================
// FUNGSI GLOBAL UNTUK TOOLTIP
// ===========================
// Menyiapkan dialog tooltips.
function initModalTooltips(modalElement) {
  if (!modalElement) return;
  console.log('initModalTooltips dipanggil untuk:', modalElement.id || 'modal');

  // Tunggu sebentar agar DOM siap
  setTimeout(/* Menjalankan langkah berikut setelah jeda. */ function () {
    // Cari semua elemen dengan data-bs-toggle="tooltip" di dalam modal
    var tooltipTriggers = modalElement.querySelectorAll('[data-bs-toggle="tooltip"]');
    console.log('Tooltip triggers ditemukan:', tooltipTriggers.length);

    tooltipTriggers.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function (el) {
      // Hapus tooltip lama jika ada
      var oldTooltip = bootstrap.Tooltip.getInstance(el);
      if (oldTooltip) {
        oldTooltip.dispose();
      }
      // Buat tooltip baru
      new bootstrap.Tooltip(el, {
        trigger: 'hover focus',
        container: 'body',
        placement: 'top'
      });
    });
  }, 500);
}

// Menerapkan managed dialog field tooltips.
function applyManagedModalFieldTooltips(modalElement, fieldTooltips) {
  if (!modalElement || !fieldTooltips) return;

  Object.entries(fieldTooltips).forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function (entry) {
    var inputId = entry[0];
    var tooltipText = entry[1];
    var input = modalElement.querySelector('#' + inputId);
    if (!input) return;

    var inputGroup = input.closest('.input-group');
    var prefix = inputGroup ? inputGroup.querySelector('.input-group-text') : null;

    [input, inputGroup, prefix].forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function (node) {
      if (!node) return;
      node.removeAttribute('title');
      node.removeAttribute('data-bs-toggle');
      node.removeAttribute('data-bs-placement');
      node.removeAttribute('tabindex');
    });

    if (input.disabled && inputGroup) {
      inputGroup.setAttribute('title', tooltipText);
      inputGroup.setAttribute('data-bs-toggle', 'tooltip');
      inputGroup.setAttribute('data-bs-placement', 'top');
      inputGroup.setAttribute('tabindex', '0');
    } else {
      input.setAttribute('title', tooltipText);
      input.setAttribute('data-bs-toggle', 'tooltip');
      input.setAttribute('data-bs-placement', 'top');
    }
  });
}

// Menyiapkan managed dialog field tooltips.
function prepareManagedModalFieldTooltips(modalElement, fieldTooltips) {
  applyManagedModalFieldTooltips(modalElement, fieldTooltips);
  initModalTooltips(modalElement);
}

// Memproses destroy dialog tooltips dengan memanggil modalElement.querySelectorAll().
function destroyModalTooltips(modalElement) {
  if (!modalElement) return;

  var tooltipTriggers = modalElement.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggers.forEach(function (el) {
    var tooltip = bootstrap.Tooltip.getInstance(el);
    if (tooltip) {
      tooltip.dispose();
    }
  });
}

// ============================================================
// INISIALISASI OTOMATIS UNTUK SEMUA MODAL
// ============================================================
document.addEventListener('DOMContentLoaded', /* Menangani peristiwa DOMContentLoaded saat dipicu pengguna atau halaman. */ function () {
  console.log('DOMContentLoaded - Inisialisasi tooltip otomatis');

  // Cari semua modal yang memiliki elemen dengan data-bs-toggle="tooltip"
  var allModals = document.querySelectorAll('.modal');
  allModals.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function (modal) {
    var hasTooltip = modal.querySelector('[data-bs-toggle="tooltip"]');
    if (hasTooltip) {
      console.log('Modal dengan tooltip ditemukan:', modal.id);

      // Hapus event listener lama untuk menghindari duplikasi
      modal.removeEventListener('shown.bs.modal', function () {});
      modal.removeEventListener('hidden.bs.modal', function () {});

      modal.addEventListener('shown.bs.modal', function () {
        console.log('Modal shown:', this.id);
        initModalTooltips(this);
      });

      modal.addEventListener('hidden.bs.modal', function () {
        destroyModalTooltips(this);
      });
    }
  });
});

// Memeriksa kondisi beratidealku script url.
function isBeratidealkuScriptUrl(value) {
  try {
    const address = new URL(value);
    return (
      address.origin === 'https://script.google.com' &&
      !address.username &&
      !address.password &&
      /^\/macros\/s\/[\w-]+\/exec$/.test(address.pathname)
    );
  } catch {
    return false;
  }
}
