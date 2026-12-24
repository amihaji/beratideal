// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*******************
 * Deklarasi Global *
 ********************/
// Daftar Video Resep Makanan & Minuman
const PLAYLIST_JSON_URL = './data/playlist.json';
// Variabel global untuk Chart.js
let beratChart = null;
let lingkarChart = null;
// File Video dan Materi berdasarkan modul hari ke
const fileMateri = {};
for (let i = 1; i <= 10; i++) {
  fileMateri[i] = {
    video: `Video/materi${i}.mp4`,
    mealplan: `pdf/mealplan${i}.pdf`,
    workout: `pdf/workout${i}.pdf`,
    water: `pdf/water${i}.pdf`,
    istirahat: `pdf/istirahat${i}.pdf`
  };
}

/***************************************
 * Load Semua Elements DOMContentLoaded *
 ***************************************/
document.addEventListener('DOMContentLoaded', /* Menangani peristiwa DOMContentLoaded saat dipicu pengguna atau halaman. */ async function() {
  console.log('🚀 Aplikasi dimulai...');

  // 1. Accordian Toggle (PERTAMA)
  let currentOpenMenu = null;
  document.querySelectorAll('.menu-header').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ header => {
    header.setAttribute('data-bs-toggle', '');

    header.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function(e) {
      // CEK APAKAH DISABLED
      if (this.classList.contains('disabled')) {
        e.preventDefault();
        e.stopPropagation();
        showMessage('warning', 'Selesaikan Perkenalan terlebih dahulu!', 3000,
          `perkenalanContent`);
        return;
      }
      e.preventDefault();
      e.stopPropagation();

      const targetId = this.getAttribute('data-bs-target');
      const targetContent = document.querySelector(targetId);

      if (!targetContent) return;
      console.log('🔄 Menu diklik:', targetId);

      // Jika klik menu yang sama yang sedang terbuka
      if (currentOpenMenu === targetId) {
        // TUTUP menu
        targetContent.style.display = 'none';
        targetContent.classList.remove('show');
        this.classList.add('collapsed');
        currentOpenMenu = null;
        console.log('✅ Menu DITUTUP');
      } else {
        // BUKA menu baru
        // Tutup menu yang sebelumnya terbuka
        if (currentOpenMenu) {
          const previousContent = document.querySelector(currentOpenMenu);
          const previousHeader = document.querySelector(
            `[data-bs-target="${currentOpenMenu}"]`);
          if (previousContent && previousHeader) {
            previousContent.style.display = 'none';
            previousContent.classList.remove('show');
            previousHeader.classList.add('collapsed');
          }
        }

        // Buka menu baru
        targetContent.style.display = 'block';
        targetContent.classList.add('show');
        this.classList.remove('collapsed');
        currentOpenMenu = targetId;
        console.log('✅ Menu DIBUKA');
      }
    });
  });
  // Setup Menu Accordian toggle
  setupAccordionToggle();
  // Setup semua komponen (async, tunggu selesai)
  console.log('🔧 Memulai setupAllComponents...');
  await setupAllComponents();
  console.log('✅ Aplikasi siap');
});

/******************
 * Show About form *
 *******************/
// Menampilkan about.
function showAbout() {
  document.getElementById('aboutOverlay').style.display = 'flex';
}

/******************
 * Hide About form *
 *******************/
// Menyembunyikan about.
function hideAbout() {
  document.getElementById('aboutOverlay').style.display = 'none';
}

/*****************************************
 * Logout function dengan clear user data *
 ******************************************/
// Mengakhiri sesi pengguna.
function logout() {
  const userId = localStorage.getItem('userId');
  // Clear user-specific progress data
  if (userId) {
    localStorage.removeItem(`progressData_${userId}`);
  }
  // Clear general data
  localStorage.removeItem('userId');
  localStorage.removeItem('userName');
  localStorage.removeItem('userHP');
  localStorage.removeItem('userToken');
  localStorage.removeItem('userLevel');
  localStorage.removeItem('progressData'); // General progress data
  sessionStorage.removeItem('aksesList');

  // Clear semua workout data user spesifik
  for (let i = 1; i <= 10; i++) {
    localStorage.removeItem(`workout_kardio_file_${i}`);
    localStorage.removeItem(`workout_kardio_filename_${i}`);
    localStorage.removeItem(`workout_kardio_type_${i}`);
    localStorage.removeItem(`workout_start_time_${i}`);
    localStorage.removeItem(`workout_stop_time_${i}`);
    localStorage.removeItem(`workout_saved_${i}`);
    localStorage.removeItem(`workout_status_${i}`);
  }
  // Redirect ke halaman login
  window.location.href = 'loginBeratideal.html';
}

/************************************************
 * GENERATE MODUL DARI TEMPLATE MODUL1 
 * Data Tracking HANYA untuk Hari 1, 5, dan 10 
 * yang lainya disembunyikan
 ************************************************/
/***********************************************
 * GENERATE MODUL DARI TEMPLATE MODUL1 (AMAN)
 ***********************************************/
// Membuat modul dari template.
function generateModulFromTemplate() {
  const modul1 = document.getElementById('modulHari1Wrapper');
  if (!modul1) {
    console.error('❌ Modul 1 tidak ditemukan');
    return;
  }
  const container = document.getElementById('containerModulAuto');
  if (!container) return;

  let html = '';

  // Daftar hari yang TIDAK boleh menampilkan Data Tracking (baik form maupun menu)
  const hariTanpaTracking = [2, 3, 4, 6, 7, 8, 9];

  for (let hariKe = 2; hariKe <= 10; hariKe++) {
    let clone = modul1.outerHTML;

    // ==================================
    // GANTI ID & TEXT AGAR STANDART SAMA
    // ==================================
    clone = clone
      .replaceAll(/pertemuanContent1/g, `pertemuanContent${hariKe}`)
      .replaceAll(/materiContent1/g, `materiContent${hariKe}`)
      .replaceAll(/mealplanContent1/g, `mealplanContent${hariKe}`)
      .replaceAll(/workoutContent1/g, `workoutContent${hariKe}`)
      .replaceAll(/waterContent1/g, `waterContent${hariKe}`)
      .replaceAll(/istirahatContent1/g, `istirahatContent${hariKe}`)
      .replaceAll(/trackingContent1/g, `trackingContent${hariKe}`)
      .replaceAll(/tanyaContent1/g, `tanyaContent${hariKe}`)
      .replaceAll(/selesaimodulContent1/g, `selesaimodulContent${hariKe}`)

      .replaceAll(/data-section="pertemuan1"/g, `data-section="pertemuan${hariKe}"`)
      .replaceAll(/data-section="materi1"/g, `data-section="materi${hariKe}"`)
      .replaceAll(/data-section="mealplan1"/g, `data-section="mealplan${hariKe}"`)
      .replaceAll(/data-section="workout1"/g, `data-section="workout${hariKe}"`)
      .replaceAll(/data-section="water1"/g, `data-section="water${hariKe}"`)
      .replaceAll(/data-section="istirahat1"/g, `data-section="istirahat${hariKe}"`)
      .replaceAll(/data-section="tracking1"/g, `data-section="tracking${hariKe}"`)
      .replaceAll(/data-section="tanya1"/g, `data-section="tanya${hariKe}"`)
      .replaceAll(/data-section="selesaimodul1"/g, `data-section="selesaimodul${hariKe}"`)

      // MEALPLAN
      .replaceAll(/jadwalmealplan-list/g, `jadwalmealplan-list${hariKe}`)
      // WORKOUT
      .replaceAll(/olahragaKardio-list/g, `olahragaKardio-list${hariKe}`)
      .replaceAll(/olahragaResisten-list/g, `olahragaResisten-list${hariKe}`)
      // WATER
      .replaceAll(/airputihRadioBtn/g, `airputihRadioBtn${hariKe}`)
      // ISTIRAHAT
      .replaceAll(/istirahatBtn/g, `istirahatBtn${hariKe}`)
      // TRACKING
      .replaceAll(/kondisiTubuh/g, `kondisiTubuh${hariKe}`)

      // TANYA COACH
      .replaceAll(/kirimPesanCoach\(1\)/g, `kirimPesanCoach(${hariKe})`)
      .replaceAll(/selesaiTanyaCoach\(1\)/g, `selesaiTanyaCoach(${hariKe})`)

      // VIDEO ID
      .replaceAll(/materiLink1/g, `materiLink${hariKe}`)
      .replaceAll(/videoContainerPertemuan1/g, `videoContainerPertemuan${hariKe}`)
      .replaceAll(/videoLoadingPertemuan1/g, `videoLoadingPertemuan${hariKe}`)
      .replaceAll(/videoPlayerPertemuan1/g, `videoPlayerPertemuan${hariKe}`)

      // Ganti onclick closeVideo
      .replaceAll(/closeVideo\('Pertemuan1'\)/g, `closeVideo('Pertemuan${hariKe}')`)
      .replaceAll(/closeVideo\("Pertemuan1"\)/g, `closeVideo("Pertemuan${hariKe}")`)

      // TAMBAHAN WAJIB (BUTTON)
      .replaceAll(/btnSelesaiModul1/g, `btnSelesaiModul${hariKe}`)
      .replaceAll(/selesaiModul\(1\)/g, `selesaiModul(${hariKe})`)

      // TEXT
      .replaceAll(/data-hari="1"/g, `data-hari="${hariKe}"`)
      .replaceAll(/Hari Pertama/g, `Hari ${getDayName(hariKe)}`)
      .replaceAll(/Modul Pertama/g, `Modul ${getDayName(hariKe)}`)
      .replaceAll(/di Modul Pertama/g, `di Modul ${getDayName(hariKe)}`)
      .replaceAll(/1\.1/g, `${hariKe}.1`)
      .replaceAll(/1\.2/g, `${hariKe}.2`)
      .replaceAll(/1\.3/g, `${hariKe}.3`)
      .replaceAll(/1\.4/g, `${hariKe}.4`)
      .replaceAll(/1\.5/g, `${hariKe}.5`)
      .replaceAll(/1\.6/g, `${hariKe}.6`)
      .replaceAll(/1\.7/g, `${hariKe}.7`)
      .replaceAll(/1\.8/g, `${hariKe}.8`)
      .replaceAll(/1\.9/g, `${hariKe}.9`)
      .replaceAll(/1\.10/g, `${hariKe}.10`)

      // Ganti data-section="Pertemuan1"
      .replaceAll(/data-section=["']Pertemuan1["']/g, `data-section="Pertemuan${hariKe}"`);

    // VIDEO (GLOBAL FIX)
    clone = clone.replaceAll(
      /data-url="Video\/.*?\.mp4"/g,
      `data-url="${fileMateri[hariKe].video}"`
    );

    // PDF
    clone = clone
      .replaceAll(/data-url="pdf\/mealplan1\.pdf"/g, fileMateri[hariKe].mealplan)
      .replaceAll(/data-url="pdf\/workout1\.pdf"/g, fileMateri[hariKe].workout)
      .replaceAll(/data-url="pdf\/water1\.pdf"/g, fileMateri[hariKe].water)
      .replaceAll(/data-url="pdf\/istirahat1\.pdf"/g, fileMateri[hariKe].istirahat)
      .replaceAll(/data-url="pdf\/tracking1\.pdf"/g, fileMateri[hariKe].tracking);

    // ============================================================
    // 🔥 SEMBUNYIKAN MENU LINK DATA TRACKING UNTUK HARI TERTENTU
    // Data Tracking HANYA untuk Hari 1, 5, dan 10
    // ============================================================
    if (hariTanpaTracking.includes(hariKe)) {
      // 1. Sembunyikan menu link Data Tracking (2.6, 3.6, 4.6, 6.6, 7.6, 8.6 dan 9.6)
      const menuLinkRegex = new RegExp(
        `<a href="#" class="menu-item submenu-trigger" data-target="trackingContent${hariKe}">[\\s\\S]*?${hariKe}\\.6 Data Tracking Hari [^<]+</a>`,
        'gi'
      );
      clone = clone.replace(menuLinkRegex, '');

      // 2. Sembunyikan submenu tracking content
      clone = clone.replace(
        new RegExp(
          `(<div class="submenu-content" id="trackingContent${hariKe}" style="display: none;">)`,
          'gi'),
        '<div class="submenu-content" id="trackingContent' + hariKe +
        '" style="display: none; display: none !important;" data-tracking-hidden="true">'
      );
    }

    html += clone;
  }
  container.innerHTML = html;

  // 🔧 TAMBAHKAN CSS UNTUK MEMASTIKAN DATA TRACKING TERSEMBUNYI
  const styleId = 'hideTrackingStyle';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      /* Sembunyikan Data Tracking untuk hari yang tidak diperlukan */
      .submenu-content[data-tracking-hidden="true"] {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  console.log('✅ Modul 2-10 + Video + PDF AUTO LOAD (FIXED)');
  console.log(
    '📊 Data Tracking (menu & form) hanya untuk hari 1, 5, 10 - lainnya disembunyikan');
}


/******************************************************************
 * GENERATE MODUL DARI TEMPLATE MODUL1 
 * GUNAKAN KEMBALI FUNGSI INI JIKA INGIN MENAMPILKAN KEMBALI SEMUA 
 * "Data Tracking" DISETIAP MODUL
 *******************************************************************/
// Memperbarui clone saat memproses master generate modul dari template.
function MASTER_generateModulFromTemplate() {
  // const modul1 = document.querySelector('[data-hari="1"]')?.closest('.menu-accordion-item');
  const modul1 = document.getElementById('modulHari1Wrapper');
  if (!modul1) {
    console.error('❌ Modul 1 tidak ditemukan');
    return;
  }
  const container = document.getElementById('containerModulAuto');
  if (!container) return;
  let html = '';
  for (let hariKe = 2; hariKe <= 10; hariKe++) {
    let clone = modul1.outerHTML;

    // ==================================
    // GANTI ID & TEXT AGAR STANDART SAMA
    // ==================================
    clone = clone
      .replaceAll(/pertemuanContent1/g, `pertemuanContent${hariKe}`)
      .replaceAll(/materiContent1/g, `materiContent${hariKe}`)
      .replaceAll(/mealplanContent1/g, `mealplanContent${hariKe}`)
      .replaceAll(/workoutContent1/g, `workoutContent${hariKe}`)
      .replaceAll(/waterContent1/g, `waterContent${hariKe}`)
      .replaceAll(/istirahatContent1/g, `istirahatContent${hariKe}`)
      .replaceAll(/trackingContent1/g, `trackingContent${hariKe}`)
      .replaceAll(/tanyaContent1/g, `tanyaContent${hariKe}`)
      .replaceAll(/selesaimodulContent1/g, `selesaimodulContent${hariKe}`)

      .replaceAll(/data-section="pertemuan1"/g, `data-section="pertemuan${hariKe}"`)
      .replaceAll(/data-section="materi1"/g, `data-section="materi${hariKe}"`)
      .replaceAll(/data-section="mealplan1"/g, `data-section="mealplan${hariKe}"`)
      .replaceAll(/data-section="workout1"/g, `data-section="workout${hariKe}"`)
      .replaceAll(/data-section="water1"/g, `data-section="water${hariKe}"`)
      .replaceAll(/data-section="istirahat1"/g, `data-section="istirahat${hariKe}"`)
      .replaceAll(/data-section="tracking1"/g, `data-section="tracking${hariKe}"`)
      .replaceAll(/data-section="tanya1"/g, `data-section="tanya${hariKe}"`)
      .replaceAll(/data-section="selesaimodul1"/g, `data-section="selesaimodul${hariKe}"`)

      // MEALPLAN
      .replaceAll(/jadwalmealplan-list/g, `jadwalmealplan-list${hariKe}`)
      // WORKOUT
      .replaceAll(/olahragaKardio-list/g, `olahragaKardio-list${hariKe}`)
      .replaceAll(/olahragaResisten-list/g, `olahragaResisten-list${hariKe}`)
      // WATER
      .replaceAll(/airputihRadioBtn/g, `airputihRadioBtn${hariKe}`)
      // ISTIRAHAT
      .replaceAll(/istirahatBtn/g, `istirahatBtn${hariKe}`)
      // TRACKING
      .replaceAll(/kondisiTubuh/g, `kondisiTubuh${hariKe}`)

      // TANYA COACH
      // Ganti onclick untuk Tanya Coach
      .replaceAll(/kirimPesanCoach\(1\)/g, `kirimPesanCoach(${hariKe})`)
      .replaceAll(/selesaiTanyaCoach\(1\)/g, `selesaiTanyaCoach(${hariKe})`)

      // VIDEO ID
      .replaceAll(/materiLink1/g, `materiLink${hariKe}`)
      .replaceAll(/videoContainerPertemuan1/g, `videoContainerPertemuan${hariKe}`)
      .replaceAll(/videoLoadingPertemuan1/g, `videoLoadingPertemuan${hariKe}`)
      .replaceAll(/videoPlayerPertemuan1/g, `videoPlayerPertemuan${hariKe}`)

      // Ganti onclick closeVideo
      .replaceAll(/closeVideo\('Pertemuan1'\)/g, `closeVideo('Pertemuan${hariKe}')`)
      .replaceAll(/closeVideo\("Pertemuan1"\)/g, `closeVideo("Pertemuan${hariKe}")`)

      // TAMBAHAN WAJIB (BUTTON)
      .replaceAll(/btnSelesaiModul1/g, `btnSelesaiModul${hariKe}`)
      .replaceAll(/selesaiModul\(1\)/g, `selesaiModul(${hariKe})`)

      // TEXT
      .replaceAll(/data-hari="1"/g, `data-hari="${hariKe}"`)
      .replaceAll(/Hari Pertama/g, `Hari ${getDayName(hariKe)}`)
      .replaceAll(/Modul Pertama/g, `Modul ${getDayName(hariKe)}`)
      .replaceAll(/di Modul Pertama/g, `di Modul ${getDayName(hariKe)}`)
      .replaceAll(/1\.1/g, `${hariKe}.1`)
      .replaceAll(/1\.2/g, `${hariKe}.2`)
      .replaceAll(/1\.3/g, `${hariKe}.3`)
      .replaceAll(/1\.4/g, `${hariKe}.4`)
      .replaceAll(/1\.5/g, `${hariKe}.5`)
      .replaceAll(/1\.6/g, `${hariKe}.6`)
      .replaceAll(/1\.7/g, `${hariKe}.7`)
      .replaceAll(/1\.8/g, `${hariKe}.8`)
      .replaceAll(/1\.9/g, `${hariKe}.9`)
      .replaceAll(/1\.10/g, `${hariKe}.10`)

      // Ganti data-section="Pertemuan1"
      .replaceAll(/data-section=["']Pertemuan1["']/g, `data-section="Pertemuan${hariKe}"`);

    // VIDEO (GLOBAL FIX)
    clone = clone.replaceAll(
      /data-url="Video\/.*?\.mp4"/g,
      `data-url="${fileMateri[hariKe].video}"`
    );

    // PDF
    clone = clone
      .replaceAll(/data-url="pdf\/mealplan1\.pdf"/g, fileMateri[hariKe].mealplan)
      .replaceAll(/data-url="pdf\/workout1\.pdf"/g, fileMateri[hariKe].workout)
      .replaceAll(/data-url="pdf\/water1\.pdf"/g, fileMateri[hariKe].water)
      .replaceAll(/data-url="pdf\/istirahat1\.pdf"/g, fileMateri[hariKe].istirahat)
      .replaceAll(/data-url="pdf\/tracking1\.pdf"/g, fileMateri[hariKe].tracking);
    html += clone;
  }
  container.innerHTML = html;
  console.log('✅ Modul 2-10 + Video + PDF AUTO LOAD (FIXED)');
}

/**********************************************
 * Tandai Submenu Selesai (Generic & Reusable) *
 ***********************************************/
// Memperbarui icon.className saat memproses tandai submenu selesai.
function tandaiSubmenuSelesai(hariKe, submenuKeyword) {
  document.querySelectorAll('.menu-item').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ item => {
    const text = item.textContent || '';
    const cocokHari = hariKe == null || text.includes(`Hari ${hariKe}`);
    const cocokSub = text.includes(submenuKeyword);

    if (cocokHari && cocokSub) {
      if (!item.querySelector('.submenu-done')) {
        const icon = document.createElement('span');
        icon.className = 'submenu-done';
        icon.innerHTML = '✓';
        icon.style.cssText = `
          display:inline-flex;
          align-items:center;
          justify-content:center;
          width:14px;height:14px;
          border-radius:50%;
          border:1.5px solid #2ecc71;
          color:#2ecc71;
          font-size:10px;
          margin-left:6px;
        `;
        item.appendChild(icon);
      }
    }
  });
}

/*******************************************
 * Ambil Container Submenu Berdasarkan Hari *
 ********************************************/
// Mengambil submenu container.
function getSubmenuContainer(hariKe, prefix) {
  if (!hariKe || !prefix) return null
  return document.getElementById(prefix + hariKe);
}

/*********************************************
 * Enable / Disable Semua Komponen di Submenu *
 **********************************************/
// Mengatur submenu disabled.
function setSubmenuDisabled(hariKe, containerPrefix, disabled = true) {
  const container = getSubmenuContainer(hariKe, containerPrefix);
  if (!container) return;
  // Disable semua input
  const inputs = container.querySelectorAll(
    'input, select, textarea, button'
  );
  inputs.forEach(el => {
    el.disabled = disabled;
  });
}

/**************************
 * Disable Centang Section *
 ***************************/
// Menonaktifkan centang di section.
function disableCentangDiSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const btn = section.querySelector('a, button');
  if (btn) {
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.5';
    btn.classList.add('disabled');
  }
}

/**********************************************
 * Simpan status completion dengan user prefix *
 ***********************************************/
// Menyimpan completion status.
function saveCompletionStatus(submenuType, hariKe, status) {
  const userId = localStorage.getItem('userId');
  if (!userId) return;

  const key = `${submenuType}_${userId}_hari_${hariKe}`;
  localStorage.setItem(key, status);
  localStorage.setItem(`${key}_completed`, new Date().toISOString());

  // Update progress data di localStorage
  const progressKey = `progressData_${userId}`;
  let progressData = JSON.parse(localStorage.getItem(progressKey) || '{}');

  if (!progressData.success) {
    progressData = {
      success: true,
      perkenalan: progressData.perkenalan || false,
      materiHari1: progressData.materiHari1 || false,
      mealplanHari1: progressData.mealplanHari1 || false,
      workoutHari1: progressData.workoutHari1 || false,
      waterHari1: progressData.waterHari1 || false,
      istirahatHari1: progressData.istirahatHari1 || false,
      trackingHari1: progressData.trackingHari1 || false,
      tanyaHari1: progressData.tanyaHari1 || false
    };
  }

  // Update field yang sesuai
  const fieldMap = {
    'materi': 'materiHari1',
    'mealplan': 'mealplanHari1',
    'workout': 'workoutHari1',
    'water': 'waterHari1',
    'istirahat': 'istirahatHari1',
    'tracking': 'trackingHari1',
    'tanya': 'tanyaHari1'
  };

  const field = fieldMap[submenuType];
  if (field && hariKe === 1) {
    progressData[field] = true;
  }

  localStorage.setItem(progressKey, JSON.stringify(progressData));

  // Apply UI changes
  disableButtonsAfterCompletion(hariKe, submenuType);
  updateSubmenuLinkUI(hariKe, submenuType);
}

/**********************************************
 * Check status completion untuk user tertentu *
 ***********************************************/
// Memeriksa completion status.
function checkCompletionStatus(userId, submenuType, hariKe) {
  // Cek dari localStorage user-specific
  const key = `${submenuType}_${userId}_hari_${hariKe}`;
  const status = localStorage.getItem(key);

  if (status === 'completed') {
    return true;
  }

  // Fallback: cek dari progress data
  const progressKey = `progressData_${userId}`;
  const progressData = JSON.parse(localStorage.getItem(progressKey) || '{}');

  if (progressData.success && hariKe === 1) {
    const fieldMap = {
      'materi': 'materiHari1',
      'mealplan': 'mealplanHari1',
      'workout': 'workoutHari1',
      'water': 'waterHari1',
      'istirahat': 'istirahatHari1',
      'tracking': 'trackingHari1',
      'tanya': 'tanyaHari1'
    };
    const field = fieldMap[submenuType];
    return progressData[field] || false;
  }
  return false;
}

/************************
 * Setup Accordian Menu *
 ************************/
// Memperbarui targetContent.style.display saat memproses setup accordion toggle.
function setupAccordionToggle() {
  let currentOpenMenu = null;
  document.querySelectorAll('.menu-header').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ header => {
    header.setAttribute('data-bs-toggle', '');
    header.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function(e) {
      // CEK APAKAH DISABLED
      if (this.classList.contains('disabled')) {
        e.preventDefault();
        e.stopPropagation();
        showMessage('warning', 'Selesaikan Perkenalan terlebih dahulu!', 3000,
          `perkenalanContent`);
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      const targetId = this.getAttribute('data-bs-target');
      const targetContent = document.querySelector(targetId);

      if (!targetContent) return;
      // Accordion toggle logic...
      if (currentOpenMenu === targetId) {
        // TUTUP menu
        targetContent.style.display = 'none';
        targetContent.classList.remove('show');
        this.classList.add('collapsed');
        currentOpenMenu = null;
      } else {
        // BUKA menu baru
        if (currentOpenMenu) {
          const previousContent = document.querySelector(currentOpenMenu);
          const previousHeader = document.querySelector(
            `[data-bs-target="${currentOpenMenu}"]`);
          if (previousContent && previousHeader) {
            previousContent.style.display = 'none';
            previousContent.classList.remove('show');
            previousHeader.classList.add('collapsed');
          }
        }

        // Buka menu baru
        targetContent.style.display = 'block';
        targetContent.classList.add('show');
        this.classList.remove('collapsed');
        currentOpenMenu = targetId;
      }
    });
  });
}

/**************************************
 * Apply Lock System yang lebih strict *
 ***************************************/
// Menerapkan lock system.
function applyLockSystem(progress) {
  console.log('🔒 Apply Lock System');
  // jika user sudah pernah mulai modul apapun → jangan lock
  const sudahMulai =
    progress.perkenalan === true ||
    progress.materiHari1 === true ||
    progress.mealplanHari1 === true ||
    progress.workoutHari1 === true ||
    progress.waterHari1 === true ||
    progress.istirahatHari1 === true ||
    progress.trackingHari1 === true ||
    progress.tanyaHari1 === true ||
    progress.tanyaHari1 === "OK"
  progress.selesaimodulHari1 === true ||
    progress.selesaimodulHari1 === "OK";

  if (sudahMulai) {
    console.log("✅ User sudah mulai program → tidak dikunci");
    return;
  }
  console.log("🔒 User baru → semua modul dikunci");
  for (let i = 1; i <= 10; i++) {
    const header = document.querySelector(`[data-hari="${i}"]`);
    if (!header) continue;
    header.classList.add('disabled');
    header.style.pointerEvents = 'none';
    header.style.cursor = 'not-allowed';
  }

  // perkenalan tetap aktif
  const perkenalanHeader = document.querySelector('[data-bs-target="#perkenalanContent"]');
  if (perkenalanHeader) {
    perkenalanHeader.classList.remove('disabled');
    perkenalanHeader.style.pointerEvents = 'auto';
    perkenalanHeader.style.cursor = 'pointer';
  }
}

/*************************************
 * Terapkan Progress User dari Server *
 **************************************/
// Menerapkan existing pengguna progres.
function applyExistingUserProgress(progress) {
  console.log('📊 Apply Existing Progress FINAL');
  console.log('📊 Progress data received:', JSON.stringify(progress, null, 2));
  window.userProgress = progress;

  // PERKENALAN
  if (progress.perkenalan === true) {
    updateSubmenuLinkUI('perkenalan', 0);
    disableSelesaiPerkenalanButton();
  }

  // Fungsi untuk menerapkan UI progress dengan pengecekan DOM
  // Menerapkan uiwhen ready.
  const applyUIWhenReady = (hariKe, retryCount = 0) => {
    if (retryCount > 20) {
      console.warn(`⚠️ Gagal menerapkan UI untuk hari ${hariKe} setelah 20 kali percobaan`);
      return;
    }

    const container = document.getElementById(`pertemuanContent${hariKe}`);
    if (!container && hariKe <= 10) {
      requestAnimationFrame(() => applyUIWhenReady(hariKe, retryCount + 1));
      return;
    }

    // Materi
    if (progress[`materiHari${hariKe}`] === true || progress[`materiHari${hariKe}`] ===
      "OK") {
      lockMateriVideo(hariKe);
      const btn = document.getElementById(`btnMateriDone${hariKe}`);
      if (btn) disableButtonFully(btn);
      updateSubmenuLinkUI('materi', hariKe);
      console.log(`🔒 Apply progress: materi hari ${hariKe} selesai`);
    }

    // Mealplan
    if (progress[`mealplanHari${hariKe}`] === true || progress[`mealplanHari${hariKe}`] ===
      "OK") {
      lockmealplanUI(hariKe);
      updateSubmenuLinkUI('mealplan', hariKe);
      console.log(`🔒 Apply progress: mealplan hari ${hariKe} selesai`);
    }

    // Workout
    if (progress[`workoutHari${hariKe}`] === true || progress[`workoutHari${hariKe}`] ===
      "OK") {
      updateSubmenuLinkUI('workout', hariKe);
      disableButtonsAfterCompletion(hariKe, 'workout');
      console.log(`🔒 Apply progress: workout hari ${hariKe} selesai`);
    }

    // Water
    if (progress[`waterHari${hariKe}`] === true || progress[`waterHari${hariKe}`] === "OK") {
      updateSubmenuLinkUI('water', hariKe);
      disableButtonsAfterCompletion(hariKe, 'water');
      console.log(`🔒 Apply progress: water hari ${hariKe} selesai`);
    }

    // Istirahat
    if (progress[`istirahatHari${hariKe}`] === true || progress[`istirahatHari${hariKe}`] ===
      "OK") {
      updateSubmenuLinkUI('istirahat', hariKe);
      disableButtonsAfterCompletion(hariKe, 'istirahat');
      console.log(`🔒 Apply progress: istirahat hari ${hariKe} selesai`);
    }

    // Tracking
    if (progress[`trackingHari${hariKe}`] === true || progress[`trackingHari${hariKe}`] ===
      "OK") {
      updateSubmenuLinkUI('tracking', hariKe);
      disableButtonsAfterCompletion(hariKe, 'tracking');
      console.log(`🔒 Apply progress: tracking hari ${hariKe} selesai`);
    }

    // Tanya Coach
    if (progress[`tanyaHari${hariKe}`] === true || progress[`tanyaHari${hariKe}`] === "OK") {
      updateSubmenuLinkUI('tanya', hariKe);
      disableButtonsAfterCompletion(hariKe, 'tanya');
      console.log(`🔒 Apply progress: tanya hari ${hariKe} selesai`);
    }

    // Selesai Modul
    if (progress[`selesaimodulHari${hariKe}`] === true || progress[
        `selesaimodulHari${hariKe}`] === "OK") {
      updateSubmenuLinkUI('selesaimodul', hariKe);
      disableButtonsAfterCompletion(hariKe, 'selesaimodul');
      console.log(`🔒 Apply progress: selesaimodul hari ${hariKe} selesai`);
    }
  };

  // Terapkan UI untuk semua hari
  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    requestAnimationFrame(() => applyUIWhenReady(hariKe));
  }
}

/************************************
 * Disable button secara TOTAL (UX) *
 ************************************/
// Menonaktifkan tombol fully.
function disableButtonFully(el) {
  if (!el) return;
  el.disabled = true;
  el.dataset.done = 'true';
  el.style.pointerEvents = 'none';
  el.style.cursor = 'default';
  el.onclick = null;
  if (el.classList.contains('btn-success')) {
    el.classList.remove('btn-success');
    el.classList.add('btn-secondary');
  }
  const parent = el.parentElement;
  if (parent) parent.style.cursor = 'default';
}

/**********************
 * Kunci UI Meal Plan *
 **********************/
// Memperbarui input.readOnly saat memproses lockmealplan ui.
function lockmealplanUI(hariKe) {
  console.log(`🔒 Mengunci Meal Plan UI hari ${hariKe}`);

  const container = document.getElementById(`mealplanContent${hariKe}`);
  if (!container) return;
  //1️⃣ Disabled Tombol Upload Meal Plan (berdasarkan onclick)
  container.querySelectorAll('button[onclick]').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ btn => {
    const onclick = btn.getAttribute('onclick') || '';
    // ✅ HANYA tombol upload meal
    if (onclick.includes('uploadMealItem')) {
      disableButtonFully(btn);
    }
  });

  // 2️⃣ Disabled Input Text (VISUAL LOCK)
  container.querySelectorAll('input.form-control').forEach(input => {
    input.readOnly = true;
    // input.style.pointerEvents = 'none';
    input.style.opacity = '0.6';
    input.style.cursor = 'not-allowed';
  });

  // 3️⃣ DISABLE TOMBOL SELESAI
  const btnSelesai = document.getElementById(`btnSelesaiMealplan${hariKe}`);
  if (btnSelesai) {
    disableButtonFully(btnSelesai);
  }
  console.log(`✅ Meal Plan hari ${hariKe} terkunci (X & PDF tetap aktif)`);
}

/***********************
 * Lock modul tertentu  *
 ************************/
// Mengunci modul.
function lockModul(hariKe) {
  const modulHeader = document.querySelector(`[data-hari="${hariKe}"]`);
  if (!modulHeader) return;

  modulHeader.classList.add('disabled');
  modulHeader.style.pointerEvents = 'none';
  modulHeader.style.opacity = '0.5';
  modulHeader.style.cursor = 'not-allowed';

  // 🔥 FIX ICON SINGLE
  let icon = modulHeader.querySelector('.status-lock, .status-unlock');

  if (icon) {
    icon.className = 'fas fa-lock status-lock';
    icon.style.color = '#999';
  }
}

/************************************************************
 * AUTO UNLOCK MODUL BERDASARKAN PROGRESS
 * FUNGSI KONTROL MANAGER (yang memutuskan modul mana dibuka)
 ************************************************************/
// Menerapkan unlock modul.
function applyUnlockModul(progress) {
  console.log('🔓 applyUnlockModul() dipanggil dengan progress:', progress);

  // Lock semua dulu
  for (let i = 2; i <= 10; i++) {
    console.log(`🔒 Locking Modul Hari ${i}`);
    lockModul(i);
  }

  // Jika perkenalan selesai → UNLOCK Modul Hari 1!
  if (progress.perkenalan === true) {
    console.log('🔓 Perkenalan selesai → UNLOCK Modul Hari 1');
    unlockModul(1);
  }

  // 🔥 FIX: terima true dan "OK"
  for (let i = 1; i <= 9; i++) {
    console.log(`🔍 Cek selesaimodulHari${i} =`, progress[`selesaimodulHari${i}`]);
    if (progress[`selesaimodulHari${i}`] === true || progress[`selesaimodulHari${i}`] ===
      "OK") {
      console.log(`✅ Unlock Modul Hari ${i + 1}`);
      unlockModul(i + 1);
    }
  }
  console.log('🔓 applyUnlockModul() SELESAI');
}

/************************************************
 * Unlock modul FIX FINAL
 * FUNGSI EKSEKUTOR/TUKANG (aksi langsung ke DOM)
 *************************************************/
// Memperbarui modulHeader.style.pointerEvents saat memproses unlock modul.
function unlockModul(hariKe) {
  console.log(`🔓 Attempting to unlock Modul Hari ${hariKe}`);

  const modulHeader = document.querySelector(`[data-hari="${hariKe}"]`);
  if (!modulHeader) {
    console.warn(`⚠️ Modul Hari ${hariKe} tidak ditemukan di DOM!`);
    return;
  }

  modulHeader.classList.remove('disabled');
  modulHeader.style.pointerEvents = 'auto';
  modulHeader.style.opacity = '1';
  modulHeader.style.cursor = 'pointer';

  // FIX collapse
  modulHeader.classList.remove('collapsed');
  modulHeader.setAttribute('aria-expanded', 'false');

  // 🔥 FIX ICON (HANYA 1 ICON)
  let icon = modulHeader.querySelector('.status-lock, .status-unlock');

  console.log(`🔍 Icon ditemukan untuk Modul Hari ${hariKe}:`, icon);

  if (icon) {
    icon.className = 'fas fa-unlock status-unlock';
    icon.style.color = '#000e3d';
    console.log(`✅ Icon untuk Modul Hari ${hariKe} diubah menjadi UNLOCK`);
  }

  console.log(`✅ Modul Hari ${hariKe} UNLOCKED`);
}

/************************************
 * Lock semua modul untuk user baru  *
 *************************************/
// Menerapkan lock untuk baru pengguna.
function applyLockForNewUser() {
  console.log('🔐 STRICT lock semua modul untuk user baru');
  // 🔒 STRICT LOCK modul hari 1–10
  for (let i = 1; i <= 10; i++) {
    lockModul(i); // ✅ PAKAI YANG BENAR
  }

  // ✅ Perkenalan tetap terbuka
  const perkenalanHeader = document.querySelector('[data-bs-target="#perkenalanContent"]');
  if (perkenalanHeader) {
    perkenalanHeader.classList.remove('disabled');
    perkenalanHeader.style.pointerEvents = 'auto';
    perkenalanHeader.style.opacity = '1';
    perkenalanHeader.style.cursor = 'pointer';
  }
  console.log('✅ User baru: hanya Perkenalan yang aktif');
}

/*******************************
 * Update UI Perkenalan lengkap *
 ********************************/
// Memperbarui perkenalan UI.
function updatePerkenalanUI() {
  console.log('🔄 Updating Perkenalan UI...');
  const status = getCompletionStatus('perkenalan', 0);
  if (status === 'completed') {
    // Disable tombol ✓ video SAJA
    const section = document.getElementById('perkenalanContent');
    if (section) {
      const btn = section.querySelector('.btn-check, a, button');
      if (btn) {
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.5';
      }
    }
    // Tandai submenu selesai
    tandaiSubmenuSelesai(null, 'Selesai Perkenalan');
  }
  console.log('✅ Perkenalan UI updated');
}

/***********************************
 * Setup Seluruh Komponen Internal *
 * *********************************/
// Memperbarui progress saat memproses setup semua components internal.
function setupAllComponentsInternal(progress = {}) {
  console.log('🔧 setupAllComponentsInternal dipanggil dengan progress:', progress);
  // 🔥 FIX: pastikan progress selalu ada
  if (!progress) progress = {};

  // Submenu triggers
  document.querySelectorAll('.submenu-trigger').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      const target = this.getAttribute('data-target');
      showSubmenu(target);
    });
  });

  // Setup tombol close di semua submenu
  document.querySelectorAll('.btn-close-header').forEach(btn => {
    btn.addEventListener('click', function() {
      const targetId = this.closest('.submenu-content').id;
      hideSubmenu(targetId);
    });
  });

  // Setup video links
  setupAllLinks();
  // Setup playlist
  setupPlaylistTriggers();
  // Setup Materi Perkenalan
  setupPerkenalanCompletion();
  // Setup PDF links
  setupPanduanPDFLinks();
  // Setup tombol "Cek Disini"
  setupCekDisiniButtons();
  // Setup materi completion (NO applyUnlockModul here!)
  setupMateriCompletion();
  // Setup meal plan
  generateMealplanForms();
  for (let i = 1; i <= 10; i++) {
    checkMealplanStatus(i);
    loadMealplanProgress(i);
  }

  // Setup tentang overlay
  document.getElementById('btnCloseAbout').addEventListener('click', hideAbout);
  // Workout
  generateWorkoutForms();
  initializeAllWorkoutDays();
  // Water
  addWaterReminderStyles();
  initializeAllWaterReminderForms();
  for (let i = 1; i <= 10; i++) {
    const waterLink = document.querySelector(`[onclick="waterReminder(${i})"]`);
    if (waterLink) {
      // Menangani klik pada elemen ini.
      waterLink.onclick = function(e) {
        e.preventDefault();
        showWaterReminderForm(i);
      };
    }
  }
  document.querySelectorAll('[data-target^="waterContent"]').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ item => {
    item.addEventListener('click', function() {
      const hariKe = parseInt(
        this.getAttribute('data-target').replace('waterContent', '')
      );
      window.activeWaterHari = hariKe;
    });
  });
  document.querySelectorAll('[id^="btnSelesaiWater"]').forEach(btn => {
    btn.disabled = true;
  });

  // Istirahat - Inisialisasi form untuk semua hari
  initializeIstirahatForms();
  // Tracking - Inisialisasi form untuk semua hari
  initializeTrackingForms();
  // Video
  initializeAllVideoPlayers();
  // Setup tombol untuk video Panduan & Perkenalan
  setupNonModulVideoButtons();
  // Sembunyikan semua PDF viewer saat halaman dimuat
  document.querySelectorAll('.pdf-viewer').forEach(viewer => {
    viewer.style.display = 'none';
  });
  console.log('🔍 Testing server connection on startup...');
}

/**************************************
 * Update navbar untuk user yang login *
 ***************************************/
// Memperbarui navbar untuk logged in pengguna.
function updateNavbarForLoggedInUser() {
  const loginMenuItem = document.getElementById('loginMenuItem');
  if (!loginMenuItem) return;

  const userId = localStorage.getItem('userId');
  if (!userId) return;

  const parentUl = loginMenuItem.closest('ul.navbar-nav');
  if (parentUl) {
    // Mobile → kiri | Desktop → kanan
    if (window.innerWidth <= 591) {
      parentUl.classList.remove('ms-auto', 'mx-auto');
    } else {
      parentUl.classList.add('ms-auto');
      parentUl.classList.remove('mx-auto');
    }
  }

  // 🔑 PENTING: pakai nav-link, BUKAN div
  loginMenuItem.innerHTML = `
    <a href="#" class="nav-link main-menu-link d-flex align-items-center gap-3" onclick="logout()">
      <span class="fw-bold text-dark">
        <i class="fas fa-user me-1"></i>${userId}
      </span>
      <i class="fas fa-sign-out-alt text-danger"></i>
    </a>
  `;
}

// Di dalam generate HTML untuk submenu
// Membuat submenu HTML.
function createSubmenuHTML(hariKe) {
  return `
        <!-- Materi Video -->
        <a href="https://www.youtube.com/watch?v=Zg_badTE2Ec" 
          class="menu-item video-link" onclick="showSubmenuWithStatus('videoContainerPertemuan${hariKe}', ${hariKe}, 'materi')"
          style="max-width: 100%;" data-section="Pertemuan${hariKe}" 
          data-type="youtube" data-url="https://www.youtube.com/watch?v=Zg_badTE2Ec" id="materiLink${hariKe}">
          ${hariKe}.1 Materi Hari ${getDayName(hariKe)} 
        </a>
        
        <!-- Meal Plan -->
        <a href="#" 
          class="menu-item submenu-trigger" onclick="showSubmenuWithStatus('mealplanContent${hariKe}', ${hariKe}, 'mealplan')" 
          data-target="mealplanContent${hariKe}" id="mealplanLink${hariKe}">
          ${hariKe}.2 Meal Plan Hari ${getDayName(hariKe)}
       </a>
        
        <!-- Workout -->
        <a href="#"
          class="menu-item submenu-trigger" onclick="showSubmenuWithStatus('workoutContent${hariKe}', ${hariKe}, 'workout')" 
          data-target="workoutContent${hariKe}" id="workoutLink${hariKe}">
          ${hariKe}.3 Workout Hari ${getDayName(hariKe)}
        </a>
        
        <!-- Water Reminder -->
        <a href="#"
          class="menu-item submenu-trigger" onclick="showSubmenuWithStatus('waterContent${hariKe}', ${hariKe}, 'water')" 
          data-target="waterContent${hariKe}" id="waterLink${hariKe}">
          ${hariKe}.4 Water Reminder Hari ${getDayName(hariKe)}
        </a>
        
        <!-- Waktu Istirahat -->
        <a href="#"
          class="menu-item submenu-trigger" onclick="showSubmenuWithStatus('istirahatContent${hariKe}', ${hariKe}, 'istirahat')" 
          data-target="istirahatContent${hariKe}" id="istirahatLink${hariKe}">
          ${hariKe}.5 Waktu Istirahat Hari ${getDayName(hariKe)}
        </a>
        
        <!-- Data Tracking -->
        <a href="#"
          class="menu-item submenu-trigger" onclick="showSubmenuWithStatus('trackingContent${hariKe}', ${hariKe}, 'tracking')" 
          data-target="trackingContent${hariKe}" id="trackingLink${hariKe}">
          ${hariKe}.6 Data Tracking Hari ${getDayName(hariKe)}
        </a>
        
        <!-- Tanya Coach -->
        <a href="#"
          class="menu-item submenu-trigger" onclick="showSubmenuWithStatus('tanyaContent${hariKe}', ${hariKe}, 'tanya')" 
          data-target="tanyaContent${hariKe}" id="tanyaLink${hariKe}">
          ${hariKe}.7 Tanya Coach ? Hari ${getDayName(hariKe)}
        </a>

        <!-- Selesai Modul -->
        <a href="#" 
          class="menu-item submenu-trigger" onclick="showSubmenuWithStatus('selesaimodulContent${hariKe}', ${hariKe}, 'selesaimodul')" 
          data-target="selesaimodulContent${hariKe}" id="selesaimodulLink${hariKe}">
          ${hariKe}.8 Selesai Modul Hari ${getDayName(hariKe)}
        </a>
    `;
}

/**********************************************************
 * Load progress dari localStorage dan apply button status *
 ***********************************************************/
// Memuat progres dari storage.
function loadProgressFromStorage() {
  console.log('📂 Memuat progress dari storage...');
  // Ambil data progress
  const progressData = localStorage.getItem('progressData');
  const userId = localStorage.getItem('userId');
  if (progressData) {
    const progress = JSON.parse(progressData);
    console.log('📊 Progress ditemukan:', progress);
    // Aplikasikan ke UI
    applyProgressToUI(progress);
    // Apply button status untuk semua hari
    for (let hariKe = 1; hariKe <= 10; hariKe++) {
      checkAndApplyButtonStatus(hariKe);
    }
  } else if (userId) {
    // Jika ada userId tapi tidak ada progress, coba ambil dari server
    console.log('🔄 Ambil progress dari server...');
    fetchProgressFromServer(userId);
  }
}

/*******************************************
 * Fungsi Load lengkap progress dari Server *
 * dan restore Nama Konsumen                *  
 ********************************************/
// Memuat lengkap progres dari server.
async function loadCompleteProgressFromServer(userId, hariKe = 1) {
  return new Promise((resolve, reject) => {
    console.log(`📡 Loading COMPLETE progress for ${userId}, day ${hariKe}`);
    const callbackName = 'cb_complete_progress_' + Date.now();
    const script = document.createElement('script');
    script.src =
      `${URL_dbProgram}?action=getUserCompleteProgress` +
      `&userId=${encodeURIComponent(userId)}` +
      `&hariKe=${hariKe}` +
      `&callback=${callbackName}`;

    // Menangani respons JSONP dari layanan yang dipanggil.
    window[callbackName] = function(response) {
      console.log('📊 Complete progress response:', response);
      console.log('📊 Complete progress response FULL OBJECT:', JSON.parse(JSON
        .stringify(response)));
      console.log('📊 Complete progress keys:', Object.keys(response));
      try {
        if (response && response.success) {
          // Simpan Nama Konsumen ke localstorage dari sheet PROGRAM kolom E (Nama Konsumen)
          if (
            response.workoutData &&
            response.workoutData.namaKonsumen &&
            response.workoutData.namaKonsumen.trim() !== ''
          ) {
            localStorage.setItem(
              'namaKonsumen',
              response.workoutData.namaKonsumen.trim()
            );
            console.log(
              '👤 Nama Konsumen disimpan:',
              response.workoutData.namaKonsumen
            );
          }

          // Simpan Nomor HP ke localStorage jika tersedia di response
          if (response.userHP) {
            localStorage.setItem('userHP', response.userHP);
            console.log('📱 Nomor HP disimpan dari complete progress:', response
              .userHP);
          }

          // Simpan complete progress user
          localStorage.setItem(
            `completeProgress_${userId}`,
            JSON.stringify(response)
          );

          // Apply ke UI dengan delay untuk memastikan DOM siap
          setTimeout(() => {
            applyCompleteProgressToUI(response, hariKe);
          }, 500);

          resolve(response);
        } else {
          console.error('❌ Failed to load complete progress:', response);
          reject(new Error(response?.error || 'Unknown error'));
        }
      } catch (err) {
        console.error('❌ Error processing progress:', err);
        reject(err);
      }
      // Cleanup
      document.body.removeChild(script);
      delete window[callbackName];
    };

    // Menangani kegagalan pemuatan atau permintaan.
    script.onerror = () => {
      console.error('❌ Script error loading complete progress');
      document.body.removeChild(script);
      delete window[callbackName];
      reject(new Error('Failed to load progress'));
    };
    document.body.appendChild(script);
  });
}

/*****************************
/* Apply Lengkap Progress UI *
/*****************************/
// Menerapkan lengkap progres ke UI.
function applyCompleteProgressToUI(progress, hariKe) {
  console.log('🎯 Applying COMPLETE progress to UI (unlock only)');
  if (!window.userProgress) {
    window.userProgress = {};
  }

  // Simpan progress ke window.userProgress
  const progressMap = [
    'materi', 'mealplan', 'workout', 'water', 'istirahat', 'tracking', 'tanya',
    'selesaimodul'
  ];

  for (let h = 1; h <= 10; h++) {
    progressMap.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ field => {
      const fieldName = `${field}Hari${h}`;
      if (progress[fieldName] === true || progress[fieldName] === "OK") {
        window.userProgress[fieldName] = true;
      }
    });
  }
  console.log('⏸️ applyCompleteProgressToUI: unlockWhenReady dinonaktifkan sementara');
}

/*****************************************
 * Load Saved Workout Data Dari Progress *
 *****************************************/
// Memuat latihan saved data.
function loadWorkoutSavedData(hariKe) {
  console.log(`💾 Loading saved workout data for day ${hariKe}`);
  if (!window.userProgressData || !window.userProgressData.workoutData) {
    console.warn('⚠️ Tidak ada workoutData tersimpan');
    return;
  }
  const data = window.userProgressData.workoutData;
  if (!data || typeof data !== 'object') {
    console.warn('⚠️ workoutData invalid:', data);
    return;
  }
  // Kardio
  const kardioSelect = document.getElementById(`kardio${hariKe}`);
  if (kardioSelect && data.kardio) {
    kardioSelect.value = data.kardio;
  }
  // Resistance akan tetap dibuat oleh flow normal
  console.log('✅ Workout saved data applied safely');
}

/************************************
 * Extract File Name dari Drive URL *
 ************************************/
// Memperbarui fileId saat memproses extract berkas nama dari drive url.
function extractFileNameFromDriveUrl(driveUrl, hariKe) {
  console.log('🔗 Extracting filename from Drive URL:', driveUrl);
  if (!driveUrl) return '';
  try {
    let fileId = '';
    // Format: /file/d/FILE_ID/view
    if (driveUrl.includes('/file/d/')) {
      const start = driveUrl.indexOf('/d/') + 3;
      const end = driveUrl.indexOf('/', start);
      fileId = driveUrl.substring(start, end);
    }
    // Format: uc?id=FILE_ID
    if (driveUrl.includes('uc?id=')) {
      const params = new URLSearchParams(driveUrl.split('?')[1]);
      fileId = params.get('id');
    }
    if (!fileId) return '';
    // Ambil filename jika pernah disimpan
    const savedName = localStorage.getItem(`drive_filename_${fileId}`);
    if (savedName) return savedName;
    // Fallback: generate ulang
    const userId = localStorage.getItem('userId') || 'user';
    const kardioType = document.getElementById(`olahragaKardio${hariKe}`)?.value || 'Kardio';
    return `${userId}_KA${hariKe}${kardioType}.jpg`;

  } catch (err) {
    console.error('❌ extractFileName error:', err);
    return '';
  }
}

/****************************
 * Save filename saat upload *
 *****************************/
// Menyimpan drive berkas info.
function saveDriveFileInfo(fileId, fileName) {
  if (fileId && fileName) {
    localStorage.setItem(`drive_filename_${fileId}`, fileName);
    console.log(`💾 Saved filename mapping: ${fileId} -> ${fileName}`);
  }
}

/********************************************
 * Tambah Olahraga Resisten dan simpan data *
 ********************************************/
// Menambahkan resistance exercise dari saved.
function addResistanceExerciseFromSaved(hariKe, exerciseName) {
  console.log(`➕ Adding saved resistance exercise: ${exerciseName} for day ${hariKe}`);

  const containerId = `selectedResistanceContainer${hariKe}`;
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`❌ Container not found: ${containerId}`);
    return;
  }
  const exerciseId = exerciseName.toLowerCase().replace(/\s+/g, '-');
  const fullExerciseId = `resistance-${hariKe}-${exerciseId}`;
  // Cek apakah sudah ada
  if (document.getElementById(fullExerciseId)) {
    return;
  }
  const exerciseElement = document.createElement("div");
  exerciseElement.id = fullExerciseId;
  exerciseElement.className = "resistance-exercise-item card mb-3";
  exerciseElement.innerHTML = `  
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h6 class="card-title mb-0 text-primary">${exerciseName} ✓</h6>
        <div class="btn-group" role="group">
          <button type="button" class="btn btn-secondary btn-sm" disabled
                  data-bs-toggle="tooltip" title="Sudah selesai">
            <i class="fas fa-check""></i>
          </button>
        </div>
      </div>
      
      <div class="row g-2">
        <div class="col-12 col-md-4">
          <div class="input-group input-group-sm">	
            <span class="input-group-text"><i class="fas fa-user-cog"></i></span>
            <input type="number" min="0" id="jmlSet-${hariKe}-${exerciseId}" class="form-control" 
                   placeholder="Jumlah set" disabled style="background-color: #f8f9fa;">
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="input-group input-group-sm">
            <span class="input-group-text"><i class="fas fa-user-plus"></i></span>
            <input type="number" min="0" id="jmlRepetisi-${hariKe}-${exerciseId}" class="form-control" 
                   placeholder="Jumlah Repetisi" disabled style="background-color: #f8f9fa;">
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="input-group input-group-sm">
            <span class="input-group-text"><i class="fas fa-user-clock"></i></span>
            <input type="number" min="0" id="jmlDurasi-${hariKe}-${exerciseId}" class="form-control" 
                   placeholder="Durasi (Menit)" disabled style="background-color: #f8f9fa;">
          </div>
        </div>
      </div>
    </div>
  `;

  container.appendChild(exerciseElement);
}

/*****************************************
 * Disable Input dan Tombol Setelah Selesai
 ******************************************/
// Menonaktifkan buttons after completion.
function disableButtonsAfterCompletion(hariKe, submenuType) {
  console.log(`🔒 Disable ${submenuType} UI hari ${hariKe}`);
  // KHUSUS MATERI: JANGAN DISABLE TOMBOL CENTANG
  if (submenuType === 'materi') {
    console.log(`✅ Materi hari ${hariKe} - tombol centang TIDAK di-disable via fungsi ini`);
    return;
  }
  const containerId = `${submenuType}Content${hariKe}`;
  const container = document.getElementById(containerId);
  if (!container) {
    console.warn(`⚠️ Container tidak ditemukan: ${containerId}`);
    return;
  }
  // Disable semua input
  container.querySelectorAll('input, textarea, select').forEach(el => {
    el.disabled = true;
  });
  // Disable tombol kecuali yang diizinkan
  container.querySelectorAll('button').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ btn => {
    const isCloseBtn = btn.classList.contains('btn-close-header') || btn.classList
      .contains('close-pdf');
    const isCekDisini = btn.id && btn.id.includes('btnCekDisini');
    if (!isCloseBtn && !isCekDisini) {
      btn.disabled = true;

      // 🔧 FIX: Untuk tombol Selesai Modul, pertahankan styling agar tetap rata tengah
      if (submenuType === 'selesaimodul') {
        // Ubah class tapi tetap pertahankan styling
        if (btn.classList.contains('btn-success')) {
          btn.classList.remove('btn-success');
          btn.classList.add('btn-secondary');
        }
        // Terapkan styling dengan !important untuk mengalahkan CSS lain
        btn.style.setProperty('margin-left', 'auto', 'important');
        btn.style.setProperty('margin-right', 'auto', 'important');
        btn.style.setProperty('display', 'block', 'important');
        btn.style.setProperty('text-align', 'center', 'important');

        // Pastikan parent container juga rata tengah
        const parentDiv = btn.closest('.border > div, .text-left, .mt-4');
        if (parentDiv) {
          parentDiv.style.setProperty('text-align', 'center', 'important');
          parentDiv.style.setProperty('display', 'flex', 'important');
          parentDiv.style.setProperty('justify-content', 'center', 'important');
        }
      } else {
        if (btn.classList.contains('btn-primary') || btn.classList.contains(
          'btn-success')) {
          btn.classList.remove('btn-primary', 'btn-success');
          btn.classList.add('btn-secondary');
        }
      }
    }
  });
  console.log(`✅ ${submenuType} hari ${hariKe} berhasil di-disable`);
}

/*******************************************
 * Update Submenu Link UI dan Centang Hijau *
 ********************************************/
// Memperbarui submenu tautan UI.
function updateSubmenuLinkUI(type, hariKe) {
  console.log(`🔄 Update submenu UI: ${type} hari ${hariKe}`);
  let link = null;
  const selectorMap = {
    mealplan: `a.menu-item.submenu-trigger[data-target="mealplanContent${hariKe}"]`,
    workout: `a.menu-item.submenu-trigger[data-target="workoutContent${hariKe}"]`,
    water: `a.menu-item.submenu-trigger[data-target="waterContent${hariKe}"]`,
    istirahat: `a.menu-item.submenu-trigger[data-target="istirahatContent${hariKe}"]`,
    tracking: `a.menu-item.submenu-trigger[data-target="trackingContent${hariKe}"]`,
    tanya: `a.menu-item.submenu-trigger[data-target="tanyaContent${hariKe}"]`,
    selesaimodul: `a.menu-item.submenu-trigger[data-target="selesaimodulContent${hariKe}"]`,
  };

  // PERKENALAN tetap khusus
  if (type === 'perkenalan') {
    const container = document.getElementById('perkenalanContent');
    if (!container) return;
    link = [...container.querySelectorAll('a.menu-item')]
      .find(a => a.textContent.includes('Selesai Perkenalan'));
  }

  // MATERI tetap khusus
  else if (type === 'materi') {
    const container = document.getElementById(`pertemuanContent${hariKe}`);
    if (!container) return;
    link = container.querySelector(
      `a.menu-item.video-link[data-section="Pertemuan${hariKe}"]`
    );
  }

  // submenu lain pakai mapping
  else {
    const selector = selectorMap[type];
    if (selector) {
      link = document.querySelector(selector);
    }
  }

  if (!link) {
    console.warn('❌ Submenu tidak ditemukan untuk:', type, hariKe);
    return;
  }

  // cegah dobel centang
  if (link.querySelector('.status-done')) return;
  const icon = document.createElement('i');
  icon.className = 'fas fa-check-circle status-done';
  icon.style.color = '#198754';
  icon.style.marginLeft = '2px';
  icon.style.fontSize = '0.9em';
  link.appendChild(icon);
  link.style.color = '#666';
}

/*************************
 * Show Submenu Read Only *
 **************************/
// Menampilkan submenu read only.
function showSubmenuReadOnly(targetId) {
  console.log(`👁️ Showing submenu ${targetId} in READ-ONLY mode`);
  const hariKe = targetId.replace(/\D/g, '') || 1;
  const submenuType = targetId.replace(/Content\d+/, '');
  console.log(`📅 Detected: day ${hariKe}, type: ${submenuType}`);
  const targetContent = document.getElementById(targetId);
  if (!targetContent) {
    console.error(`❌ Target content not found: ${targetId}`);
    return;
  }

  // Tampilkan submenu
  showSubmenu(targetId);
  // Untuk Workout: Pastikan form dibuat dulu
  if (submenuType === 'workout') {
    console.log(`🔨 Ensuring workout form is created for day ${hariKe}`);
    // Pastikan form dasar sudah ada
    const formContainer = document.getElementById(
      `olahragaKardio-list${hariKe > 1 ? hariKe : ''}`);
    if (!formContainer || formContainer.innerHTML.trim() === '') {
      console.log(`⚙️ Creating basic workout form for day ${hariKe}`);
      // Jika belum ada, buat form dasar
      if (typeof createWorkoutFormHTML === 'function') {
        formContainer.innerHTML = createWorkoutFormHTML(hariKe);
      }
    }

    // Pastikan Resistance Section dibuat
    const resistanceSection = document.getElementById(`resistance-section${hariKe}`);
    if (resistanceSection) {
      console.log(`✅ Resistance section found, setting up...`);
      // Panggil setupResistanceExercises untuk MEMBUAT form
      if (typeof setupResistanceExercises === 'function') {
        setupResistanceExercises(hariKe);
      }
    }

    // Setup event listeners
    if (typeof setupWorkoutForDay === 'function') {
      setupWorkoutForDay(hariKe);
    }

    // Load saved data jika ada
    if (typeof loadSavedWorkoutData === 'function') {
      setTimeout(() => {
        loadSavedWorkoutData(hariKe);
      }, 300);
    }
  }

  // Terapkan mode read-only SETELAH form dibuat
  setTimeout(() => {
    console.log(`🔒 Applying read-only mode to ${targetId}`);
    applyReadOnlyModeToSubmenu(targetContent);
  }, 800); // Delay lebih lama untuk memastikan form sudah dibuat
  console.log(`✅ Read-only mode initiated for ${targetId}`);
}

/***********************************
 * Apply Read Only Mode To Submenu *
 ***********************************/
// Menerapkan read only mode ke submenu.
function applyReadOnlyModeToSubmenu(container) {
  if (!container) return;
  // Disable semua tombol aksi kecuali "Cek Disini" dan "Close"
  container.querySelectorAll('button').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ button => {
    const buttonId = button.id || '';
    const buttonText = button.textContent || '';
    const buttonClass = button.className || '';
    // TOMBOL "CLOSE/X" TETAP ENABLED
    if (buttonClass.includes('btn-close') ||
      buttonClass.includes('close-pdf') ||
      buttonClass.includes('close-video') ||
      button.textContent.includes('×') ||
      button.innerHTML.includes('fa-times')) {
      // Biarkan tombol close tetap enabled
      button.disabled = false;
      button.style.opacity = '1';
      button.style.cursor = 'pointer';
      return;
    }

    // TOMBOL "CEK DISINI" TETAP ENABLED
    if (buttonId.includes('CekDisini') ||
      buttonText.includes('Cek Disini')) {
      button.disabled = false;
      if (button.classList.contains('btn-secondary')) {
        button.classList.remove('btn-secondary');
      }
      if (!button.classList.contains('btn-primary')) {
        button.classList.add('btn-primary');
      }
      button.style.opacity = '1';
      button.style.cursor = 'pointer';
      button.title = 'Lihat PDF';
      return;
    }

    // Semua Tombol lain disable
    button.disabled = true;
    if (button.classList.contains('btn-primary') ||
      button.classList.contains('btn-success') ||
      button.classList.contains('btn-outline-secondary')) {
      button.classList.remove('btn-primary', 'btn-success', 'btn-outline-secondary');
      button.classList.add('btn-secondary');
    }
    button.style.opacity = '0.6';
    button.style.cursor = 'not-allowed';
    button.title = 'Sudah selesai';
  });

  // Disable input fields kecuali untuk melihat PDF/video
  container.querySelectorAll('input, select, textarea').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ input => {
    const inputId = input.id || '';

    if (!inputId.includes('CekDisini') &&
      !inputId.includes('pdfViewer') &&
      !inputId.includes('videoContainer')) {

      input.disabled = true;
      input.readOnly = true;
      input.style.backgroundColor = '#f8f9fa';
      input.style.cursor = 'not-allowed';
    }
  });
  console.log(`✅ Read-only mode applied to ${container.id}`);
}

/****************************
 * Update Setup All Komponen *
 *****************************/
// Memperbarui salam saat memproses setup semua components.
async function setupAllComponents() {
  console.log('🔧 Setting up all components...');
  // DATA LOGIN
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  const userHP = localStorage.getItem('userHP');

  // 1. Accordian Toggle
  setupAccordionToggle();

  // 2. Generate modul terlebih dahulu (wajib sebelum setup lainnya!)
  console.log('🔧 Generating modules from template...');
  generateModulFromTemplate();

  // Cek Login User
  let progress = {};
  if (userId) {
    console.log('👤 User is logged in:', userId);
    // Update Navbar (Icon User dan Logout)
    updateNavbarForLoggedInUser();
    // Sapaan Personal User Berdasarkan Waktu Akses
    const namaTampil = userName && userName.trim() !== '' ? userName : userId;
    const hour = new Date().getHours();

    let salam = 'Selamat Malam';
    if (hour >= 4 && hour < 11) salam = 'Selamat Pagi';
    else if (hour >= 11 && hour < 15) salam = 'Selamat Siang';
    else if (hour >= 15 && hour < 18) salam = 'Selamat Sore';

    const elGreetingName = document.getElementById('greetingName');
    const elGreetingTime = document.getElementById('greetingTime');
    const elGreetingNameInline = document.getElementById('greetingNameInline');

    if (elGreetingName) {
      elGreetingName.innerText = `Kak ${namaTampil}`;
    }
    if (elGreetingTime) {
      elGreetingTime.innerText = salam;
    }
    if (elGreetingNameInline) {
      elGreetingNameInline.innerText = namaTampil;
    }

    // 3. Load Progress Lengkap dari server (await agar selesai dulu!)
    try {
      progress = await loadCompleteProgressFromServer(userId, 1);
      console.log('✅ Complete progress loaded successfully');
    } catch (error) {
      console.error('❌ Error loading complete progress:', error);
      // fallback jika server gagal
      checkProgressFallback(userId);
      // Ambil progress dari localStorage sebagai fallback
      const progressKey = `completeProgress_${userId}`;
      const savedProgress = JSON.parse(localStorage.getItem(progressKey) || '{}');
      if (savedProgress.success) {
        progress = savedProgress;
      }
    }
  } else {
    console.log('⚠️ No user logged in or session expired');
    // User Belum Login, Lock Semua Modul
    applyLockForNewUser();
  }

  // 4. Setup Semua Komponen Lainnya dengan progress yang sudah diload!
  console.log('🔧 Setting up all internal components with progress...');
  setupAccordionToggle();
  setupAllComponentsInternal(progress);

  // 5. Apply unlock dan setup materi dengan progress yang valid!
  if (userId && progress.success) {
    applyUnlockModul(progress);
    setupMateriCompletion(progress);
    applyExistingUserProgress(progress); // TAMBAHKAN INI UNTUK ICON CENTANG!
    for (let i = 1; i <= 10; i++) {
      checkMateriStatus(i, progress);
    }
  }

  console.log('✅ All components setup complete');
  // Setup tombol untuk video Panduan & Perkenalan (pastikan terpasang)
  setTimeout(() => {
    setupNonModulVideoButtons();
  }, 500);
}

/**************************
 * Check Progress Fallback *
 ***************************/
// Memeriksa progres fallback.
function checkProgressFallback(userId) {
  console.log('🔄 Using fallback progress check for user:', userId);
  // Cek dari localStorage
  const progressKey = `completeProgress_${userId}`;
  const savedProgress = JSON.parse(localStorage.getItem(progressKey) || '{}');

  if (savedProgress.success) {
    applyCompleteProgressToUI(savedProgress, 1);
  } else {
    // Coba ambil dari fungsi lama
    fetchProgressFromServer(userId);
  }
}

/*************************************************
 * Ambil progress dari server untuk user tertentu *
 **************************************************/
// Meminta progres dari server.
function fetchProgressFromServer(userId) {
  const callbackName = 'cb_fetch_progress_' + Date.now();
  const script = document.createElement('script');

  script.src =
    `${URL_dbProgram}?action=getLastProgress&userId=${encodeURIComponent(userId)}&callback=${callbackName}`;
  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function(response) {
    console.log('📡 Progress dari server untuk user', userId, ':', response);
    if (response.success) {
      // simpan global
      window.userProgress = response;
      // simpan storage (biarkan)
      localStorage.setItem(`progressData_${userId}`, JSON.stringify(response));
      localStorage.setItem('progressData', JSON.stringify(response));

      // Tntukan user baru / lama
      const isUserBaru = response.perkenalan !== true;
      if (isUserBaru) {
        // Hanya User baru → apply lock
        applyLockSystem(response);
      }
      // Semua User → restore progress
      applyExistingUserProgress(response);
    }
    document.body.removeChild(script);
    delete window[callbackName];
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = () => {
    console.warn('⚠️ Gagal ambil progress dari server untuk user', userId);
    document.body.removeChild(script);
    delete window[callbackName];
  };
  document.body.appendChild(script);
}

/************************************
 * Terapkan progress ke UI - SIMPLE  *
 *************************************/
// Menerapkan progres ke UI.
function applyProgressToUI(progress) {
  console.log('🎯 Menerapkan progress ke UI');

  // 1. Perkenalan
  if (progress.perkenalan) {
    console.log('✅ Perkenalan sudah selesai');
    // Update link "Selesai Perkenalan"
    const perkenalanLinks = document.querySelectorAll('#perkenalanContent .menu-item');
    perkenalanLinks.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ link => {
      if (link.textContent.includes('Selesai Perkenalan')) {
        link.innerHTML = '<i class="fas fa-check""></i>Selesai Perkenalan';
        link.style.color = '#666666';
        // link.style.fontWeight = 'bold';
        link.style.pointerEvents = 'none';
      }
    });
    // Unlock Modul Hari 1
    unlockModul(1);
  }

  // 2. Materi Hari1
  if (progress.materiHari1) {
    console.log('✅ Materi Hari 1 sudah selesai');
    // Update link materi
    const materiLink = document.getElementById('materiLink1');
    if (materiLink) {
      materiLink.innerHTML = materiLink.innerHTML + ' ✓';
      materiLink.style.color = '#666666';
      // materiLink.style.fontWeight = 'bold';
    }

    // Update tombol centang di video
    const completeBtn = document.querySelector('#videoContainerPertemuan1 .complete-btn');
    if (completeBtn) {
      completeBtn.innerHTML = '<i class="fas fa-check""></i>';
      completeBtn.classList.remove('btn-success');
      completeBtn.classList.add('btn-secondary');
      completeBtn.disabled = true;
    }
  }

  // 3. Meal Plan Hari 1
  if (progress.mealplanHari1) {
    console.log('✅ Meal Plan Hari 1 sudah selesai');

    // Update link meal plan
    const mealplanLinks = document.querySelectorAll('[onclick="uploadmealplan(1)"]');
    mealplanLinks.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ link => {
      link.innerHTML =
        `<i class="fas fa-utensils"></i>${hariKe}.2 Meal Plan - Hari ${getDayName(hariKe)} <i class="fas fa-check-circle text-success ms-1" style="font-size:0.9em"></i>`;
      link.style.color = '#666666';
      link.style.marginLeft = '2px';
      // link.style.fontWeight = 'bold';

    });

    // Update tombol selesai meal plan
    const selesaiBtn = document.getElementById('btnSelesaiMealplan1');
    if (selesaiBtn) {
      selesaiBtn.innerHTML =
        selesaiBtn.classList.remove('btn-secondary');
      selesaiBtn.classList.add('btn-secondary');
      selesaiBtn.disabled = true;
    }
  }
  console.log('✅ Progress berhasil diterapkan');
}

/************************************
 * CHECK STATUS MATERI PER HARI (FIX)
 *************************************/
// Memeriksa materi status.
function checkMateriStatus(hariKe, progress) {
  const btn = document.getElementById(`btnMateriDone${hariKe}`);
  if (!btn) return;

  // Jika tidak ada progress, asumsikan materi belum selesai → enable tombol & unlock video
  if (!progress) {
    btn.disabled = false;
    btn.classList.remove('completed');
    btn.style.cursor = 'pointer';
    unlockMateriVideo(hariKe);
    console.log(`🟢 Materi hari ${hariKe} aktif (progress tidak tersedia)`);
    return;
  }

  const status = progress[`materiHari${hariKe}`];
  const isDone = (status === true || status === "OK");

  if (isDone) {
    btn.disabled = true;
    btn.classList.add('completed');
    btn.style.cursor = 'not-allowed';
    lockMateriVideo(hariKe);
    console.log(`🔒 Materi hari ${hariKe} selesai (status: ${status})`);
  } else {
    btn.disabled = false;
    btn.classList.remove('completed');
    btn.style.cursor = 'pointer';
    unlockMateriVideo(hariKe);
    console.log(`🟢 Materi hari ${hariKe} aktif (status: ${status})`);
  }
}

/*********************************
 * UPDATE UI MATERI PER HARI (FIX)
 **********************************/
// Memperbarui materi completion UI.
function updateMateriCompletionUI(hariKe, progress) {
  // Ambil status dari progress yang diberikan
  const status = progress[`materiHari${hariKe}`];
  const isDone = (status === true || status === "OK");

  const btn = document.getElementById(`btnMateriDone${hariKe}`);
  if (!btn) return;

  if (isDone) {
    btn.classList.add('completed');
    btn.disabled = true;
    btn.style.cursor = 'not-allowed';
    lockMateriVideo(hariKe);
  } else {
    btn.classList.remove('completed');
    btn.disabled = false;
    btn.style.cursor = 'pointer';
    unlockMateriVideo(hariKe);
  }
}

/******************************
 * SETUP MATERI COMPLETION (FIX)
 *******************************/
// Memproses setup materi completion dengan memanggil updateMateriCompletionUI().
function setupMateriCompletion(progress) {
  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    updateMateriCompletionUI(hariKe, progress);
  }
}

/********************************************
 * Setup Tombol Cek Disini - untuk semua hari
 ********************************************/
// Memproses setup cek disini buttons dengan memanggil console.log().
function setupCekDisiniButtons() {
  console.log('🔧 Setting up Cek Disini buttons for all days...');

  const mapping = [{
      id: 'btnCekDisiniMealplan',
      jenis: 'mealplan'
    },
    {
      id: 'btnCekDisiniWorkout',
      jenis: 'workout'
    },
    {
      id: 'btnCekDisiniAirMinum',
      jenis: 'water'
    },
    {
      id: 'btnCekDisiniIstirihat',
      jenis: 'istirahat'
    }, // tetap support typo lama
    {
      id: 'btnCekDisiniIstirahat',
      jenis: 'istirahat'
    },
    {
      id: 'btnCekDisiniTracking',
      jenis: 'tracking'
    }
  ];

  mapping.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ item => {
    document.querySelectorAll(`[id^="${item.id}"]`).forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ btn => {
      btn.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function(e) {
        e.preventDefault();
        e.stopPropagation();

        const parent = this.closest('.submenu-content');
        if (!parent) return;

        const match = parent.id.match(/\d+/);
        const hariKe = match ? match[0] : null;

        handleCekDisiniClick(item.jenis, hariKe);
      });
    });
  });

  console.log('✅ Cek Disini buttons setup completed');
}

/**********************************************************
 * Handle klik tombol Cek Disini untuk semua jenis dan hari
 ***********************************************************/
// Menangani cek disini klik.
function handleCekDisiniClick(jenis, hariKe) {
  console.log(`📄 Handling Cek Disini: ${jenis} for day ${hariKe}`);

  if (!jenis || !hariKe) return;

  const jenisFix = jenis.toLowerCase().trim();
  const sectionId = `${jenisFix}Content${hariKe}`;
  const section = document.getElementById(sectionId);

  if (!section) {
    console.error('❌ Section tidak ditemukan:', sectionId);
    return;
  }

  const pdfUrl = `https://amihaji.github.io/beratideal/pdf/${jenisFix}_hariKe${hariKe}.pdf`;

  closeAllPDFs(); // hanya clear isi, tidak hide

  loadPDF(section, pdfUrl, `${jenisFix} Hari ${hariKe}`);
}

// ********************************
// ***** FUNGSI VIDEO PLAYER ******
// ********************************
let currentVideoData = {};

/************************************
 * Fungsi Initialisasi Seluruh video *
 *************************************/
// Menyiapkan semua video players.
function initializeAllVideoPlayers() {
  console.log('Initializing video players...');

  // Setup video placeholder click events
  document.querySelectorAll('.video-placeholder').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ placeholder => {
    const section = placeholder.closest('.video-container').id.replace('videoContainer',
      '');
    placeholder.addEventListener('click', function() {
      playVideo(section);
    });
  });

  // Close video dengan ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && currentVideoData.section) {
      closeVideo(currentVideoData.section);
    }
  });
}

/*********************************
 * Setup Semua Link Video dan PDF *
 **********************************/
// Memperbarui content.style.display saat memproses setup semua links.
function setupAllLinks() {
  // Gunakan event delegation untuk video-link (termasuk yang digenerate dinamis)
  document.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function(e) {
    const link = e.target.closest('.video-link');
    if (!link) return;

    e.preventDefault();
    const section = link.getAttribute('data-section');
    const videoType = link.getAttribute('data-type');
    const videoUrl = link.getAttribute('data-url');
    const title = link.textContent.trim();

    console.log('🎬 Video link clicked:', {
      section,
      videoType,
      videoUrl
    });
    // Sembunyikan semua konten lain
    document.querySelectorAll('.submenu-content').forEach(content => {
      content.style.display = 'none';
    });
    document.querySelectorAll('.video-container').forEach(video => {
      video.style.display = 'none';
    });
    document.querySelectorAll('.pdf-viewer').forEach(pdf => {
      pdf.style.display = 'none';
    });

    // Load video
    loadVideo(section, videoType, videoUrl, title);

    // Tampilkan video player di posisi yang tepat
    // Pastikan section memiliki huruf besar di awal
    const formattedSection = section.charAt(0).toUpperCase() + section.slice(1);
    const videoContainer = document.getElementById(`videoContainer${formattedSection}`);
    if (videoContainer) {
      videoContainer.style.display = 'block';
      // Sisipkan video container setelah link video yang diklik
      link.parentNode.insertBefore(videoContainer, link.nextSibling);
      // Auto play video
      setTimeout(() => {
        playVideo(section);
      }, 500);
    } else {
      console.error(
      `❌ Video container tidak ditemukan: videoContainer${formattedSection}`);
    }
  });
  // Setup PDF links
  setupPDFLinks();
}

/******************************************
 * Fungsi Memuat Video Berdasarkan Section *
 *******************************************/
// Memuat video.
function loadVideo(section, videoType, videoUrl, title = '') {
  console.log('🎬 loadVideo called:', {
    section,
    videoType,
    videoUrl,
    title
  });
  // Untuk Canva, buka di tab baru
  if (videoType === 'canva') {
    window.open(videoUrl, '_blank');
    return;
  }
  // Tampilkan video player di posisi yang tepat
  // Pastikan section memiliki huruf besar di awal (Panduan, Perkenalan, Pertemuan1, dll)
  const formattedSection = section.charAt(0).toUpperCase() + section.slice(1);
  const videoContainer = document.getElementById(`videoContainer${formattedSection}`);

  if (!videoContainer) {
    console.error(`❌ Video container tidak ditemukan: videoContainer${formattedSection}`);
    return;
  }


  const videoPlaceholder = videoContainer.querySelector('.video-placeholder');
  const videoLoading = document.getElementById(`videoLoading${capitalizeFirst(section)}`);
  const videoPlayer = document.getElementById(`videoPlayer${capitalizeFirst(section)}`);

  // Validasi URL YouTube
  if (videoType === 'youtube' && !validateYouTubeUrl(videoUrl)) {
    console.error('❌ Invalid YouTube URL:', videoUrl);
    showMessage('error', 'URL Youtube tidak valid', 3000);
    return;
  }
  // Close video di section lain
  closeAllVideos();

  // Reset previous video 
  if (videoPlayer) videoPlayer.innerHTML = '';
  currentVideoData = {
    section: section,
    type: videoType,
    url: videoUrl,
    title: title
  };

  // Show video container
  videoContainer.style.display = 'block';
  // Update placeholder text
  let placeholderText = 'Klik untuk memuat video';
  if (videoType === 'youtube') {
    const youtubeId = extractYouTubeId(videoUrl);
    placeholderText = youtubeId ? 'Klik untuk memuat video dari YouTube' :
      'URL YouTube tidak valid';
  } else if (videoType === 'local') {
    placeholderText = 'Klik untuk memuat video';
  }

  if (videoPlaceholder) {
    videoPlaceholder.querySelector('.video-placeholder-text').textContent = placeholderText;
    videoPlaceholder.style.display = 'flex';
  }
  if (videoLoading) videoLoading.style.display = 'none';

  // Auto play setelah ditampilkan
  setTimeout(() => {
    playVideo(section);
  }, 500);
}

/**********************************
 * Memutar Video yang sudah dimuat *
 ***********************************/
// Memperbarui videoPlaceholder.style.display saat memproses play video.
function playVideo(section) {
  console.log('playVideo called for section:', section);
  const videoContainer = document.getElementById(`videoContainer${capitalizeFirst(section)}`);
  const videoPlaceholder = videoContainer?.querySelector('.video-placeholder');
  const videoLoading = document.getElementById(`videoLoading${capitalizeFirst(section)}`);
  const videoPlayer = document.getElementById(`videoPlayer${capitalizeFirst(section)}`);

  if (!videoContainer || !videoPlayer) {
    console.error('Video elements not found for section:', section);
    return;
  }

  // Hide placeholder, show loading
  if (videoPlaceholder) videoPlaceholder.style.display = 'none';
  if (videoLoading) videoLoading.style.display = 'flex';

  // Load video based on type
  setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
    if (videoLoading) videoLoading.style.display = 'none';

    if (currentVideoData.type === 'youtube') {
      console.log('Loading YouTube video:', currentVideoData.url);
      loadYouTubeVideo(videoPlayer, currentVideoData.url);
    } else if (currentVideoData.type === 'local') {
      console.log('Loading local video:', currentVideoData.url);
      loadLocalVideo(videoPlayer, currentVideoData.url);
    }

    // ✅ PASTIKAN TOMBOL CENTANG ENABLED UNTUK MATERI YANG BELUM SELESAI
    const hariKe = getHariKeFromSection(section);
    if (hariKe && window.userProgress) {
      checkMateriStatus(hariKe, window.userProgress);
    }
  }, 1000);
}

/***********************
 * Memuat Video Youtube *
 ************************/
// Memuat you tube video.
function loadYouTubeVideo(videoPlayer, url) {
  const videoId = extractYouTubeId(url);
  console.log('YouTube ID extracted:', videoId);

  if (videoId) {
    // Kalau Ingin kuliatas HD 
    // <iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&vq=hd720" 
    videoPlayer.innerHTML = `
        <iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1"     
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
            </iframe>
        `;
    console.log('YouTube iframe created with HD quality');
  } else {
    console.error('Could not extract YouTube ID from URL:', url);
    // Fallback: buka di tab baru
    window.open(url, '_blank');
    if (currentVideoData.section) {
      closeVideo(currentVideoData.section);
    }
  }
}

/*********************
 * Memuat Video Local *
 **********************/
// Memuat local video.
function loadLocalVideo(videoPlayer, url) {
  console.log('Creating local video element for:', url);
  videoPlayer.innerHTML = `
        <video controls autoplay style="width:100%; height:100%">
            <source src="${url}" type="video/mp4">
            Browser Anda tidak mendukung pemutaran video.
        </video>
    `;

  // Handle error loading local video
  const videoElement = videoPlayer.querySelector('video');
  if (videoElement) {
    // Menangani kegagalan pemuatan atau permintaan.
    videoElement.onerror = function() {
      console.error('Error loading local video:', url);
      showMessage('error', 'Video tidak dapat dimuat', 3000);
      if (currentVideoData.section) {
        closeVideo(currentVideoData.section);
      }
    };
  }
}

/******************************
 * Ekstrak ID dari URL YouTube *
 *******************************/
// Menentukan extract you tube id melalui console.log().
function extractYouTubeId(url) {
  console.log('🔍 Extracting YouTube ID from:', url);

  if (!url) {
    console.log('❌ URL is empty');
    return null;
  }

  // Support semua format URL YouTube
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?#]+)/,
    /youtube\.com\/watch\?.*v=([^&?#]+)/,
    /youtu\.be\/([^&?#]+)/,
    /youtube\.com\/v\/([^&?#]+)/,
    /youtube\.com\/watch\?.*vi?=([^&?#]+)/,
    /youtube\.com\/user\/.*\/[^#]+\?.*v=([^&?#]+)/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      const videoId = match[1];
      console.log('✅ YouTube ID found:', videoId);
      return videoId;
    }
  }
  // Fallback: coba ekstrak dengan metode split
  try {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      if (videoId && videoId.length === 11) {
        console.log('✅ YouTube ID found (fallback):', videoId);
        return videoId;
      }
    } else if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      if (videoId && videoId.length === 11) {
        console.log('✅ YouTube ID found (fallback):', videoId);
        return videoId;
      }
    }
  } catch (error) {
    console.error('Error in fallback extraction:', error);
  }
  console.log('❌ No YouTube ID found in URL:', url);
  return null;
}

/**********************************
 * Tutup Video di Section Tertentu *
 ***********************************/
// Menutup video.
function closeVideo(section) {
  console.log('Closing video for section:', section);
  // Pastikan section memiliki huruf besar di awal
  const formattedSection = section.charAt(0).toUpperCase() + section.slice(1);
  const videoContainer = document.getElementById(`videoContainer${formattedSection}`);

  if (!videoContainer) return;
  const videoPlaceholder = videoContainer.querySelector('.video-placeholder');
  const videoPlayer = document.getElementById(`videoPlayer${formattedSection}`);
  const videoLoading = document.getElementById(`videoLoading${formattedSection}`);

  // Stop video playback
  if (videoPlayer) {
    const iframe = videoPlayer.querySelector('iframe');
    const localVideo = videoPlayer.querySelector('video');

    if (iframe) iframe.src = '';
    if (localVideo) {
      localVideo.pause();
      localVideo.currentTime = 0;
    }
    videoPlayer.innerHTML = '';
  }
  videoContainer.style.display = 'none';
  if (videoPlaceholder) videoPlaceholder.style.display = 'flex';
  if (videoLoading) videoLoading.style.display = 'none';
  currentVideoData = {};
}

/************************************************************
 * Tutup Semua Video yang sedang diputar - Tidak Menutup PDF *
 *************************************************************/
// Menutup semua videos.
function closeAllVideos() {
  console.log('Closing all videos and playlists (not PDFs)');

  // Tutup semua video
  const videoContainers = document.querySelectorAll('.video-container');
  videoContainers.forEach(container => {
    const section = container.id.replace('videoContainer', '');
    if (section) {
      closeVideo(section);
    }
  });

  // Tutup semua playlist
  document.querySelectorAll('.playlist-container').forEach(playlist => {
    playlist.style.display = 'none';
  });
  // HANYA tutup submenu yang tidak sedang menampilkan PDF
  document.querySelectorAll('.submenu-content').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ content => {
    // Cek apakah di dalam submenu ini ada PDF yang sedang ditampilkan
    const pdfViewersInside = content.querySelectorAll('.pdf-viewer');
    let hasVisiblePDF = false;
    pdfViewersInside.forEach(pdf => {
      if (pdf.style.display === 'block') {
        hasVisiblePDF = true;
      }
    });
    // Jika tidak ada PDF yang terlihat di submenu ini, sembunyikan
    if (!hasVisiblePDF) {
      content.style.display = 'none';
    }
  });
}

/***********************
 * Validasi URL YouTube *
 ************************/
// Memeriksa kelengkapan you tube url.
function validateYouTubeUrl(url) {
  console.log('🔍 Validating YouTube URL:', url);
  const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
  const isValid = youtubeRegex.test(url);
  console.log('✅ YouTube URL validation:', isValid);
  return isValid;
}

// ****************************
// ***** FUNGSI PLAYLIST ******
/******************************
 
/************************************
* Memuat data playlist dari File JSon
*************************************/
// Memuat playlist data.
async function loadPlaylistData() {
  try {
    console.log('📥 Loading playlist data from JSON...');
    const response = await fetch(PLAYLIST_JSON_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(`✅ Loaded ${data.length} videos from JSON`);
    return data;

  } catch (error) {
    console.error('❌ Error loading playlist data:', error);
    // Fallback ke proven videos
    return getProvenVideos();
  }
}

/*********************************
 * Fallback Video Jika JSon Error *
 **********************************/
// Mengambil proven videos.
function getProvenVideos() {
  return [{
      id: '1',
      videoId: '9DoHhx9jlGM',
      title: 'Alasan Mengapa Herbalife',
      thumbnail: 'https://i.ytimg.com/vi/9DoHhx9jlGM/mqdefault.jpg',
      duration: '15:30',
      position: 1
    },
    {
      id: '2',
      videoId: 'Zg_badTE2Ec',
      title: 'Dari Mana Saja Sumber Protein Bisa Didapatkan?',
      thumbnail: 'https://i.ytimg.com/vi/Zg_badTE2Ec/mqdefault.jpg',
      duration: '12:45',
      position: 2
    }
  ];
}

/*************************
 * Setup Trigger Playlist *
 **************************/
// Memproses setup playlist triggers dengan memanggil document.querySelectorAll().
function setupPlaylistTriggers() {
  document.querySelectorAll('.playlist-trigger').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ trigger => {
    trigger.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function(e) {
      e.preventDefault();
      const target = this.getAttribute('data-target');
      const playlistUrl = this.getAttribute('href');
      showPlaylistInSection(target, playlistUrl, this);
    });
  });
}

/********************************
 * Tampilkan Playlist di Section *
 *********************************/
// Menampilkan playlist in section.
async function showPlaylistInSection(targetId, playlistUrl, triggerElement) {
  const playlistContainer = document.getElementById(targetId);
  if (!playlistContainer) {
    console.error('Playlist container not found:', targetId);
    return;
  }

  // Sembunyikan semua konten lain
  document.querySelectorAll('.submenu-content').forEach(content => {
    content.style.display = 'none';
  });
  document.querySelectorAll('.video-container').forEach(video => {
    video.style.display = 'none';
  });
  document.querySelectorAll('.pdf-viewer').forEach(pdf => {
    pdf.style.display = 'none';
  });
  document.querySelectorAll('.playlist-container').forEach(playlist => {
    playlist.style.display = 'none';
  });

  // Tampilkan loading
  playlistContainer.innerHTML = `
    <div class="playlist-loading">
      <div class="spinner-border spinner-border-sm" role="status"></div>
      <div class="mt-2">Memuat daftar video...</div>
    </div>
  `;
  playlistContainer.style.display = 'block';

  // Tempatkan playlist container setelah trigger element
  if (triggerElement && triggerElement.parentNode) {
    triggerElement.parentNode.insertBefore(playlistContainer, triggerElement.nextSibling);
  }

  try {
    const playlistItems = await loadPlaylistData();
    if (!playlistItems || playlistItems.length === 0) {
      throw new Error('Tidak ada data video');
    }
    renderPlaylist(playlistContainer, playlistItems, 'healthyRecept');
  } catch (error) {
    console.error('Error showing playlist:', error);
    // Fallback ke proven videos
    const provenVideos = getProvenVideos();
    renderPlaylist(playlistContainer, provenVideos, 'healthyRecept');
  }
}

/********************************************
 * Render Playlist items dengan tombol close *
 *********************************************/
// Menampilkan playlist.
function renderPlaylist(container, items, section) {
  container.innerHTML = '';

  // Header dengan tombol close
  const header = document.createElement('div');
  header.className = 'playlist-header position-relative';
  header.style.padding = '12px 15px';
  header.style.borderBottom = '1px solid #dee2e6';
  header.style.background = '#f8f9fa';
  header.style.fontWeight = '600';
  header.innerHTML = `
    <div>
      <i class="fas fa-list-ul me-2"></i>Playlist Healthy Snacking
      <div style="font-size: 12px; color: #666; font-weight: normal; margin-top: 2px;">
        ${items.length} video tersedia
      </div>
    </div>
    <button type="button" class="btn-close-header position-absolute top-50 end-0 translate-middle-y me-2" 
            onclick="hidePlaylist('${container.id}')">
      <i class="fas fa-times"></i>
    </button>
  `;
  container.appendChild(header);

  // Render playlist items
  items.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (item, index) => {
    const playlistItem = document.createElement('div');
    playlistItem.className = 'playlist-item';
    playlistItem.style.cursor = 'pointer';
    playlistItem.innerHTML = `
      <div class="playlist-thumbnail">
        <img src="${item.thumbnail}" alt="${item.title}" 
             loading="lazy"
             onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjY4IiB2aWV3Qm94PSIwIDAgMTIwIDY4IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNjgiIGZpbGw9IiNlZGVkZWQiLz48dGV4dCB4PSI2MCIgeT0iMzQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+VGh1bWJuYWlsPC90ZXh0Pjwvc3ZnPg=='">
        <div class="position-badge">${index + 1}</div>
      </div>
      <div class="playlist-info">
        <div class="playlist-title">${item.title}</div>
        <div class="playlist-meta">
          ${item.duration ? `<span class="playlist-duration"><i class="fas fa-clock me-1"></i>${item.duration}</span>` : ''}
          <span class="playlist-position">Video ${index + 1}</span>
        </div>
      </div>
    `;

    // Menangani klik pada elemen ini.
    playlistItem.onclick = function() {
      playVideoFromPlaylist(section, item.videoId, item.title);
    };

    container.appendChild(playlistItem);
  });

  // Footer
  const footer = document.createElement('div');
  footer.className = 'playlist-footer';
  footer.style.padding = '10px 15px';
  footer.style.borderTop = '1px solid #dee2e6';
  footer.style.fontSize = '12px';
  footer.style.color = '#666';
  footer.style.textAlign = 'center';
  footer.style.background = '#f8f9fa';
  footer.innerHTML = `
    <div><i class="fas fa-database me-1"></i>Data update • ${new Date().toLocaleDateString('id-ID')}</div>
  `;
  container.appendChild(footer);
}

/***********************
 * Fungsi Hide Playlist *
 ************************/
// Menyembunyikan playlist.
function hidePlaylist(playlistId) {
  const playlistContainer = document.getElementById(playlistId);

  if (playlistContainer) {
    playlistContainer.style.display = 'none';
  }

  // Kembalikan ke posisi semula jika perlu
  const healthyReceptContent = document.getElementById('healthyRecept');
  if (healthyReceptContent && playlistId === 'playlistHealthyRecept') {
    const menuContent = healthyReceptContent.querySelector('.menu-content');
    if (menuContent) {
      menuContent.appendChild(playlistContainer);
    }
  }
}

/****************************
 * Putar Video dari Playlist *
 *****************************/
// Memperbarui playlistContainer.style.display saat memproses play video dari playlist.
function playVideoFromPlaylist(section, videoId, title) {
  console.log('🎬 Playing video from playlist:', {
    section,
    videoId,
    title
  });
  const videoContainer = document.getElementById(`videoContainer${capitalizeFirst(section)}`);
  if (!videoContainer) {
    console.error('Video container not found for section:', section);
    return;
  }

  // Sembunyikan playlist
  const playlistContainer = document.getElementById(`playlist${capitalizeFirst(section)}`);
  if (playlistContainer) {
    playlistContainer.style.display = 'none';
  }
  // Show video container
  videoContainer.style.display = 'block';
  // Set current video data
  currentVideoData = {
    section: section,
    type: 'youtube',
    url: `https://www.youtube.com/watch?v=${videoId}`,
    title: title
  };

  // Auto play video setelah delay
  setTimeout(() => {
    playVideo(section);
  }, 500);

  // Scroll ke video player
  setTimeout(() => {
    videoContainer.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }, 600);
}

// *****************************
// ***** FUNGSI PDF VIEWER *****
// *****************************
let currentPDFData = {};

/************************
 * Fungsi Setup PDF Link *
 *************************/
// Memproses setup pdflinks dengan memanggil console.log().
function setupPDFLinks() {
  console.log('🔧 Setup PDF Panduan...');
  const link = document.getElementById('pdfPanduanLink');
  if (!link) {
    console.error('❌ pdfPanduanLink tidak ditemukan');
    return;
  }

  link.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function(e) {
    e.preventDefault();
    const section = document.getElementById('panduanContent');
    const pdfUrl = 'pdf/Panduan_Penggunaan_Aplikasi.pdf';
    if (!section) {
      console.error('❌ panduanContent tidak ditemukan');
      return;
    }
    closeAllPDFs();
    loadPDF(section, pdfUrl, 'Panduan Aplikasi');
  });
  console.log('✅ PDF Panduan link setup completed');
}

/*****************************
 * Memuat dan Menampilkan PDF *
 ******************************/
// Memuat PDF.
function loadPDF(section, pdfUrl, title = '') {
  console.log('📄 loadPDF called:', {
    section,
    pdfUrl
  });

  // Jika section adalah string (ID), cari elemennya
  let sectionEl;
  if (typeof section === 'string') {
    sectionEl = document.getElementById(section);
    if (!sectionEl) {
      sectionEl = document.getElementById(section + 'Content');
    }
  } else {
    sectionEl = section;
  }

  if (!sectionEl) {
    console.error('❌ Section tidak ditemukan:', section);
    return;
  }

  let viewer = sectionEl.querySelector('.pdf-viewer');
  let container = sectionEl.querySelector('.pdf-container');
  // kalau HTML lama ada → pakai
  if (viewer && container) {
    viewer.style.display = 'block';
    container.innerHTML = '';
    // Gunakan PDF.js untuk semua device agar toolbar bisa dikustomisasi
    renderPDFWithPDFJS(container, pdfUrl);
  } else {
    // fallback kalau tidak ada
    container = document.createElement('div');
    container.className = 'pdf-container';
    // Gunakan PDF.js untuk semua device
    renderPDFWithPDFJS(container, pdfUrl);
    sectionEl.appendChild(container);
  }
  console.log('✅ PDF tampil di SUBMENU');
}

/*****************************
 * Render PDF dengan PDF.js   *
 * Dengan Toolbar Kustom      *
 ******************************/
// Menampilkan pdfwith PDFJS.
function renderPDFWithPDFJS(container, pdfUrl) {
  console.log('📄 Rendering PDF with PDF.js:', pdfUrl);

  // Variabel untuk PDF.js
  let pdfDoc = null;
  let pageNum = 1;
  let pageRendering = false;
  let pageNumPending = null;
  let scale = 1.0;
  let rotation = 0;

  // Bersihkan container
  container.innerHTML = '';
  container.style.backgroundColor = '#f5f5f5';
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.height = '500px';
  container.style.overflow = 'hidden';

  // === HEADER TOOLBAR (Zoom + Rotate + Close) ===
  const headerToolbar = document.createElement('div');
  headerToolbar.className = 'pdf-toolbar pdf-header-toolbar';
  headerToolbar.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 4px 4px 0 0;
        flex-wrap: wrap;
    `;

  // Tombol Zoom Out
  const zoomOutBtn = document.createElement('button');
  zoomOutBtn.className = 'pdf-toolbar-btn';
  zoomOutBtn.innerHTML = '<i class="fas fa-search-minus"></i>';
  zoomOutBtn.style.cssText = `
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

  // Tombol Zoom In
  const zoomInBtn = document.createElement('button');
  zoomInBtn.className = 'pdf-toolbar-btn';
  zoomInBtn.innerHTML = '<i class="fas fa-search-plus"></i>';
  zoomInBtn.style.cssText = `
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

  // Zoom info Persentasi
  const zoomInfo = document.createElement('span');
  zoomInfo.style.cssText = 'font-size: 12px; min-width: 50px; text-align: center;';
  zoomInfo.textContent = '100%';

  // Tombol Rotate
  const rotateBtn = document.createElement('button');
  rotateBtn.className = 'pdf-toolbar-btn';
  rotateBtn.innerHTML = '<i class="fas fa-redo"></i>';
  rotateBtn.style.cssText = `
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

  // Tombol Close (X)
  const closeBtn = document.createElement('button');
  closeBtn.className = 'pdf-toolbar-btn pdf-close-btn';
  closeBtn.innerHTML = '✕';
  closeBtn.style.cssText = `
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-left: 5px;
    `;
  closeBtn.title = 'Tutup PDF';
  // Menangani klik pada elemen ini.
  closeBtn.onclick = function(e) {
    e.preventDefault();
    e.stopPropagation();
    const viewer = container.closest('.pdf-viewer');
    if (viewer) {
      viewer.style.display = 'none';
      container.innerHTML = '';
    }
    console.log('✅ PDF ditutup via tombol X');
  };

  // Susunan Header Toolbar
  headerToolbar.appendChild(zoomInBtn);
  headerToolbar.appendChild(zoomOutBtn);
  headerToolbar.appendChild(zoomInfo);
  headerToolbar.appendChild(rotateBtn);
  headerToolbar.appendChild(closeBtn);

  // === FOOTER TOOLBAR (Navigasi Halaman) ===
  const footerToolbar = document.createElement('div');
  footerToolbar.className = 'pdf-toolbar pdf-footer-toolbar';
  footerToolbar.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        padding: 8px 10px;
        border-radius: 0 0 4px 4px;
    `;

  // Tombol Previous
  const prevBtn = document.createElement('button');
  prevBtn.className = 'pdf-toolbar-btn';
  prevBtn.innerHTML = '<i class="fas fa-caret-left"></i>';
  prevBtn.style.cssText = `
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
  prevBtn.disabled = true;

  // Info halaman
  const pageInfo = document.createElement('span');
  pageInfo.style.cssText = 'font-size: 13px; min-width: 100px; text-align: center;';
  pageInfo.textContent = 'Halaman 1 / 1';

  // Tombol Next
  const nextBtn = document.createElement('button');
  nextBtn.className = 'pdf-toolbar-btn';
  nextBtn.innerHTML = '<i class="fas fa-caret-right"></i>';
  nextBtn.style.cssText = `
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
  nextBtn.disabled = true;

  // Susunan Footer Toolbar
  footerToolbar.appendChild(prevBtn);
  footerToolbar.appendChild(pageInfo);
  footerToolbar.appendChild(nextBtn);

  // Container untuk canvas dengan wrapper untuk scroll
  const canvasWrapper = document.createElement('div');
  canvasWrapper.style.cssText = `
        flex: 1;
        overflow: auto;
        background: #f5f5f5;
        padding: 10px;
        min-height: 0;
    `;

  // Container untuk centering canvas
  const canvasContainer = document.createElement('div');
  canvasContainer.style.cssText = `
        display: inline-block;
        min-width: 100%;
        text-align: center;
    `;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        background: white;
        display: inline-block;
        margin: 0 auto;
    `;

  canvasContainer.appendChild(canvas);
  canvasWrapper.appendChild(canvasContainer);

  // Ganti canvasContainer dengan canvasWrapper di dalam container
  container.appendChild(headerToolbar);
  container.appendChild(canvasWrapper);
  container.appendChild(footerToolbar);

  // Loading indicator
  const loadingDiv = document.createElement('div');
  loadingDiv.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #666;
    `;
  loadingDiv.innerHTML =
    '<div class="spinner-border text-secondary" role="status"><span class="visually-hidden">Loading...</span></div>';
  canvasWrapper.style.position = 'relative';
  canvasWrapper.appendChild(loadingDiv);

  // Fungsi render halaman
  // Menampilkan halaman PDF yang dipilih.
  function renderPage(num) {
    console.log('🎨 renderPage called, num:', num, 'scale:', scale, 'rotation:', rotation);
    pageRendering = true;
    pdfDoc.getPage(num).then(/* Mengolah hasil setelah proses asinkron berhasil. */ function(page) {
      console.log('📄 Page loaded, creating viewport with scale:', scale);
      const viewport = page.getViewport({
        scale: scale,
        rotation: rotation
      });
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      const renderContext = {
        canvasContext: canvas.getContext('2d'),
        viewport: viewport
      };

      const renderTask = page.render(renderContext);
      renderTask.promise.then(/* Mengolah hasil setelah proses asinkron berhasil. */ function() {
        console.log('✅ Render selesai');
        pageRendering = false;
        loadingDiv.style.display = 'none';

        if (pageNumPending !== null) {
          renderPage(pageNumPending);
          pageNumPending = null;
        }
      });
    });

    pageInfo.textContent = `Halaman ${num} / ${pdfDoc.numPages}`;
    prevBtn.disabled = (num <= 1);
    nextBtn.disabled = (num >= pdfDoc.numPages);
    zoomInfo.textContent = Math.round(scale * 100) + '%';
  }

  // Fungsi queue render
  // Memperbarui pageNumPending saat memproses queue render halaman.
  function queueRenderPage(num) {
    console.log('📋 queueRenderPage called, pageNum:', num, 'pageRendering:', pageRendering);
    if (pageRendering) {
      pageNumPending = num;
      console.log('⏳ Render pending untuk halaman:', num);
    } else {
      renderPage(num);
    }
  }

  // Event listeners
  prevBtn.addEventListener('click', function() {
    console.log('◀ Previous diklik, pageNum:', pageNum);
    if (pageNum <= 1) return;
    pageNum--;
    queueRenderPage(pageNum);
  });

  nextBtn.addEventListener('click', function() {
    console.log('▶ Next diklik, pageNum:', pageNum);
    if (pageNum >= pdfDoc.numPages) return;
    pageNum++;
    queueRenderPage(pageNum);
  });

  zoomInBtn.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
    console.log('🔍+ Zoom In diklik, scale sebelum:', scale);
    if (!pdfDoc) {
      console.warn('⚠️ PDF belum dimuat, zoom dibatalkan');
      return;
    }
    if (scale >= 3.0) return;
    scale += 0.25;
    console.log('🔍+ Zoom In, scale sesudah:', scale);
    queueRenderPage(pageNum);
  });

  zoomOutBtn.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
    console.log('🔍- Zoom Out diklik, scale sebelum:', scale);
    if (!pdfDoc) {
      console.warn('⚠️ PDF belum dimuat, zoom dibatalkan');
      return;
    }
    if (scale <= 0.5) return;
    scale -= 0.25;
    console.log('🔍- Zoom Out, scale sesudah:', scale);
    queueRenderPage(pageNum);
  });

  rotateBtn.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
    console.log('↻ Rotate diklik, rotation sebelum:', rotation);
    if (!pdfDoc) {
      console.warn('⚠️ PDF belum dimuat, rotate dibatalkan');
      return;
    }
    rotation = (rotation + 90) % 360;
    console.log('↻ Rotate, rotation sesudah:', rotation);
    queueRenderPage(pageNum);
  });

  // Load PDF
  pdfjsLib.getDocument(pdfUrl).promise.then(/* Mengolah hasil setelah proses asinkron berhasil. */ function(pdf) {
    pdfDoc = pdf;
    pageInfo.textContent = `Halaman 1 / ${pdf.numPages}`;
    prevBtn.disabled = true;
    nextBtn.disabled = (pdf.numPages <= 1);

    renderPage(pageNum);
    loadingDiv.remove();
  }).catch(/* Menangani kesalahan dari proses sebelumnya. */ function(error) {
    console.error('❌ Error loading PDF:', error);
    container.innerHTML = `
            <div style="display: flex; justify-content: center; align-items: center; height: 100%; background: #f5f5f5;">
                <p style="color: red;">Gagal memuat PDF. <a href="${pdfUrl}" target="_blank">Buka di tab baru</a></p>
            </div>
        `;
  });
}

/***************************************
 * Setup link PDF - khusus Menu Panduan *
 ****************************************/
// Memperbarui panduanPDFLink.href saat memproses setup panduan pdflinks.
function setupPanduanPDFLinks() {
  const panduanPDFLink = document.getElementById('pdfPanduanLink');
  if (panduanPDFLink) {
    // Hapus href yang menyebabkan navigasi
    panduanPDFLink.href = "#";
    // Tambahkan event listener baru
    panduanPDFLink.addEventListener('click', function(e) {
      e.preventDefault();
      loadPDF('panduan', 'pdf/Panduan_Penggunaan_Aplikasi.pdf',
        'PDF Panduan Penggunaan Aplikasi');
    });

    console.log('✅ PDF Panduan link setup completed');
  }
}

/***************************************
 * Fallback ke Iframe Jika PDF.js Gagal *
 ****************************************/
// Memperbarui pdfContainer.innerHTML saat memproses fallback ke iframe.
function fallbackToIframe(section, pdfUrl) {
  const pdfContainer = document.getElementById(`pdfContainer${capitalizeFirst(section)}`);
  pdfContainer.innerHTML = `
        <iframe src="${pdfUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH" 
          width="100%" height="500" style="border: none;">
        </iframe>
    `;
}

/***********************
 * Buka PDF di Tab Baru *
 ************************/
// Membuka pdfin baru tab.
function openPDFInNewTab(section) {
  if (currentPDFData.url) {
    window.open(currentPDFData.url, '_blank');
  }
}

/*******************************************
 * Tutup PDF Viewer & Tidak menutup submenu *
 ********************************************/
// Menutup PDF.
function closePDF(sectionName) {
  console.log('Closing PDF:', sectionName);
  // Cari section yang sesuai
  let sectionEl = document.getElementById(sectionName);
  if (!sectionEl) {
    sectionEl = document.getElementById(sectionName + 'Content');
  }
  if (sectionEl) {
    const viewer = sectionEl.querySelector('.pdf-viewer');
    const container = sectionEl.querySelector('.pdf-container');
    if (viewer) viewer.style.display = 'none';
    if (container) container.innerHTML = '';
  } else {
    // Fallback: tutup semua PDF viewer
    document.querySelectorAll('.pdf-viewer').forEach(el => {
      el.style.display = 'none';
    });
    document.querySelectorAll('.pdf-container').forEach(el => {
      el.innerHTML = '';
    });
  }
  console.log('✅ PDF berhasil ditutup');
}

/*************************
 * Tutup Semua PDF Viewer *
 **************************/
// Menutup semua pdfs.
function closeAllPDFs() {
  document.querySelectorAll('.pdf-container').forEach(el => {
    el.innerHTML = '';
  });
  document.querySelectorAll('.pdf-viewer').forEach(el => {
    el.style.display = 'none';
  });
  console.log('🔄 Semua PDF dibersihkan');
}

// *********************************
// ***** FUNGSI SUBMNEU DAN UI *****
/***********************************

/***********************************************
* Tampilkan Submenu & Tidak menyembunyikan PDF *
***********************************************/
// Menampilkan submenu.
function showSubmenu(targetId) {
  console.log('🔍 Menampilkan submenu:', targetId);
  // TUTUP SEMUA SUBMENU LAIN
  document.querySelectorAll('.submenu-content').forEach(content => {
    if (content.id !== targetId) {
      content.style.display = 'none';
    }
  });

  const targetContent = document.getElementById(targetId);
  if (!targetContent) {
    console.error('❌ Target content tidak ditemukan:', targetId);
    return;
  }

  // Cari trigger menu
  const triggerElement = document.querySelector(`[data-target="${targetId}"]`);
  if (!triggerElement) {
    console.error('❌ Trigger element tidak ditemukan untuk:', targetId);
    targetContent.style.display = 'block';
    return;
  }

  console.log('✅ Trigger ditemukan:', triggerElement);
  const parentMenuContent = triggerElement.closest('.menu-content');
  if (!parentMenuContent) {
    console.warn('⚠️ Menu content parent tidak ditemukan');
    targetContent.style.display = 'block';
    return;
  }

  console.log('✅ Menu content parent ditemukan');
  // CEK apakah sudah berada di posisi yang benar
  if (triggerElement.nextElementSibling !== targetContent) {
    parentMenuContent.insertBefore(targetContent, triggerElement.nextSibling);
    console.log('📦 Submenu dipindahkan ke posisi yang benar');
  }

  // Tampilkan submenu
  targetContent.style.display = 'block';
  console.log('✅ Submenu ditampilkan');

  // ✅ TAMBAHAN: Refresh status tombol materi jika ini submenu materi
  if (targetId.startsWith('pertemuanContent')) {
    const hariKe = targetId.replace('pertemuanContent', '');
    if (window.userProgress) {
      checkMateriStatus(parseInt(hariKe), window.userProgress);
    } else {
      // fallback: ambil dari localStorage
      const userId = localStorage.getItem('userId');
      if (userId) {
        const progressKey = `completeProgress_${userId}`;
        const saved = JSON.parse(localStorage.getItem(progressKey) || '{}');
        checkMateriStatus(parseInt(hariKe), saved);
      }
    }
  }

  // AUTO ISI PESAN TANYA COACH
  if (targetId.startsWith('tanyaContent')) {
    const hariKe = targetId.replace('tanyaContent', '');
    isiPesanDefaultCoach(hariKe);
  }

  // Scroll halus
  setTimeout(() => {
    targetContent.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    console.log('📜 Scroll ke submenu');
  }, 120);
}

/**************************************************
 * Sembunyikan Submenu dan tidak meyembunyikan PDF *
 ***************************************************/
// Menyembunyikan submenu.
function hideSubmenu(targetId) {
  console.log('🔍 Menyembunyikan submenu:', targetId);
  const targetContent = document.getElementById(targetId);
  if (!targetContent) return;

  // 🔥 Tutup SEMUA PDF di dalam submenu ini dulu
  const pdfContainers = targetContent.querySelectorAll('.pdf-container');
  const pdfViewers = targetContent.querySelectorAll('.pdf-viewer');

  pdfContainers.forEach(el => el.innerHTML = '');
  pdfViewers.forEach(el => el.style.display = 'none');

  console.log('✅ PDF dibersihkan sebelum submenu ditutup');

  // ✅ Sekarang aman untuk hide
  targetContent.style.display = 'none';

  const menuAccordion = document.getElementById('menuAccordion');
  if (menuAccordion && menuAccordion.parentNode) {
    menuAccordion.parentNode.insertBefore(targetContent, menuAccordion.nextSibling);
  }
  console.log('✅ Submenu berhasil ditutup');
}

/*******************************************
 * Cek Status Progress dan Terapkan ke UI   *
 ********************************************/
// Memeriksa dan apply tombol status.
function checkAndApplyButtonStatus(userId, hariKe) {
  console.log(`🔍 Checking button status for user ${userId}, day ${hariKe}`);
  let progress = window.userProgress;

  // fallback ke localStorage jika belum ada di memory
  if (!progress) {
    const progressData = localStorage.getItem(`progressData_${userId}`);
    if (!progressData) return;
    progress = JSON.parse(progressData);
  }

  const statusMap = [{
      key: 'materiHari',
      type: 'materi'
    },
    {
      key: 'mealplanHari',
      type: 'mealplan'
    },
    {
      key: 'workoutHari',
      type: 'workout'
    },
    {
      key: 'waterHari',
      type: 'water'
    },
    {
      key: 'istirahatHari',
      type: 'istirahat'
    },
    {
      key: 'trackingHari',
      type: 'tracking'
    },
    {
      key: 'tanyaHari',
      type: 'tanya'
    },
    {
      key: 'selesaimodulHari',
      type: 'selesaimodul'
    }
  ];

  statusMap.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ item => {
    const status = progress[`${item.key}${hariKe}`];
    if (status === true || status === "OK") {
      console.log(`🔒 Lock ${item.type} hari ${hariKe}`);
      disableButtonsAfterCompletion(hariKe, item.type);
      updateSubmenuLinkUI(item.type, hariKe);
    }
  });
}

/****************************************************
 * Tampilkan submenu hanya untuk melihat (read-only) *
 *****************************************************/
// Menampilkan submenu only.
function showSubmenuOnly(targetId) {
  console.log(`👁️ Showing submenu ${targetId} in read-only mode`);
  const targetContent = document.getElementById(targetId);
  if (!targetContent) return;
  // Tampilkan submenu
  showSubmenu(targetId);
  // Apply read-only styling
  setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
    // Disable semua tombol aksi
    targetContent.querySelectorAll('button').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ button => {
      if (!button.id.includes('CekDisini') && !button.classList.contains('close')) {
        button.disabled = true;
        if (button.classList.contains('btn-primary') || button.classList.contains(
            'btn-success')) {
          button.classList.remove('btn-primary', 'btn-success');
          button.classList.add('btn-secondary');
        }
        button.style.opacity = '0.6';
        button.style.cursor = 'not-allowed';
        button.title = 'Sudah selesai';
      }
    });

    // Disable input fields
    targetContent.querySelectorAll('input, select, textarea').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ input => {
      if (!input.id.includes('CekDisini')) {
        input.disabled = true;
        input.readOnly = true;
        input.style.backgroundColor = '#f8f9fa';
        input.style.cursor = 'not-allowed';
      }
    });

    // Tombol "Cek Disini" tetap enabled
    targetContent.querySelectorAll('[id^="btnCekDisini"]').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ btn => {
      btn.disabled = false;
      btn.classList.remove('btn-secondary');
      btn.classList.add('btn-primary');
      btn.style.opacity = '1';
      btn.style.cursor = 'pointer';
      btn.title = 'Lihat PDF';
    });
  }, 300);
}

/**********************************************
 * Memberikan tombol centang Materi (Hari 1–10)
 ***********************************************/
// Memperbarui videoWrapper.style.position saat memproses setup materi completion.
function setupMateriCompletion() {
  console.log('🔧 Setting up materi completion...');
  document.querySelectorAll('.video-container').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ container => {
    const containerId = container.id;
    if (!containerId.includes('Pertemuan')) return;
    const hariKe = containerId.replace('videoContainerPertemuan', '');
    const videoWrapper = container.querySelector('.video-wrapper');
    if (!videoWrapper) return;
    videoWrapper.style.position = 'relative';
    let completeBtn = container.querySelector('.complete-btn');

    // === BUAT TOMBOL JIKA BELUM ADA ===
    if (!completeBtn) {
      completeBtn = document.createElement('button');
      completeBtn.innerHTML = '<i class="fas fa-check"></i>';
      completeBtn.className = 'btn btn-success btn-sm complete-btn';
      completeBtn.id = `btnMateriDone${hariKe}`;

      // Menangani klik pada elemen ini.
      completeBtn.onclick = () => {
        if (completeBtn.dataset.done === 'true') {
          console.warn('⛔ Materi sudah diselesaikan');
          return;
        }

        simpanMateri(hariKe);

        // 🔒 KUNCI LANGSUNG DI UI
        completeBtn.dataset.done = 'true';
        completeBtn.disabled = true;
        completeBtn.innerHTML = '<i class="fas fa-check"></i>';
        completeBtn.style.backgroundColor = '#6c757d';
        completeBtn.style.cursor = 'not-allowed';
        completeBtn.style.transform = 'scale(1)';

        // 💾 SIMPAN STATUS
        localStorage.setItem(`materi_hari_${hariKe}`, 'completed');

        // ✅ UPDATE SUBMENU
        updateSubmenuLinkUI('materi', hariKe);
      };

      // Buat container untuk tombol-tombol (button bar)
      let buttonBar = container.querySelector('.video-button-bar');
      if (!buttonBar) {
        buttonBar = document.createElement('div');
        buttonBar.className = 'video-button-bar';

        // Pindahkan tombol close ke dalam buttonBar
        const closeBtn = container.querySelector('.close-video');
        if (closeBtn) {
          buttonBar.appendChild(closeBtn);
        }

        // Tambahkan buttonBar ke container video
        container.appendChild(buttonBar);
      }

      // Tambahkan tombol centang ke buttonBar (di depan tombol close)
      buttonBar.insertBefore(completeBtn, buttonBar.firstChild);
      console.log('✅ Tombol centang ditambahkan ke buttonBar:', completeBtn.id);
    }
    // === AUTO-LOCK JIKA SUDAH COMPLETED ===
    const userId = localStorage.getItem('userId');
    const isCompleted = (userId && window.userProgress && window.userProgress[
        `materiHari${hariKe}`] === true) ||
      localStorage.getItem(`materi_hari_${hariKe}`) === 'completed';

    if (isCompleted) {
      completeBtn.dataset.done = 'true';
      completeBtn.disabled = true;
      completeBtn.innerHTML = '<i class="fas fa-check"></i>';
      completeBtn.style.backgroundColor = '#6c757d';
      completeBtn.style.cursor = 'not-allowed';
      completeBtn.style.transform = 'scale(1)';
      console.log(`🔒 Materi hari ${hariKe} sudah selesai, tombol disabled`);
    } else {
      completeBtn.dataset.done = 'false';
      completeBtn.disabled = false;
      completeBtn.innerHTML = '<i class="fas fa-check"></i>';
      completeBtn.style.backgroundColor = '#198754';
      completeBtn.style.cursor = 'pointer';
      console.log(`🟢 Materi hari ${hariKe} belum selesai, tombol enabled`);
    }
  });
}

/***********************************************
 * Setup Tombol untuk Video Panduan & Perkenalan
 ************************************************/
// Memperbarui buttonBar saat memproses setup non modul video buttons.
function setupNonModulVideoButtons() {
  console.log('🔧 Setting up buttons for Panduan & Perkenalan videos...');
  const nonModulContainers = ['videoContainerPanduan', 'videoContainerPerkenalan'];
  nonModulContainers.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ containerId => {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Cek apakah button bar sudah ada
    let buttonBar = container.querySelector('.video-button-bar');
    if (!buttonBar) {
      buttonBar = document.createElement('div');
      buttonBar.className = 'video-button-bar';
      // Pindahkan tombol close ke dalam buttonBar
      const closeBtn = container.querySelector('.close-video');
      if (closeBtn) {
        buttonBar.appendChild(closeBtn);
      }
      // Tambahkan buttonBar ke container video
      container.appendChild(buttonBar);
      console.log(`✅ Button bar ditambahkan ke ${containerId}`);
    }
  });
}

/*********************************************************************
 * Cari link "Selesai Perkenalan" dengan selector yang lebih spesifik *
 *********************************************************************/
// Memproses setup perkenalan completion dengan memanggil document.querySelectorAll().
function setupPerkenalanCompletion() {
  const selesaiPerkenalanLinks = document.querySelectorAll('.menu-item');
  selesaiPerkenalanLinks.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ link => {
    if (link.textContent.includes('Selesai Perkenalan')) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        selesaikanPerkenalan();
      });
    }
  });
}

/*****************************
 * Simpan & Kunci Materi Hari *
 *****************************/
// Menyimpan materi.
function simpanMateri(hariKe) {
  console.log('🎯 Tombol centang diklik untuk hari:', hariKe);
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  if (!userId) return;

  const btn = document.getElementById(`btnMateriDone${hariKe}`);
  if (!btn) return;
  // ⛔ cegah klik ulang
  if (btn.dataset.done === 'true') {
    console.warn('⛔ Materi sudah diselesaikan');
    return;
  }

  kirimKeServer({
    action: 'updateMateri',
    userId,
    userName,
    hariKe
  }, function(result) {
    console.log('📥 Response updateMateri:', result);
    // Handle both "OK" string and JSON {success: true}
    if ((typeof result === 'string' && result.includes('OK')) || (result && result
      .success)) {
      // ✅ simpan status lokal
      localStorage.setItem(`materi_hari_${hariKe}`, 'completed');
      // 🔒 KUNCI VIDEO TOTAL
      lockMateriVideo(hariKe);
      const btn = document.getElementById(`btnMateriDone${hariKe}`);
      // 🔒 KUNCI TOTAL TOMBOL
      disableButtonFully(btn);
      // 🟢 UPDATE SUBMENU (1.1, 2.1, dst)
      updateSubmenuLinkUI('materi', hariKe);
      console.log(`✅ Materi hari ${hariKe} berhasil disimpan & dikunci`);
    }
  });
}

/********************************************
 * Selesaikan perkenalan unlock Hari Pertama *
 ********************************************/
// Memproses selesaikan perkenalan dengan memanggil localStorage.getItem().
function selesaikanPerkenalan() {
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  if (!userId) return;

  console.log('✅ Menyelesaikan perkenalan');

  kirimKeServer({
    action: 'updatePerkenalan',
    userId,
    userName
  }, function(result) {
    console.log('📥 Response updatePerkenalan:', result);
    // Handle both "OK" string and JSON {success: true}
    if ((typeof result === 'string' && result.includes('OK')) || (result && result
      .success)) {
      // 🔓 1️⃣ UNLOCK DULU (INI PALING PENTING)
      unlockModul(1);
      // 🔒 2️⃣ DISABLE tombol "Selesai Perkenalan" saja
      disableSelesaiPerkenalanButton();
      // ✅ 3️⃣ BARU update UI submenu (SETELAH unlock)
      updateSubmenuLinkUI('perkenalan', 0);
    }
  });
}

/************************************************
 * FIX lockMateriVideo (JANGAN KUNCI TOMBOL X)
 * DAN JANGAN UBAH OPACITY AGAR VIDEO TETAP JELAS
 ************************************************/
// Mengunci materi video.
function lockMateriVideo(hariKe) {
  const container = document.getElementById(`videoContainerPertemuan${hariKe}`);
  if (!container) return;
  const completeBtn = container.querySelector('.complete-btn');
  if (completeBtn) {
    completeBtn.disabled = true;
    completeBtn.style.pointerEvents = 'none';
    completeBtn.style.opacity = '0.6';
  }
  // Aktifkan kembali tombol close (seharusnya sudah enabled)
  const closeBtn = container.querySelector('.close-video');
  if (closeBtn) {
    closeBtn.style.pointerEvents = 'auto';
    closeBtn.style.opacity = '1';
    closeBtn.style.cursor = 'pointer';
  }
  console.log(`🔒 Video materi hari ${hariKe} dikunci (hanya tombol centang yang disabled)`);
}

/*************************
 * FIX unlockMateriVideo 
 *************************/
// Memperbarui container.style.opacity saat memproses unlock materi video.
function unlockMateriVideo(hariKe) {
  const container = document.getElementById(`videoContainerPertemuan${hariKe}`);
  if (!container) return;
  container.classList.remove('video-locked');
  container.style.opacity = '1';
  container.style.pointerEvents = 'auto';
  // Aktifkan kembali tombol centang
  const completeBtn = container.querySelector('.complete-btn');
  if (completeBtn) {
    completeBtn.disabled = false;
    completeBtn.style.pointerEvents = 'auto';
    completeBtn.style.opacity = '1';
  }
  console.log(`🔓 Video materi hari ${hariKe} dibuka`);
}

/*************************************
 * Disabled tombol Selesai Perkenalan
 **************************************/
// Menonaktifkan selesai perkenalan tombol.
function disableSelesaiPerkenalanButton() {
  const container = document.getElementById('perkenalanContent');
  if (!container) return;
  // Cari link dengan teks "Selesai Perkenalan"
  const links = container.querySelectorAll('a.menu-item');
  links.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ link => {
    if (link.textContent.trim().includes('Selesai Perkenalan')) {
      link.style.pointerEvents = 'none';
      link.style.opacity = '0.5';
      link.classList.add('disabled');
    }
  });
}

/*************************************
 * Disabled semua tombol aksi selesai
 **************************************/
// Menonaktifkan action buttons.
function disableActionButtons(type, hariKe) {
  console.log(`🔒 Disabling action buttons for ${type} day ${hariKe}`);
  const containerId =
    type === 'perkenalan' ?
    'perkenalanContent' :
    `${type}Content${hariKe}`;

  const container = document.getElementById(containerId);
  if (!container) return;
  // 🔑 TARGET SEMUA TOMBOL AKSI (✓ / Selesai)
  const buttons = container.querySelectorAll('button, a');

  buttons.forEach(btn => {
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.5';
  });
}

/************************
 * Cek Status Perkenalan *
 *************************/
// Memeriksa perkenalan status.
function checkPerkenalanStatus() {
  const userId = localStorage.getItem('userId');
  if (!userId) return;
  const perkenalanSelesai = localStorage.getItem('perkenalanSelesai');
  if (!perkenalanSelesai) {
    // Lock Modul Hari Pertama
    const modulPertamaHeader = document.querySelector('[data-hari="1"]');
    if (modulPertamaHeader) {
      modulPertamaHeader.classList.add('disabled');
      modulPertamaHeader.style.pointerEvents = 'none';
      modulPertamaHeader.style.opacity = '0.6';

      const lockIcon = modulPertamaHeader.querySelector('.status-lock');
      if (lockIcon) {
        lockIcon.className = 'status-lock';
        lockIcon.innerHTML = '<i class="fas fa-lock"></i>';
      }
    }
  }
}

/**********************
 * Non Aktifkan Button *
 ***********************/
// Menonaktifkan check tombol.
function disableCheckButton(sectionId) {
  const btn = document.querySelector(
    `#${sectionId} .btn-check, #${sectionId} .btn-selesai, #${sectionId} a[onclick*="simpan"]`
  );
  if (btn) {
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.5';
  }
}

/******************************************
 * SELESAI MATERI (FIX)  unlock next modul 
 *******************************************/
// Memproses selesai materi dengan memanggil console.log().
function selesaiMateri(hariKe) {
  console.log(`✅ Menyelesaikan Materi hari ${hariKe}`);
  showMessage('success', `Materi hari ${hariKe} selesai!`, 3000, `pertemuanContent${hariKe}`);
  saveMateriStatus(hariKe, true);
  // unlock next modul jika perlu
  if (hariKe < 10) {
    unlockModul(hariKe + 1);
  }
}

/***************************************
 * Simpan status materi di localStorage *
 ****************************************/
// Menyimpan materi status.
function saveMateriStatus(hariKe, status) {
  localStorage.setItem(`materi_hari_${hariKe}`, status);
  localStorage.setItem(`materi_completed_${hariKe}`, new Date().toISOString());

  // Apply button disable
  disableButtonsAfterCompletion(hariKe, 'materi');
}

/*********************************************
 * Check dan apply unlock untuk user existing *
 **********************************************/
// Memeriksa dan unlock modul untuk pengguna.
async function checkAndUnlockModulesForUser(userId) {
  console.log('🔓 Checking and unlocking modules for user:', userId);
  try {
    // Ambil progress dari server
    const progress = await fetchUserProgressFromServer(userId);

    if (progress && progress.success) {
      console.log('📊 Progress from server:', progress);

      // 1. Jika perkenalan sudah selesai, unlock modul hari 1
      if (progress.perkenalan) {
        console.log('✅ Perkenalan sudah selesai - unlocking modul hari 1');
        unlockModul(1);
        // Update UI perkenalan
        updatePerkenalanUI();
      }

      // 2. Check progress untuk setiap submenu
      const progressChecks = [{
          type: 'materi',
          field: 'materiHari1'
        },
        {
          type: 'mealplan',
          field: 'mealplanHari1'
        },
        {
          type: 'workout',
          field: 'workoutHari1'
        },
        {
          type: 'water',
          field: 'waterHari1'
        },
        {
          type: 'istirahat',
          field: 'istirahatHari1'
        },
        {
          type: 'tracking',
          field: 'trackingHari1'
        },
        {
          type: 'tanya',
          field: 'tanyaHari1'
        },
        {
          type: 'selesaimodul',
          field: 'selesaimodulHari1'
        }
      ];

      progressChecks.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ item => {
        if (progress[item.field]) {
          console.log(`✅ ${item.type} sudah selesai - updating UI`);
          updateSubmenuLinkUI(item.type, 1); // ✅ FIX urutan
          disableButtonsAfterCompletion(1, item.type);
        }
      });

      // 3. Auto-expand Modul Hari 1 jika sudah ada progress
      if (progress.perkenalan || progress.materiHari1 || progress.mealplanHari1 || progress
        .workoutHari1 || progress.trackingHari1 || progress.tanyaHari1 || progress
        .selesaimodulHari1) {
        setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
          const header = document.querySelector('[data-hari="1"]');
          if (header && header.classList.contains('collapsed')) {
            console.log('📖 Auto-expanding Modul Hari 1');
            header.click();
          }
        }, 1000);
      }
    } else {
      console.log('⚠️ No progress found or user is new');
      // Untuk user baru, lock modul hari 1
      lockModul(1);
    }
  } catch (error) {
    console.error('❌ Error checking user progress:', error);
    // Fallback: cek dari localStorage
    checkProgressFromLocalStorage(userId);
  }
}

/*************************
 * SELESAI MODUL HARI KE
 **************************/
// Memperbarui btnSelesai.disabled saat memproses selesai modul.
function selesaiModul(hariKe) {
  const userId = localStorage.getItem('userId');
  if (!userId) {
    showMessage('success', 'Silahkan login terlebih dahulu', 3000,
      `selesaimodulContent${hariKe}`);
    return;
  }
  console.log("🚀 Menyelesaikan Modul Hari", hariKe);

  kirimKeServer({
    action: "completeModul",
    userId: userId,
    hariKe: hariKe
  }, function(data) {
    console.log("📡 Response completeModul:", data);

    if (data.success) {
      // Update UI
      updateSubmenuLinkUI('selesaimodul', hariKe);
      disableButtonsAfterCompletion(hariKe, 'selesaimodul');

      // Disable tombol Selesai Modul
      const btnSelesai = document.getElementById(`btnSelesaiModul${hariKe}`);
      if (btnSelesai) {
        btnSelesai.disabled = true;
        btnSelesai.style.cursor = 'not-allowed';
        // 🔧 FIX: Terapkan styling dengan !important
        btnSelesai.style.setProperty('margin-left', 'auto', 'important');
        btnSelesai.style.setProperty('margin-right', 'auto', 'important');
        btnSelesai.style.setProperty('display', 'block', 'important');
        btnSelesai.style.setProperty('text-align', 'center', 'important');

        // Pastikan container juga rata tengah
        const container = btnSelesai.closest('.border > div, .text-left');
        if (container) {
          container.style.setProperty('text-align', 'center', 'important');
          container.style.setProperty('display', 'flex', 'important');
          container.style.setProperty('justify-content', 'center', 'important');
        }
      }
      // Unlock modul berikutnya
      if (hariKe < 10) {
        unlockModul(hariKe + 1);
      }
      showMessage('success', `Modul hari ${hariKe} berhasil diselesaikan`, 3000,
        `selesaimodulContent${hariKe}`);
    } else {
      showMessage('error', 'Gagal menyelesaikan modul', 3000,
        `selesaimodulContent${hariKe}`);
    }
  });
}


/********************************************
 * Fetch progress dari server dengan Promise *
 *********************************************/
// Meminta pengguna progres dari server.
function fetchUserProgressFromServer(userId) {
  return new Promise((resolve, reject) => {
    const callbackName = 'cb_user_progress_' + Date.now();
    const script = document.createElement('script');

    script.src =
      `${URL_dbProgram}?action=getLastProgress&userId=${encodeURIComponent(userId)}&callback=${callbackName}`;

    // Menangani respons JSONP dari layanan yang dipanggil.
    window[callbackName] = function(response) {
      console.log('📡 Server progress response:', response);
      resolve(response);
      document.body.removeChild(script);
      delete window[callbackName];
    };

    // Menangani kegagalan pemuatan atau permintaan.
    script.onerror = () => {
      console.warn('⚠️ Failed to fetch progress from server');
      reject(new Error('Failed to fetch progress'));
      document.body.removeChild(script);
      delete window[callbackName];
    };

    document.body.appendChild(script);
  });
}

/****************************************************
 * Check progress dari localStorage sebagai fallback *
 *****************************************************/
// Memeriksa progres dari local storage.
function checkProgressFromLocalStorage(userId) {
  console.log('📂 Checking progress from localStorage for user:', userId);

  // Cek progress data user-specific
  const userProgressKey = `progressData_${userId}`;
  const userProgress = JSON.parse(localStorage.getItem(userProgressKey) || '{}');

  if (userProgress.success) {
    console.log('📊 Found user progress in localStorage:', userProgress);

    // Jika perkenalan sudah selesai, unlock modul hari 1
    if (userProgress.perkenalan) {
      unlockModul(1);
      updatePerkenalanUI();
    }

    // Check submenu progress
    if (userProgress.materiHari1 ||
      userProgress.mealplanHari1 ||
      userProgress.workoutHari1 ||
      userProgress.waterHari1 ||
      userProgress.istirahatHari1 ||
      userProgress.trackingHari1 ||
      userProgress.tanyaHari1 ||
      userProgress.selesaimodulHari1) {
      unlockModul(1);
    }

  } else {
    // Cek general progress data
    const generalProgress = JSON.parse(localStorage.getItem('progressData') || '{}');
    if (generalProgress.success && generalProgress.perkenalan) {
      unlockModul(1);
      updatePerkenalanUI();
    }
  }
}

/************************
/***** FUNGSI BANTU *****
/************************/

/********************************
 * Convert file to base64 string *
 *********************************/
// Menentukan berkas ke base melalui reader.readAsDataURL().
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    // Menangani selesainya pemuatan.
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      resolve(base64);
    };
    // Menangani kegagalan pemuatan atau permintaan.
    reader.onerror = error => reject(error);
  });
}

/**************************
 * Mengambil Nilai hari ke *
 ***************************/
// Mengambil hari ke dari section.
function getHariKeFromSection(section) {
  const map = {
    'Pertemuan1': 1,
    'Pertemuan2': 2,
    'Pertemuan3': 3,
    'Pertemuan4': 4,
    'Pertemuan5': 5,
    'Pertemuan6': 6,
    'Pertemuan7': 7,
    'Pertemuan8': 8,
    'Pertemuan9': 9,
    'Pertemuan10': 10
  };
  return map[section] || 1;
}

/**********************************
 * Konvers Huruf Besar Awal String *
 ***********************************/
// Mengubah huruf pertama menjadi huruf besar.
function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**********************************
 * Mengupdate Status Materi Unlock *
 ***********************************/
// Memperbarui materi status UI.
function updateMateriStatusUI(hariKe) {
  const header = document.querySelector(`[data-hari="${hariKe}"]`);
  if (header) {
    const lockIcon = header.querySelector('.status-lock');
    if (lockIcon) {
      lockIcon.className = 'status-unlock';
      lockIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
    }
  }
}

/************************
 * Simpan Data Tracking *
 * *********************/
// Menyimpan data pemantauan.
function simpanDataTracking(hariKe) {
  const userId = localStorage.getItem('userId');
  const jenisKelamin = document.getElementById("jenisKelamin")?.value || "";
  const usia = document.getElementById("usia")?.value || "";
  const tinggiBadan = document.getElementById("tinggiBadan")?.value || "";
  const beratBadan = document.getElementById("beratBadan")?.value || "";
  const lingkarPerut = document.getElementById("lingkarPerut")?.value || "";
  const aktivitasFisik = document.getElementById("aktivitasOlahraga")?.value || "";
  console.log("📤 Data Tracking:", {
    jenisKelamin,
    usia,
    tinggiBadan,
    beratBadan,
    lingkarPerut,
    aktivitasFisik
  });
  // Validasi lengkap
  if (!jenisKelamin || !usia || !tinggiBadan || !beratBadan || !lingkarPerut || !
    aktivitasFisik) {
    showMessage('warning', 'Semua field harus diisi', 3000, `trackingContent${hariKe}`);
    return;
  }

  kirimKeServer({
    action: 'updateDataTracking',
    userId,
    hariKe,
    jenisKelamin,
    usia,
    tinggiBadan,
    beratBadan,
    lingkarPerut,
    aktivitasFisik
  }, function(result) {
    console.log("📥 Response Data Tracking:", result);
    // Handle both "OK" string and JSON {success: true}
    if ((typeof result === 'string' && result === "OK") || (result && result.success)) {
      showMessage('warning', 'Data Tracking berhasil disimpan', 3000,
        `trackingContent${hariKe}`);
      // Enable tombol selesai
      const btnSelesai = document.getElementById(`btnSelesaiDataTracking${hariKe}`);
      if (btnSelesai) btnSelesai.disabled = false;
    } else {
      showMessage('error', 'Gagal menyimpan data', 3000, `trackingContent${hariKe}`);
    }
  });
}

/**********************************************
 * Selesaikan Data Tracking dan disable tombol *
 ***********************************************/
// Memproses selesai data pemantauan dengan memanggil console.log().
function selesaiDataTracking(hariKe) {
  console.log("Selesai Tracking Clicked");
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  if (!userId) {
    showMessage('error', 'User tidak ditemukan', 3000, `trackingContent${hariKe}`);
    return;
  }

  kirimKeServer({
    action: 'completeDataTracking',
    userId,
    userName,
    hariKe
  }, function(result) {
    console.log("📥 Response Complete Tracking:", result);
    if (result.success) {
      // 🔒 Lock UI dengan nama yang BENAR
      disableButtonsAfterCompletion(hariKe, 'tracking');
      // ✅ Centang hijau dengan nama yang BENAR
      updateSubmenuLinkUI('tracking', hariKe);
    } else {
      showMessage('error', 'Gagal menyimpan Data Tracking', 3000,
        `trackingContent${hariKe}`);
    }
  });
}

/***********************************************
 * Upload meal plan untuk hari tertentu di form * 
 ************************************************/
// Mengunggah mealplan.
function uploadMealplan(hariKe) {
  console.log('🍽️ Upload meal plan hari:', hariKe);
  // Tampilkan form upload langsung
  showMealplanUploadForm(hariKe);
  // restore saat submenu dibuka
  restoreMealplanState(hariKe);
}

/************************
 * Tampilkan upload file *
 *************************/
// Menampilkan mealplan upload formulir.
function showMealplanUploadForm(hariKe) {
  // Sembunyikan semua submenu lainnya
  document.querySelectorAll('.submenu-content').forEach(content => {
    content.style.display = 'none';
  });

  // Tampilkan meal plan content
  const mealplanContent = document.getElementById(`mealplanContent${hariKe}`);
  if (mealplanContent) {
    mealplanContent.style.display = 'block';
    // Scroll ke form
    setTimeout(() => {
      mealplanContent.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  } else {
    showMessage('error', 'Form meal plan tidak ditemukan', 3000, `mealplanContent${hariKe}`);
  }
}

// Menangani makan upload respons.
function handleMealUploadResponse(result) {
  console.log('📥 Upload callback result:', result);

  if (!result || !result.success) return;

  const {
    hariKe,
    mealType,
    fileName
  } = window.__lastMealUpload || {};
  if (!hariKe || !mealType) return;

  updateMealInputField(mealType, fileName, hariKe);
}

/************************
 * Upload per item meal *
 ************************/
// Mengunggah makan barang.
async function uploadMealItem(hariKe, mealType) {
  console.log(`📸 Upload ${mealType} hari ${hariKe}`);
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';

  // Memproses perubahan pilihan atau nilai.
  fileInput.onchange = async () => {
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    // Menangani selesainya pemuatan.
    reader.onload = async () => {
      try {
        const base64Data = reader.result.split(',')[1];
        const res = await uploadToServer(
          hariKe,
          mealType,
          base64Data,
          file.name
        );

        console.log('📥 Upload result:', res);
        if (res && res.success) {
          // ✅ SET NAMA FILE KE INPUT
          updateMealInputField(mealType, file.name, hariKe);

          // simpan nama file agar persist
          localStorage.setItem(`mealFile_${hariKe}_${mealType}`, file.name);

          // ✅ SIMPAN STATUS LOKAL (UNTUK VALIDASI)
          const key = `meal_${hariKe}_${mealType}`;
          localStorage.setItem(key, 'done');
          console.log(`✅ ${mealType} hari ${hariKe} selesai`);
        } else {
          showMessage('error', 'Gagal Upload', 3000, `mealplanContent${hariKe}`);
        }
      } catch (err) {
        console.error('❌ Upload error:', err);
        showMessage('error', 'Terjadi kesalahan saat upload', 3000,
          `mealplanContent${hariKe}`);
      }
    };
    reader.readAsDataURL(file);
  };
  fileInput.click();
}

/************************
 * Upload file ke server *
 *************************/
// Mengunggah ke server.
function uploadToServer(hariKe, mealType, fileData, fileName) {
  return new Promise(async (resolve, reject) => {
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');
    if (!userId) {
      console.error('❌ User belum login');
      resolve({
        success: false,
        message: 'Silakan login terlebih dahulu'
      });
      return;
    }

    window.__lastMealUpload = {
      hariKe,
      mealType,
      fileName
    };

    try {
      const response = await fetch(URL_dbProgram, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          action: 'uploadMealPlan',
          userId,
          userName,
          hariKe,
          mealType,
          file: fileData,
          fileName
        })
      });

      // Baca response sebagai TEXT terlebih dahulu (agar bisa diparsing dua kali)
      const responseText = await response.text();
      console.log('📥 Upload response text:', responseText);

      let result;
      try {
        // Coba parse text sebagai JSON
        result = JSON.parse(responseText);
      } catch (e) {
        // Jika bukan JSON, buat object manual
        result = {
          success: responseText === 'OK',
          message: responseText
        };
      }

      console.log('📥 Upload result:', result);
      resolve(result);
    } catch (err) {
      console.error('❌ Upload error:', err);
      resolve({
        success: false,
        message: 'Terjadi kesalahan saat upload'
      });
    }
  });
}

/*********************************
 * Update input + centang hijau  *
 *********************************/
// Memperbarui makan masukan field.
function updateMealInputField(mealType, fileName, hariKe) {
  const input = document.getElementById(`${mealType}${hariKe}`);
  if (!input) return;

  input.value = fileName;

  // 🟢 centang di DALAM input
  input.style.backgroundImage =
    "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"green\"><path d=\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM6.97 11.03a.75.75 0 0 0 1.08 0l3.992-3.992a.75.75 0 1 0-1.06-1.06L7.5 9.44 6.03 7.97a.75.75 0 1 0-1.06 1.06l2 2z\"/></svg>')";
  input.style.backgroundRepeat = 'no-repeat';
  input.style.backgroundPosition = 'right 10px center';
  input.style.backgroundSize = '16px';
}

/****************************************
 * Get nama meal type yang user-friendly *
 *****************************************/
// Mengambil makan type nama.
function getMealTypeName(mealType) {
  const mealNames = {
    'sarapan': 'Sarapan',
    'cemilanPagi': 'Cemilan Pagi',
    'makanSiang': 'Makan Siang',
    'cemilanSore': 'Cemilan Sore',
    'makanMalam': 'Makan Malam'
  };
  return mealNames[mealType] || mealType;
}

/************************
 * Selesaikan Meal Plan  *
 *************************/
// Memproses selesai mealplan dengan memanggil console.log().
function selesaiMealplan(hariKe) {
  console.log(`🍽️ Menyelesaikan Meal Plan hari ${hariKe}`);

  // 1️⃣ VALIDASI SEMUA ITEM SUDAH UPLOAD
  if (!checkAllMealsUploaded(hariKe)) {
    showMessage('warning', 'Masih ada meal plan yang belum diupload', 3000,
      `mealplanContent${hariKe}`);
    return;
  }

  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  if (!userId) return;

  // 2️⃣ SIMPAN STATUS OK KE SHEET (KOLOM Q)
  kirimKeServer({
    action: 'updateMealPlan',
    userId,
    userName,
    hariKe
  }, function(result) {
    console.log('📥 Update Meal Plan:', result);
    // Handle both "OK" string and JSON {success: true}
    if ((typeof result === 'string' && result.includes('OK')) || (result && result
      .success)) {
      // 3️⃣ SIMPAN STATUS LOKAL
      localStorage.setItem(`mealplanHari${hariKe}`, 'OK');
      showMessage('success', 'Meal Plan Tersimpan dan Selesai', 3000,
        `mealplanContent${hariKe}`);
      // 4️⃣ KUNCI UI lockmealplanUI
      lockmealplanUI(hariKe);
      // 5️⃣ CENTANG SUBMENU
      updateSubmenuLinkUI('mealplan', hariKe);
      // ❌ PENTING: TIDAK ADA KODE YANG MENYENTUH CONTAINER
      console.log(`✅ Meal Plan hari ${hariKe} selesai (X & PDF aman)`);
    }
  });
}

/************************************
 * Restore Meal Plan setelah reload *
 ************************************/
// Memproses restore mealplan kondisi dengan memanggil localStorage.getItem().
function restoreMealplanState(hariKe) {
  const mealTypes = [
    'sarapan',
    'cemilanPagi',
    'makanSiang',
    'cemilanSore',
    'makanMalam'
  ];

  mealTypes.forEach(meal => {
    const fileName = localStorage.getItem(`mealFile_${hariKe}_${meal}`);
    if (fileName) {
      updateMealInputField(meal, fileName, hariKe);
    }
  });

  // Jika sudah selesai
  if (localStorage.getItem(`mealplanDone_${hariKe}`) === 'true') {
    lockMealplanUI(hariKe);
    updateSubmenuLinkUI(hariKe, 'mealplan');
  }
}

/***********************************************************
 * Cek apakah semua meal sudah diupload untuk hari tertentu *
 ************************************************************/
// Memeriksa semua meals uploaded.
function checkAllMealsUploaded(hariKe) {
  const meals = [
    'sarapan',
    'cemilanPagi',
    'makanSiang',
    'cemilanSore',
    'makanMalam'
  ];
  return meals.every(meal =>
    localStorage.getItem(`meal_${hariKe}_${meal}`) === 'done'
  );
}

/**************************
 * Simpan status meal plan *
 ***************************/
// Menyimpan mealplan status.
function saveMealplanStatus(hariKe, status) {
  localStorage.setItem(`mealplan_hari_${hariKe}`, status);
  localStorage.setItem(`mealplan_completed_${hariKe}`, new Date().toISOString());

  // Apply button disable
  disableButtonsAfterCompletion(hariKe, 'mealplan');
}

/************************************************************
 * Update UI setelah meal plan selesai dengan disable tombol *
 *************************************************************/
// Memperbarui mealplan completion UI.
function updateMealplanCompletionUI(hariKe) {
  // 🔒 Disable tombol selesai
  const selesaiBtn = document.getElementById(`btnSelesaiMealplan${hariKe}`);
  if (selesaiBtn) {
    selesaiBtn.disabled = true;
    selesaiBtn.onclick = null;
    selesaiBtn.style.opacity = '0.5';
  }

  // 🔒 Disable SEMUA tombol upload
  const container = document.getElementById(`mealplanContent${hariKe}`);
  if (container) {
    container.querySelectorAll('button').forEach(btn => {
      btn.disabled = true;
      btn.onclick = null;
      btn.style.pointerEvents = 'none';
      btn.style.opacity = '0.5';
    });
  }

  // ✅ Tandai submenu Meal Plan
  updateSubmenuLinkUI(hariKe, 'mealplan');
}

/*********************************
 * Cek status meal plan saat load *
 **********************************/
// Memeriksa mealplan status.
function checkMealplanStatus(hariKe) {
  const status = localStorage.getItem(`mealplan_hari_${hariKe}`);
  if (status === 'completed') {
    updateMealplanCompletionUI(hariKe);
  }
}

/*******************************************
 * Generate form meal plan untuk semua hari *
 ********************************************/
// Membuat mealplan forms.
function generateMealplanForms() {
  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    const containerId = `jadwalmealplan-list${hariKe > 1 ? hariKe : ''}`;
    const container = document.getElementById(containerId);

    if (container) {
      container.innerHTML = createMealplanFormHTML(hariKe);
    }
  }
}

/**********************************************
 * Load progress meal plan yang sudah diupload *
 ***********************************************/
// Memuat mealplan progres.
function loadMealplanProgress(hariKe) {
  const mealTypes = ['sarapan', 'cemilanPagi', 'makanSiang', 'cemilanSore', 'makanMalam'];

  mealTypes.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ mealType => {
    const status = localStorage.getItem(`meal_${hariKe}_${mealType}`);
    if (status === 'uploaded') {
      const fileName = localStorage.getItem(`meal_${hariKe}_${mealType}_file`) ||
        'File terupload';
      updateMealInputField(mealType, fileName, hariKe);
    }
  });
}

/***********************************
 * Create HTML untuk form meal plan *
 ************************************/
// Membuat mealplan formulir HTML.
function createMealplanFormHTML(hariKe) {
  return `
        <div><label class="form-label">Sarapan (07:00 - 09:00)</label></div>
        <div class="input-group mt-0 mb-2">
            <input class="form-control" type="text" id="sarapan${hariKe}" placeholder="Upload Sarapan" readonly>
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="uploadMealItem(${hariKe}, 'sarapan')">
                <i class="fa fa-cloud-upload"></i>
            </button>
        </div>

        <div><label class="form-label">Cemilan Pagi (10:00 - 10:30)</label></div>
        <div class="input-group mt-0 mb-2">
            <input class="form-control" type="text" id="cemilanPagi${hariKe}" placeholder="Upload Cemilan Pagi" readonly>
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="uploadMealItem(${hariKe}, 'cemilanPagi')">
                <i class="fa fa-cloud-upload"></i>
            </button>
        </div>

        <div><label class="form-label">Makan Siang (12:00 - 14:00)</label></div>
        <div class="input-group mt-0 mb-2">
            <input class="form-control" type="text" id="makanSiang${hariKe}" placeholder="Upload Makan Siang" readonly>
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="uploadMealItem(${hariKe}, 'makanSiang')">
                <i class="fa fa-cloud-upload"></i>
            </button>
        </div>

        <div><label class="form-label">Cemilan Sore (16:00 - 16:30)</label></div>
        <div class="input-group mt-0 mb-2">
            <input class="form-control" type="text" id="cemilanSore${hariKe}" placeholder="Upload Cemilan Sore" readonly>
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="uploadMealItem(${hariKe}, 'cemilanSore')">
                <i class="fa fa-cloud-upload"></i>
            </button>
        </div>

        <div><label class="form-label">Makan Malam (18:00 - 20:00)</label></div>
        <div class="input-group mt-0 mb-2">
            <input class="form-control" type="text" id="makanMalam${hariKe}" placeholder="Upload Makan Malam" readonly>
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="uploadMealItem(${hariKe}, 'makanMalam')">
                <i class="fa fa-cloud-upload"></i>
            </button>
        </div>

        <!-- ✅ TAMBAHKAN TOMBOL SELESAI -->
        <div class="text-left mt-4">
            <button type="button" class="btn btn-secondary btn-sm" onclick="selesaiMealplan(${hariKe})" id="btnSelesaiMealplan${hariKe}">
                <i class="fas fa-check"></i> Selesai Meal Plan
            </button>
        </div>
    `;
}

// *********************************************
// ***** FUNGSI WORKOUT COMPLETE FLEKSIBEL *****
// *********************************************

/*************************************
 * SELESAIKAN WORKOUT (FINAL VERSION)
 *************************************/
// Memperbarui window.userProgress saat memproses selesai latihan.
function selesaiWorkout(hariKe) {
  console.log(`🏁 Menyelesaikan workout hari ${hariKe}`);

  // 🔒 USER LAMA → LANGSUNG KELUAR (READ ONLY)
  if (
    window.userProgress &&
    window.userProgress[`workoutHari${hariKe}`] === true
  ) {
    console.log('ℹ️ Workout sudah selesai sebelumnya (user lama)');
    return;
  }

  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');

  // ⛔ VALIDASI BARU DILAKUKAN SAAT TOMBOL SELESAI DIKLIK
  const sudahSimpan = localStorage.getItem(`workoutSavedHari${hariKe}`) === 'true';
  if (!sudahSimpan) {
    showMessage('warning', 'Simpan data workout terlebih dahulu', 3000,
      `workoutContent${hariKe}`);
    return;
  }

  kirimKeServer({
    action: 'completeWorkout',
    userId,
    userName,
    hariKe
  }, function(result) {
    console.log('📥 Complete workout response:', result);

    if (result.success === true) {
      // ✅ SET STATUS FRONTEND
      if (!window.userProgress) window.userProgress = {};
      window.userProgress[`workoutHari${hariKe}`] = true;
      localStorage.setItem(`workoutHari${hariKe}`, 'completed');
      updateSubmenuLinkUI('workout', hariKe);
      disableWorkoutUI(hariKe);
      showMessage('success', 'Workout selesai', 3000, `workoutContent${hariKe}`);
    } else {
      showMessage('error', result.message ||
        `Gagal menyelesaikan workout hari ${getDayName(hariKe).toLowerCase()}`, 3000,
        `workoutContent${hariKe}`);
    }
  });
}

/****************************************
 * SHOW WORKOUT FORM - FINAL VERSION
 ****************************************/
// Menampilkan latihan formulir.
function showWorkoutForm(hariKe) {
  console.log(`👟 Showing workout form for day ${hariKe}`);

  // 1. Pastikan form HTML sudah digenerate
  const containerId = hariKe === 1 ? 'olahragaKardio-list' : `olahragaKardio-list${hariKe}`;
  const container = document.getElementById(containerId);

  if (container && (container.innerHTML.trim() ===
      '<!-- Pilihan olahraga kardio dimuat di sini -->' ||
      container.innerHTML.trim() === '')) {
    console.log(`🔄 Generating workout form for day ${hariKe} on demand`);
    container.innerHTML = createWorkoutFormHTML(hariKe);
  }

  // 2. Tampilkan submenu
  showSubmenu(`workoutContent${hariKe}`);

  // 3. Setup event listeners (DENGAN FUNGSI YANG BENAR)
  setupWorkoutEventListeners(hariKe);

  // 4. Setup resistance
  setupResistanceExercises(hariKe);

  // 5. Debug server connection
  // debugServerResponse(hariKe);

  console.log(`✅ Workout form for day ${hariKe} is ready`);
}

/************************************************
 * SETUP WORKOUT EVENT LISTENERS - FINAL VERSION
 ************************************************/
// Memperbarui btnSelesai.disabled saat memproses setup latihan event listeners.
function setupWorkoutEventListeners(hariKe) {
  console.log(`🔧 Setting up workout event listeners for day ${hariKe}`);

  // TOMBOL SIMPAN
  const btnSimpan = document.getElementById(`btnSimpanWorkout${hariKe}`);
  if (btnSimpan) {
    const newBtnSimpan = btnSimpan.cloneNode(true);
    btnSimpan.parentNode.replaceChild(newBtnSimpan, btnSimpan);

    newBtnSimpan.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log(`💾 Tombol Simpan diklik hari ${hariKe}`);
      simpanWorkoutData(hariKe);
    });
  }

  // TOMBOL SELESAI
  const btnSelesai = document.getElementById(`btnSelesaiWorkout${hariKe}`);
  if (btnSelesai) {
    btnSelesai.disabled = true;
    const newBtnSelesai = btnSelesai.cloneNode(true);
    btnSelesai.parentNode.replaceChild(newBtnSelesai, btnSelesai);

    newBtnSelesai.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log(`🏁 Menyelesaikan workout hari ${hariKe}`);
      selesaiWorkout(hariKe);
    });
  }
  console.log(`✅ Workout listeners ready for day ${hariKe}`);
}

/*******************************
 * Upload file kardio olahraga  *
 ********************************/
// Mengunggah kardio berkas.
async function uploadKardioFile(hariKe) {
  try {
    const userId = localStorage.getItem('userId');
    if (!userId) throw new Error('User belum login');

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    // Memproses perubahan pilihan atau nilai.
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;

      const reader = new FileReader();
      // Menangani selesainya pemuatan.
      reader.onload = async () => {
        const base64Data = reader.result.split(',')[1];
        console.log('📸 Kardio file siap disimpan (base64)');

        // Simpan sementara (SEPERTI mealplan)
        localStorage.setItem(`kardioFile_${hariKe}`, base64Data);
        localStorage.setItem(`kardioFilename_${hariKe}`, file.name);

        // Update UI saja (BELUM KIRIM SERVER)
        document.getElementById(`kegiatanKardio${hariKe}`).value = file.name;
      };
      reader.readAsDataURL(file);
    };
    input.click();
  } catch (err) {
    console.error('❌ Upload kardio gagal:', err);
    showMessage('error', err.message, 3000, `workoutContent${hariKe}`);
  }
}

/****************************************
 * Helper: Konversi jenis kardio ke kode *
 *****************************************/
// Mengambil kardio kode.
function getKardioCode(kardioType) {
  const kardioMapping = {
    'Lari': 'Lari',
    'Sepeda': 'Sepeda',
    'Renang': 'Renang',
    'Aerobic': 'Aerobic',
    'Zumba': 'Zumba',
    'Jalan Cepat': 'JalanCepat'
  };

  return kardioMapping[kardioType] || kardioType.replace(/\s+/g, '');
}

/*********************************
 * Set waktu mulai olahraga kardio *
 **********************************/
// Mengatur start waktu kardio.
function setStartTimeKardio(hariKe) {
  const now = new Date();
  const timeString = now.toTimeString().split(' ')[0].substring(0, 5); // Format HH:mm

  const inputField = document.getElementById(`startOlahraga${hariKe}`);
  if (inputField) {
    inputField.value = timeString;

    // Simpan di localStorage
    localStorage.setItem(`workout_start_time_${hariKe}`, timeString);
    showMessage('info', `Waktu mulai: ${timeString}`, 2000, `workoutContent${hariKe}`);
  }
}

/**********************************
 * Set waktu selesai olahraga kardio *
 ***********************************/
// Mengatur stop waktu kardio.
function setStopTimeKardio(hariKe) {
  const now = new Date();
  const timeString = now.toTimeString().split(' ')[0].substring(0, 5); // Format HH:mm
  const inputField = document.getElementById(`stopOlahraga${hariKe}`);
  if (inputField) {
    inputField.value = timeString;
    // Simpan di localStorage
    localStorage.setItem(`workout_stop_time_${hariKe}`, timeString);
    showMessage('info', `Waktu selesai: ${timeString}`, 2000, `workoutContent${hariKe}`);
  }
}

/*********************************
 * Simpan data workout ke server 
 *********************************/
// Menyimpan latihan data.
function simpanWorkoutData(hariKe) {
  console.log(`💾 Tombol Simpan diklik hari ${hariKe}`);
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  if (!userId) {
    showMessage('error', 'Silakan login terlebih dahulu', 3000, `workoutContent${hariKe}`);
    return false;
  }

  // 🔍 AMBIL DATA KARDIO
  const kardioType = document.getElementById(`olahragaKardio${hariKe}`)?.value || '';
  const startTime = document.getElementById(`startOlahraga${hariKe}`)?.value || '';
  const stopTime = document.getElementById(`stopOlahraga${hariKe}`)?.value || '';
  const kardioTerisi = kardioType !== '';

  // 🔍 AMBIL DATA RESISTANCE (PAKAI FUNGSI STABIL REVISI_32)
  const resistanceData = getResistanceDataForServer(hariKe);
  const resistenTerisi = resistanceData.resistenExercises !== '';

  // 🚨 VALIDASI BARU (SESUIAI PERMINTAAN ANDA)
  if (!kardioTerisi && !resistenTerisi) {
    showMessage('warning', 'Isi terlebih dahulu salah satu workout', 3000,
      `workoutContent${hariKe}`);
    return false;
  }

  // 🔍 FILE KARDIO (TIDAK DIUBAH)
  const kardioFileBase64 = localStorage.getItem(`kardioFile_${hariKe}`) || '';

  // 🚀 KIRIM KE SERVER (STRUKTUR TIDAK DIUBAH)
  const workoutData = {
    kardioType,
    startTime,
    stopTime,
    resistenExercises: resistanceData.resistenExercises,
    totalSets: resistanceData.totalSets,
    totalReps: resistanceData.totalReps,
    totalMinutes: resistanceData.totalMinutes
  };
  console.log('📤 Payload workout FINAL:', workoutData);

  // GUNAKAN POST REQUEST SEPERTI UPLOAD MEAL PLAN
  fetch(URL_dbProgram, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        action: 'updateWorkout',
        userId,
        userName,
        hariKe,
        workoutData: JSON.stringify(workoutData),
        kardioFile: kardioFileBase64
      })
    })
    .then(/* Mengolah hasil setelah proses asinkron berhasil. */ async response => {
      const responseText = await response.text();
      console.log('📥 Workout response text:', responseText);
      let result;
      try {
        result = JSON.parse(responseText);
      } catch (e) {
        result = {
          success: responseText === 'OK',
          message: responseText
        };
      }
      console.log('📥 Response server:', result);
      if (result.success === true) {
        localStorage.setItem(`workoutSavedHari${hariKe}`, 'true');
        showMessage('success', 'Data workout tersimpan', 3000, `workoutContent${hariKe}`);
        const btnSelesai = document.getElementById(`btnSelesaiWorkout${hariKe}`);
        if (btnSelesai) btnSelesai.disabled = false;
      } else {
        showMessage('error', result.message ||
          `Gagal menyimpan workout hari ${getDayName(hariKe).toLowerCase()}`, 3000,
          `workoutContent${hariKe}`);
      }
    })
    .catch(/* Menangani kesalahan dari proses sebelumnya. */ err => {
      console.error('❌ Workout error:', err);
      showMessage('error', `Terjadi kesalahan saat menyimpan workout`, 3000,
        `workoutContent${hariKe}`);
    });

  return true;
}

/******************************
 * Ambil data workout perhari * 
 ******************************/
// Mengambil data latihan hari.
function ambilDataWorkoutHari(hariKe) {
  console.log(`📊 Ambil data workout hari ${hariKe}`);

  const kardioType = document.getElementById(`olahragaKardio${hariKe}`)?.value || '';
  const startTime = document.getElementById(`startOlahraga${hariKe}`)?.value || '';
  const stopTime = document.getElementById(`stopOlahraga${hariKe}`)?.value || '';
  const kardioFile = window.kardioFileUrlByDay?.[hariKe] || '';
  const kardioFilename = extractFileNameFromDriveUrl(kardioFile, hariKe);

  // === RESISTANCE ===
  const exercises = window.selectedResistanceExercises?.[hariKe] || [];
  let totalSets = 0;
  let totalReps = 0;
  let totalMinutes = 0;
  const exerciseNames = [];

  exercises.forEach(ex => {
    totalSets += Number(ex.set || 0);
    totalReps += Number(ex.repetisi || 0);
    totalMinutes += Number(ex.durasi || 0);
    exerciseNames.push(ex.name);
  });

  return {
    kardioType,
    kardioFile,
    kardioFilename,
    startTime,
    stopTime,

    resistenExercises: exerciseNames.join(', '),
    totalSets,
    totalReps,
    totalMinutes
  };
}

/***************************
 * Non aktifkan UI workout * 
 ***************************/
// Menonaktifkan latihan UI.
function disableWorkoutUI(hariKe) {
  const container = document.getElementById(`workoutContent${hariKe}`);
  if (!container) return;

  container.querySelectorAll('input, select, textarea, button').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ el => {
    if (
      el.classList.contains('btn-close-header') ||
      el.id === 'btnCekDisiniWorkout'
    ) return;

    el.disabled = true;
    el.style.pointerEvents = 'none';
  });

  console.log(`🔒 Workout UI hari ${hariKe} dikunci total`);
}

/********************************
 * Tandai workout sudah selesai * 
 ********************************/
// Memperbarui icon.className saat memproses tandai latihan selesai.
function tandaiWorkoutSelesai(hariKe) {
  const btn = document.querySelector(
    `.submenu-trigger[data-target="workoutContent${hariKe}"]`
  );
  if (!btn) return;

  if (!btn.querySelector('.status-done')) {
    const icon = document.createElement('span');
    icon.className = 'status-done ms-2';
    icon.innerHTML = '🟢';
    btn.appendChild(icon);
  }
  console.log(`✅ Submenu Workout hari ${hariKe} ditandai selesai`);
}

/************************
 * Simpan status workout *
 *************************/
// Menyimpan latihan status.
function saveWorkoutStatus(hariKe, status) {
  const userId = localStorage.getItem('userId');
  if (!userId) return;

  localStorage.setItem(`workout_status_${userId}_${hariKe}`, status);

  if (status === 'completed') {
    localStorage.setItem(`workout_completed_${userId}_${hariKe}`, new Date().toISOString());
    // Update UI
    updateWorkoutCompletionUI(hariKe);
    // Disable semua tombol
    disableButtonsAfterCompletion(hariKe, 'workout');
    // Update submenu link
    updateSubmenuLinkUI(hariKe, 'workout');
    // Simpan ke user progress data
    const progressKey = `completeProgress_${userId}`;
    let progressData = JSON.parse(localStorage.getItem(progressKey) || '{}');

    if (progressData.success) {
      progressData.workoutHari1 = true;
      localStorage.setItem(progressKey, JSON.stringify(progressData));
    }
  }
}

/************************
 * Update Progress Icon * 
 ************************/
// Memperbarui progres icon.
function updateProgressIcon(module, hariKe) {
  // Update icon centang di menu
  const moduleItem = document.getElementById(`${module}ReminderItem`) ||
    document.getElementById(`${module}-hari-${hariKe}`);
  if (moduleItem) {
    // Hapus badge lama jika ada
    const oldBadge = moduleItem.querySelector('.badge');
    if (oldBadge) oldBadge.remove();

    // Tambah badge baru
    const newBadge = document.createElement('span');
    newBadge.className = 'badge bg-success';
    newBadge.innerHTML = '<i class="fas fa-check"></i>';
    moduleItem.appendChild(newBadge);
  }
}

/********************************************
 * Fungsi untuk cek status saat load halaman
 *********************************************/
// Memperbarui waterItem.innerHTML saat memproses cek status konsumsi air reminder.
function cekStatusWaterReminder() {
  const hariKe = 1;
  const status = localStorage.getItem('waterReminder_hari_' + hariKe);

  if (status === 'completed') {
    // Nonaktifkan tombol
    document.getElementById('btnSimpan').disabled = true;
    document.getElementById('btnSimpan').innerHTML = '<i class="fas fa-check"></i> Simpan';
    document.getElementById('btnSelesai').disabled = true;
    document.getElementById('btnSelesai').innerHTML =
      '<i class="fas fa-check"></i> Selesai Asupan Air';

    // Tampilkan centang
    const waterItem = document.getElementById('waterReminderItem');
    if (waterItem) {
      waterItem.innerHTML +=
        ' <span class="badge bg-success"><i class="fas fa-check"></i></span>';
    }
  }

  // Tampilkan data asupan air yang sudah disimpan
  const asupanAir = localStorage.getItem('asupanAir_hari_' + hariKe);
  if (asupanAir) {
    const radioBtn = document.querySelector('input[value="' + asupanAir + '"]');
    if (radioBtn) {
      radioBtn.checked = true;
    }
  }
}

/******************************************
 * Selesaikan Istirahat dan disable tombol *
 *******************************************/
// Memperbarui istirahatItem.innerHTML saat memproses selesai istirahat.
async function selesaiIstirahat(hariKe) {
  // Simpan status
  localStorage.setItem(`istirahat_status_${hariKe}`, 'completed');
  localStorage.setItem(`istirahat_completed_${hariKe}`, new Date().toISOString());

  // Disable tombol
  disableButtonsAfterCompletion(hariKe, 'istirahat');
  // Update UI
  const istirahatItem = document.querySelector(`[onclick="istirahat(${hariKe})"]`);
  if (istirahatItem) {
    istirahatItem.innerHTML =
      `<i class="fas fa-bed"></i>${hariKe}.5 Waktu Istirahat - Hari ke ${hariKe} ✓`;
    istirahatItem.style.color = '#666666';
    // istirahatItem.style.fontWeight = 'bold';
  }
  showMessage('success', `Istirahat hari ${hariKe} selesai!`, 3000,
    `istirahatContent${hariKe}`);
}

/*************************************************
 * Tampilkan form dengan pengecekan status tombol *
 **************************************************/
// Menampilkan submenu dengan status.
function showSubmenuWithStatus(targetId, hariKe, submenuType) {
  // Tampilkan submenu seperti biasa
  showSubmenu(targetId);

  // Check dan apply button status
  setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
    checkAndApplyButtonStatus(hariKe);
    // Untuk mealplan, juga check upload status
    if (submenuType === 'mealplan') {
      loadMealplanProgress(hariKe);
    }
    // Untuk workout, juga check resistance data
    if (submenuType === 'workout') {
      loadSavedResistanceData(hariKe);
    }
  }, 500);
}

/************************************
 * Update UI setelah workout selesai *
 *************************************/
// Memperbarui latihan completion UI.
function updateWorkoutCompletionUI(hariKe) {
  const submenu = document.querySelector(
    `.submenu-trigger[data-target="workoutContent${hariKe}"]`
  );
  if (!submenu) {
    console.warn('Submenu workout tidak ditemukan');
    return;
  }

  if (!submenu.querySelector('.status-done')) {
    const icon = document.createElement('i');
    icon.className = 'fas fa-check-circle status-done';
    icon.style.color = 'green';
    icon.style.marginLeft = '6px';
    submenu.appendChild(icon);
  }
  console.log(`✅ Icon centang workout hari ${hariKe} ditambahkan`);
}

/**************************
 * Load saved workout data *
 ***************************/
// Memuat saved latihan data.
function loadSavedWorkoutData(hariKe) {
  console.log(`📂 Loading saved workout data for day ${hariKe}`);

  // Load kardio type
  const kardioType = localStorage.getItem(`workout_kardio_type_${hariKe}`);
  const kardioSelect = document.getElementById(`olahragaKardio${hariKe}`);
  if (kardioType && kardioSelect) {
    kardioSelect.value = kardioType;
  }

  // Load kardio filename
  const kardioFilename = localStorage.getItem(`workout_kardio_filename_${hariKe}`);
  const kardioInput = document.getElementById(`kegiatanKardio${hariKe}`);
  if (kardioFilename && kardioInput) {
    kardioInput.value = `✓ ${kardioFilename}`;
  }

  // Load start time
  const startTime = localStorage.getItem(`workout_start_time_${hariKe}`);
  const startInput = document.getElementById(`startOlahraga${hariKe}`);
  if (startTime && startInput) {
    startInput.value = startTime;
  }

  // Load stop time
  const stopTime = localStorage.getItem(`workout_stop_time_${hariKe}`);
  const stopInput = document.getElementById(`stopOlahraga${hariKe}`);
  if (stopTime && stopInput) {
    stopInput.value = stopTime;
  }

  // Check if already completed
  const status = localStorage.getItem(`workout_status_${hariKe}`);
  if (status === 'completed') {
    updateWorkoutCompletionUI(hariKe);
  }
}

/********************************
 * Setup workout untuk perhari  *
 ********************************/
// Memperbarui btnSimpan.disabled saat memproses setup latihan untuk hari.
function setupWorkoutForDay(hariKe) {
  console.log(`🔧 Setup workout untuk hari ${hariKe}`);
  // 1️⃣ Event listener utama workout (simpan & selesai)
  setupWorkoutEventListeners(hariKe);
  // 2️⃣ Setup resistance exercises
  setupResistanceExercises(hariKe);
  // 3️⃣ Tombol Simpan (aman walau dipanggil ulang)
  const btnSimpan = document.getElementById(`btnSimpanWorkout${hariKe}`);
  if (btnSimpan) {
    // Menangani klik pada elemen ini.
    btnSimpan.onclick = function(e) {
      e.preventDefault();
      console.log(`💾 Tombol Simpan diklik untuk hari ${hariKe}`);
      simpanWorkoutData(hariKe);
      btnSimpan.disabled = true; // DISABLED SETELAH TERSIMPAN
    };
  }

  // 4️⃣ Tombol Selesai → WAJIB pakai selesaiWorkout (FETCH)
  const btnSelesai = document.getElementById(`btnSelesaiWorkout${hariKe}`);
  if (btnSelesai) {
    btnSelesai.disabled = true;
    // Menangani klik pada elemen ini.
    btnSelesai.onclick = function(e) {
      e.preventDefault();
      console.log(`🏁 Tombol Selesai diklik untuk hari ${hariKe}`);
      selesaiWorkout(hariKe); // ✅ SATU-SATUNYA FUNGSI
    };
  }
  // 5️⃣ Restore data jika user lama
  loadSavedWorkoutData(hariKe);
}

/********************************
 * Inisialisasi Seluruh workout
 ********************************/
// Menyiapkan semua latihan days.
function initializeAllWorkoutDays() {
  console.log('🔧 Initializing workout days for ALL days...');

  // Loop untuk semua hari 1-10
  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    // Setup event listeners untuk setiap hari
    setupWorkoutEventListeners(hariKe);
    // Setup resistance exercises
    setupResistanceExercises(hariKe);
    // Cek jika sudah selesai (user lama)
    if (localStorage.getItem(`workoutHari${hariKe}`) === 'completed' ||
      (window.userProgress && window.userProgress[`workoutHari${hariKe}`] === true)) {
      console.log(`📊 Workout hari ${hariKe} sudah selesai`);
      disableWorkoutUI(hariKe);
      updateSubmenuLinkUI('workout', hariKe);
    }
  }
  console.log('✅ All workout days initialized');
}

/**************************
 * Buat Workout dari HTML *
 **************************/
// Membuat latihan formulir HTML.
function createWorkoutFormHTML(hariKe) {
  return `
        <!-- Pilih Jenis Olahraga Kardio -->
        <div class="mt-3 mb-2">
            <h6>Olahraga Kardio :</h6>
            <div class="input-group mb-3">
                <div class="input-group-text">
                    <i class="fas fa-running"></i>
                </div>
                <select class="form-select" id="olahragaKardio${hariKe}">
                    <option value="">Pilih Jenis Olahraga...</option>
                    <option value="Lari">Lari</option>
                    <option value="Sepeda">Sepeda</option>
                    <option value="Renang">Renang</option>
                    <option value="Aerobic">Aerobic</option>
                    <option value="Zumba">Zumba</option>
                    <option value="Jalan Cepat">Jalan Cepat</option>
                </select>
            </div>
        </div>

        <!-- Upload Kardio -->
        <div class="input-group mb-3">
            <div class="input-group-text">
              <i class="fa fa-cloud-upload"></i>
            </div>
            <input class="form-control" type="text" id="kegiatanKardio${hariKe}" placeholder="Kegiatan Olahraga" readonly>
            <button type="button" class="btn btn-outline-secondary btn-sm"
              onclick="uploadKardioFile(${hariKe})">Upload
            </button>
        </div>

        <!-- Waktu Start -->
        <div class="input-group mb-3">
            <div class="input-group-text">
              <i class="fas fa-play"></i>
            </div>
            <input class="form-control" type="time" id="startOlahraga${hariKe}" >
            <button type="button" class="btn btn-outline-primary btn-sm"
              onclick="setStartTimeKardio(${hariKe})">  Start  
            </button>
        </div>

        <!-- Waktu Stop -->
        <div class="input-group mb-3">
            <div class="input-group-text">
              <i class="fas fa-stop"></i>
            </div>
            <input class="form-control" type="time" id="stopOlahraga${hariKe}" >
            <button type="button" class="btn btn-outline-danger btn-sm"
              onclick="setStopTimeKardio(${hariKe})">  Stop  
            </button>
        </div>

        <!--- Olahraga Resisten --->
        <div class="mt-4">
            <h6>Olahraga Resistance :</h6>

            <!-- 🔑 DATA RESISTANCE (WAJIB ADA) -->
            <input type="hidden" id="resistenExercises${hariKe}">
            <input type="hidden" id="totalSets${hariKe}">
            <input type="hidden" id="totalReps${hariKe}">
            <input type="hidden" id="totalMinutes${hariKe}">

            <button type="button" class="btn btn-outline-primary btn-sm mb-2"
                onclick="showResistanceModal(${hariKe})"> Tambah Resistance
            </button>
            <div id="selectedResistanceContainer${hariKe}"></div>
        </div>

        <!-- Tombol -->
        <div class="mt-4">
            <button type="button" class="btn btn-primary btn-sm" id="btnSimpanWorkout${hariKe}">
              <i class="fa fa-pencil-square-o"></i> Simpan
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="btnSelesaiWorkout${hariKe}" disabled>
              <i class="fas fa-check"></i> Selesai Workout
            </button>
        </div>
    `;
}

/*************************
 * Generate Form Workout *
 *************************/
// Membuat latihan forms.
function generateWorkoutForms() {
  console.log('🔧 Generating workout forms for all days...');

  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    // Container ID: untuk hari 1 -> "olahragaKardio-list", untuk hari >1 -> "olahragaKardio-list2", dst
    const containerId = hariKe === 1 ? 'olahragaKardio-list' : `olahragaKardio-list${hariKe}`;
    const container = document.getElementById(containerId);

    if (container) {
      // Hanya generate jika container masih kosong (hanya komentar)
      const currentContent = container.innerHTML.trim();
      if (currentContent === '<!-- Pilihan olahraga kardio dimuat di sini -->' ||
        currentContent === '') {

        console.log(`🔄 Generating workout form for day ${hariKe}`);
        container.innerHTML = createWorkoutFormHTML(hariKe);

        // Juga generate untuk resistance container
        const resistanceContainerId = hariKe === 1 ? 'olahragaResisten-list' :
          `olahragaResisten-list${hariKe}`;
        const resistanceContainer = document.getElementById(resistanceContainerId);
        if (resistanceContainer) {
          resistanceContainer.innerHTML = '<!-- Resistance exercises akan muncul di sini -->';
        }
      } else {
        console.log(`✅ Workout form for day ${hariKe} already populated`);
      }
    } else {
      console.log(`⚠️ Container ${containerId} not found for day ${hariKe}`);
    }
  }
}

/****************************
 * Tampilkan Modal Resisten *
 ****************************/
// Menampilkan resistance dialog.
function showResistanceModal(hariKe) {
  // Buat modal sederhana untuk memilih exercise
  const exerciseTypes = [
    'Push Up', 'Sit Up', 'Squat', 'Plank',
    'Pull Up', 'Lunges', 'Bench Press', 'Deadlift'
  ];

  let optionsHTML = '';
  exerciseTypes.forEach(exercise => {
    optionsHTML += `<option value="${exercise}">${exercise}</option>`;
  });

  const modalHTML = `
        <div class="modal fade" id="resistanceModal${hariKe}" tabindex="-1">
            <div class="modal-dialog modal-sm">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Pilih Resistance Exercise</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <select class="form-select" id="selectExercise${hariKe}">
                            <option value="">Pilih exercise...</option>
                            ${optionsHTML}
                        </select>
                    </div>
                    <div class="modal-footer">
                      <button type="button" class="btn btn-primary" onclick="addSelectedExercise(${hariKe})">Tambah</button>
                      <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                    </div>
                </div>
            </div>
        </div>
    `;

  // Tambahkan modal ke body jika belum ada
  if (!document.getElementById(`resistanceModal${hariKe}`)) {
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  // Show modal
  const modal = new bootstrap.Modal(document.getElementById(`resistanceModal${hariKe}`));
  modal.show();
}

/*******************************
 * Tambahkan Pilihan Excercise *
 *******************************/
// Menambahkan terpilih exercise.
function addSelectedExercise(hariKe) {
  const selectElement = document.getElementById(`selectExercise${hariKe}`);
  const exerciseName = selectElement.value;
  if (!exerciseName) {
    showMessage('warning', `Pilih exercise terlebih dahulu`, 3000, `workoutContent${hariKe}`);
    return;
  }

  // Tutup modal
  const modalEl = document.getElementById(`resistanceModal${hariKe}`);
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();

  // Tambah ke UI (pakai fungsi yang SUDAH ADA)
  if (typeof addResistanceExercise === 'function') {
    addResistanceExercise(hariKe, exerciseName, false);
  }

  // 🔑 SIMPAN KE FORM (INI KUNCI)
  const resistenInput = document.getElementById(`resistenExercises${hariKe}`);
  let current = resistenInput.value ?
    resistenInput.value.split(',') :
    [];
  current.push(exerciseName);
  resistenInput.value = current.join(',');
}

/****************************
 * Setup Resisten Excercise *
 ****************************/
// Memproses setup resistance exercises dengan memanggil console.log().
function setupResistanceExercises(hariKe) {
  console.log(`🏋️ Setup resistance exercises hari ${hariKe}`);
  const resistanceContainer = document.getElementById(`selectedResistanceContainer${hariKe}`);
  if (!resistanceContainer) {
    console.log(`ℹ️ Resistance container not found, will be created when needed`);
    return;
  }
  console.log(`✅ Resistance container ready for day ${hariKe}`);
}

/*******************
 * Workout komplit *
 *******************/
// Memeriksa kondisi latihan completed.
function isWorkoutCompleted(hariKe) {
  // Prioritas 1: data dari server
  if (window.userProgress && window.userProgress[`workoutHari${hariKe}`] === true) {
    return true;
  }
  // Prioritas 2: localStorage fallback
  const localStatus = localStorage.getItem(`workoutHari${hariKe}`);
  return localStatus === 'completed';
}

/********************************************************
 * Apply Read-Only Mode untuk Workout yang Sudah Selesai *
 *********************************************************/
// Menerapkan latihan read only mode.
function applyWorkoutReadOnlyMode(hariKe) {
  // ✅ USER BARU → STOP
  if (!window.userProgress || !window.userProgress[`workoutHari${hariKe}`]) {
    console.log(`🟢 applyWorkoutReadOnlyMode SKIP (USER BARU) hari ${hariKe}`);
    return;
  }
  console.log(`🔒 Apply READ ONLY workout hari ${hariKe}`);
  disableWorkoutUI(hariKe);
  // ✅ X & Cek Disini TETAP AKTIF
  enableCloseAndCekDisini(`workoutContent${hariKe}`);
}

/************************************************
 * Nonaktifkan Workout kecuali Cek Disini dan X *
 ************************************************/
// Menonaktifkan latihan UI.
function disableWorkoutUI(hariKe) {
  console.log(`🔒 Disabling workout UI hari ${hariKe}`);

  const container = document.getElementById(`workoutContent${hariKe}`);
  if (!container) return;

  // 1️⃣ DISABLE SEMUA INPUT
  container.querySelectorAll('input, select, textarea').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ input => {
    const inputId = input.id || '';

    // ❗ JANGAN DISABLE JIKA INI ADALAH TOMBOL CEK DISINI
    if (!inputId.includes('CekDisini')) {
      input.disabled = true;
      input.readOnly = true;
      input.style.backgroundColor = '#f8f9fa';
      input.style.cursor = 'not-allowed';
    }
  });

  // 2️⃣ DISABLE SEMUA TOMBOL (KECUALI CEK DISINI DAN X)
  container.querySelectorAll('button').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ button => {
    const buttonId = button.id || '';
    const buttonText = button.textContent || '';
    const buttonClass = button.className || '';

    // ❗ TOMBOL "CLOSE/X" TETAP ENABLED
    if (buttonClass.includes('btn-close') ||
      buttonClass.includes('close-pdf') ||
      buttonClass.includes('close-video') ||
      button.innerHTML.includes('fa-times')) {
      button.disabled = false;
      button.style.opacity = '1';
      button.style.cursor = 'pointer';
      return;
    }

    // ❗ TOMBOL "CEK DISINI" TETAP ENABLED
    if (buttonId.includes('CekDisini') ||
      buttonText.includes('Cek Disini')) {
      button.disabled = false;
      button.classList.remove('btn-secondary');
      button.classList.add('btn-primary');
      button.style.opacity = '1';
      button.style.cursor = 'pointer';
      button.title = 'Lihat PDF';
      return;
    }

    // ⛔ LAINNYA → DISABLE
    button.disabled = true;
    button.style.opacity = '0.6';
    button.style.cursor = 'not-allowed';
    button.title = 'Workout selesai';
  });

  console.log(`✅ Workout UI hari ${hariKe} berhasil di-disable`);
}

/************************************
 * Fungsi Tambah Olahraga Resistance *
 *************************************/
// Menambahkan resistance exercise.
function addResistanceExercise(hariKe, exerciseName, fromRestore = false) {
  console.log(
    `➕ Adding resistance exercise for day ${hariKe}: ${exerciseName} | restore=${fromRestore}`
    );

  const containerId = `selectedResistanceContainer${hariKe}`;
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`❌ Resistance container not found: ${containerId}`);
    return;
  }

  const exerciseId = exerciseName.toLowerCase().replace(/\s+/g, '-');
  const fullExerciseId = `resistance-${hariKe}-${exerciseId}`;

  // ⛔ CEK DUPLIKASI — WAJIB DI AWAL (SEBELUM APPEND)
  if (document.getElementById(fullExerciseId)) {
    // ❗ WARNING HANYA JIKA USER ACTION
    if (!fromRestore) {
      showMessage('warning', 'Olahraga ini sudah terpilih', 3000, `workoutContent${hariKe}`);
    }
    return; // STOP TOTAL
  }

  // ✅ BUAT ELEMENT (AMAN, TIDAK DUPLIKAT)
  const exerciseElement = document.createElement("div");
  exerciseElement.id = fullExerciseId;
  exerciseElement.className = "resistance-exercise-item card mb-3";
  exerciseElement.innerHTML = `  
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="card-title mb-0 text-primary">${exerciseName}</h6>
                <div class="btn-group" role="group">
                    <button type="button" class="btn btn-danger btn-sm"
                            onclick="removeResistanceExercise(${hariKe}, '${exerciseId}')"
                            data-bs-toggle="tooltip" title="Hapus"> 
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            
            <div class="row g-2">
                <div class="col-12 col-md-4">
                    <div class="input-group input-group-sm">	
                        <span class="input-group-text"><i class="fas fa-user-cog"></i></span>
                        <input type="number" min="0"
                               id="jmlSet-${hariKe}-${exerciseId}"
                               class="form-control"
                               placeholder="Jumlah set"
                               data-exercise="${exerciseId}"
                               data-hari="${hariKe}"
                               data-type="set">
                    </div>
                </div>

                <div class="col-12 col-md-4">
                    <div class="input-group input-group-sm">
                        <span class="input-group-text"><i class="fas fa-user-plus"></i></span>
                        <input type="number" min="0"
                               id="jmlRepetisi-${hariKe}-${exerciseId}"
                               class="form-control"
                               placeholder="Jumlah Repetisi"
                               data-exercise="${exerciseId}"
                               data-hari="${hariKe}"
                               data-type="repetisi">
                    </div>
                </div>

                <div class="col-12 col-md-4">
                    <div class="input-group input-group-sm">
                        <span class="input-group-text"><i class="fas fa-user-clock"></i></span>
                        <input type="number" min="0"
                               id="jmlDurasi-${hariKe}-${exerciseId}"
                               class="form-control"
                               placeholder="Durasi (Menit)"
                               data-exercise="${exerciseId}"
                               data-hari="${hariKe}"
                               data-type="durasi">
                    </div>
                </div>
            </div>
        </div>
    `;

  container.appendChild(exerciseElement);

  // 💾 AUTO SAVE (TIDAK DIUBAH)
  exerciseElement
    .querySelectorAll('input[type="number"]')
    .forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ input => {
      input.addEventListener('change', function() {
        const exId = this.dataset.exercise;
        const hKe = this.dataset.hari;
        saveResistanceData(hKe, exId);
      });
    });

  console.log(`✅ Added resistance exercise: ${exerciseName} for day ${hariKe}`);
}

/**********************************************
 * Fungsi Hapus Olahraga Resistance (per hari)
 **********************************************/
// Menghapus resistance exercise.
function removeResistanceExercise(hariKe, exerciseId) {
  const fullExerciseId = `resistance-${hariKe}-${exerciseId}`;
  const exerciseElement = document.getElementById(fullExerciseId);
  if (exerciseElement) {
    exerciseElement.remove();
    showMessage('warning', 'Pilihan olahraga Resistance dihapus', 3000,
      `workoutContent${hariKe}`);

    // Hapus dari localStorage
    localStorage.removeItem(`resistance-${hariKe}-${exerciseId}`);
  }
}

/*******************************************
 * Fungsi Simpan Data Resistance (per hari)
 ********************************************/
// Menyimpan resistance data.
function saveResistanceData(hariKe, exerciseId) {
  const setValue = document.getElementById(`jmlSet-${hariKe}-${exerciseId}`)?.value;
  const repetisiValue = document.getElementById(`jmlRepetisi-${hariKe}-${exerciseId}`)?.value;
  const durasiValue = document.getElementById(`jmlDurasi-${hariKe}-${exerciseId}`)?.value;

  const exerciseElement = document.getElementById(`resistance-${hariKe}-${exerciseId}`);
  const exerciseName = exerciseElement?.querySelector('.card-title')?.textContent || exerciseId
    .replace(/-/g, ' ');

  const exerciseData = {
    name: exerciseName,
    set: setValue || 0,
    repetisi: repetisiValue || 0,
    durasi: durasiValue || 0,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem(`resistance-${hariKe}-${exerciseId}`, JSON.stringify(exerciseData));
  console.log(`💾 Saved resistance data for day ${hariKe}, exercise ${exerciseId}:`,
    exerciseData);
}

/*******************************************************
 * Fungsi Load Data Resistance yang Tersimpan (per hari)
 ********************************************************/
// Memuat saved resistance data.
function loadSavedResistanceData(hariKe) {
  // Get all resistance keys for this day
  const allKeys = Object.keys(localStorage);
  const resistanceKeys = allKeys.filter(key => key.startsWith(`resistance-${hariKe}-`));

  console.log(`📂 Loading saved resistance data for day ${hariKe}:`, resistanceKeys);

  resistanceKeys.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ key => {
    try {
      const savedData = JSON.parse(localStorage.getItem(key));
      if (savedData) {
        // Extract exerciseId from key
        const exerciseId = key.replace(`resistance-${hariKe}-`, '');
        const exerciseName = savedData.name || exerciseId.replace(/-/g, ' ');

        // Add exercise to UI
        setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
          // addResistanceExercise(hariKe, exerciseName);
          addResistanceExercise(hariKe, exerciseName, true);

          // Set values after element is created
          setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
            const setInput = document.getElementById(
              `jmlSet-${hariKe}-${exerciseId}`);
            const repetisiInput = document.getElementById(
              `jmlRepetisi-${hariKe}-${exerciseId}`);
            const durasiInput = document.getElementById(
              `jmlDurasi-${hariKe}-${exerciseId}`);

            if (setInput && savedData.set) setInput.value = savedData.set;
            if (repetisiInput && savedData.repetisi) repetisiInput.value =
              savedData.repetisi;
            if (durasiInput && savedData.durasi) durasiInput.value = savedData
              .durasi;
          }, 200);
        }, 100);
      }
    } catch (error) {
      console.error('Error loading resistance data:', error);
    }
  });
}

/***********************************
 * Ambil Resisten data dari server *
 ***********************************/
// Mengambil resistance data untuk server.
function getResistanceDataForServer(hariKe) {
  let exercises = [];
  let totalSets = 0;
  let totalReps = 0;
  let totalMinutes = 0;

  Object.keys(localStorage).forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ key => {
    if (!key.startsWith(`resistance-${hariKe}-`)) return;

    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (!data) return;

      exercises.push(data.name);
      totalSets += Number(data.set || 0);
      totalReps += Number(data.repetisi || 0);
      totalMinutes += Number(data.durasi || 0);
    } catch (e) {
      console.warn('⚠️ Gagal parse resistance:', key);
    }
  });

  return {
    resistenExercises: exercises.join(', '),
    totalSets,
    totalReps,
    totalMinutes
  };
}

/******************************************************
/* FUNGSI REUSABLE: Generate Water Reminder Form HTML *
/******************************************************/
// Membuat konsumsi air reminder formulir.
function generateWaterReminderForm(hariKe, containerId = null) {
  console.log(`💧 Generating water reminder form for day ${hariKe}`);

  // Jika containerId tidak diberikan, gunakan default
  const container = containerId ?
    document.getElementById(containerId) :
    document.getElementById("airputihRadioBtn1");

  if (!container) {
    console.error(`❌ Container not found for water reminder day ${hariKe}`);
    return;
  }

  // Clear container terlebih dahulu
  container.innerHTML = '';

  // Buat form HTML
  const wrapper = document.createElement("div");
  wrapper.className = "water-reminder-form";
  wrapper.dataset.hari = hariKe;
  wrapper.id = `waterReminderForm${hariKe}`;

  wrapper.innerHTML = `
        <div class="water-form-header mb-3">
            <h6 class="mb-2"><b>ASUPAN AIR PUTIH PERHARI</b></h6>
            <p class="text-muted" style="font-size: 16px;">Pilih jumlah air yang sudah anda minum hari ini</p>
        </div>
        
        <div class="water-options mb-4">
            <div class="input-group mb-3">
                <div class="input-group-text">
                    <input type="radio" name="asupanAir${hariKe}" id="kurang1Ltr${hariKe}" value="Kurang dari 1 ltr" class="water-radio">
                </div>
                <label for="kurang1Ltr${hariKe}" class="form-control water-option-label">
                    Kurang dari 1 ltr air putih
                </label>
            </div>  
            
            <div class="input-group mb-3">
                <div class="input-group-text">
                    <input type="radio" name="asupanAir${hariKe}" id="pas1Ltr${hariKe}" value="1 ltr" class="water-radio">
                </div>
                <label for="pas1Ltr${hariKe}" class="form-control water-option-label">
                    1 ltr air putih
                </label>
            </div>  
            
            <div class="input-group mb-3">
                <div class="input-group-text">
                    <input type="radio" name="asupanAir${hariKe}" id="pas2Ltr${hariKe}" value="2 ltr" class="water-radio">
                </div>
                <label for="pas2Ltr${hariKe}" class="form-control water-option-label">
                    2 ltr air putih
                </label>
            </div>  
            
            <div class="input-group mb-3">
                <div class="input-group-text">
                    <input type="radio" name="asupanAir${hariKe}" id="lebih2Ltr${hariKe}" value="Lebih dari 2 ltr" class="water-radio">
                </div>
                <label for="lebih2Ltr${hariKe}" class="form-control water-option-label">
                    Lebih dari 2 ltr air putih
                </label>
            </div>
        </div>

        <div class="water-actions mt-4">
            <div class="text-left">
                <button type="button" class="btn btn-primary btn-sm" id="btnSimpanWater${hariKe}">
                    <i class="fa fa-pencil-square-o"></i> Simpan
                </button>
                <button type="button" class="btn btn-secondary btn-sm" id="btnSelesaiWater${hariKe}" disabled>
                    <i class="fa fa-check"></i> Selesai Asupan Air
                </button>
            </div>
            
            <div class="mt-2" id="waterStatus${hariKe}">
                <!-- Status akan ditampilkan di sini -->
            </div>
        </div>
    `;

  container.appendChild(wrapper);

  // ⭐⭐ PENTING: Setup event listeners setelah form dibuat
  setTimeout(() => {
    console.log('🔧 Setup water buttons untuk hari', hariKe);
    setupWaterButtons(hariKe); // ⬅️ INI YANG HARUS DIPANGGIL
    //loadSavedWaterData(hariKe);
  }, 100);

  return wrapper;
}

/*******************************
 * Setup tombol Water Reminder *
 *******************************/
// Memperbarui btnSimpan.onclick saat memproses setup konsumsi air buttons.
function setupWaterButtons(hariKe) {
  const btnSimpan = document.getElementById(`btnSimpanWater${hariKe}`);
  const btnSelesai = document.getElementById(`btnSelesaiWater${hariKe}`);
  if (btnSimpan) {
    // Menangani klik pada elemen ini.
    btnSimpan.onclick = () => simpanWaterReminder(hariKe);
  }
  if (btnSelesai) {
    // Menangani klik pada elemen ini.
    btnSelesai.onclick = () => selesaiWaterReminder(hariKe);
  }
  console.log(`✅ Water buttons wired for day ${hariKe}`);
}

/*********************************************************
 * Load Save Status - Dipanggil saat buka water reminder *
 *********************************************************/
// Memuat konsumsi air reminder status.
function loadWaterReminderStatus(hariKe) {
  console.log(`💧 Load status water hari ${hariKe}`);
  // Cek jika sudah disimpan
  const saved = localStorage.getItem('water_hari_' + hariKe + '_saved');
  const completed = localStorage.getItem('water_hari_' + hariKe + '_completed');
  const asupanAir = localStorage.getItem('water_hari_' + hariKe + '_asupan');

  const btnSimpan = document.getElementById('btnSimpanWater' + hariKe);
  const btnSelesai = document.getElementById('btnSelesaiWater' + hariKe);
  const statusDiv = document.getElementById('waterStatus' + hariKe);

  // Jika sudah completed
  if (completed === 'true') {
    if (btnSimpan) {
      btnSimpan.disabled = true;
      btnSimpan.innerHTML = '<i class="fas fa-check"></i> Simpan';
      btnSimpan.classList.remove('btn-primary');
      btnSimpan.classList.add('btn-outline-success');
    }

    if (btnSelesai) {
      btnSelesai.disabled = true;
      btnSelesai.innerHTML = '<i class="fas fa-check"></i> Selesai Asupan Air';
      btnSelesai.classList.remove('btn-success');
      btnSelesai.classList.add('btn-outline-success');

    }

    if (statusDiv) {
      statusDiv.innerHTML = `
                <div class="alert alert-success alert-sm mt-2 p-2">
                    <i class="fas fa-check-circle"></i> Selesai Asupan Air
                </div>
            `;
    }
    return;
  }

  // Jika sudah disimpan tapi belum selesai
  if (saved === 'true') {
    if (btnSimpan) {
      btnSimpan.disabled = true;
      btnSimpan.innerHTML = '<i class="fas fa-check"></i> Simpan';
      btnSimpan.classList.remove('btn-primary');
      btnSimpan.classList.add('btn-primary');
    }
    if (btnSelesai) {
      btnSelesai.disabled = false;
    }

    // Set radio button yang dipilih sebelumnya
    if (asupanAir) {
      const radioName = 'asupanAir' + hariKe;
      const radioToCheck = document.querySelector(
        `input[name="${radioName}"][value="${asupanAir}"]`);
      if (radioToCheck) {
        radioToCheck.checked = true;
      }
    }

    if (statusDiv && asupanAir) {
      statusDiv.innerHTML = `
                <div class="alert alert-info alert-sm mt-2 p-2">
                    <i class="fas fa-info-circle"></i> Pilihan sebelumnya: ${asupanAir}
                </div>
            `;
    }
  }
}

/******************************
 * Buka Sumbeu Water Reminder *
 ******************************/
// Memperbarui container.style.display saat memproses konsumsi air reminder.
function waterReminder(hariKe) {
  const container = document.getElementById(`waterContent${hariKe}`);
  if (!container) return;

  container.style.display = 'block';

  container.innerHTML = `
    <div class="card p-3 mt-2">
      <h6 class="mb-3"><i class="fas fa-tint"></i> Asupan Air Harian</h6>

      <div id="waterRadioContainer${hariKe}" class="mb-3"></div>

      <div class="d-flex gap-2">
        <button id="btnSimpanWater${hariKe}"
                class="btn btn-primary"
                onclick="simpanWaterReminder(${hariKe})">
          <i class="fas fa-save"></i> Simpan
        </button>

        <button id="btnSelesaiWater${hariKe}"
                class="btn btn-secondary"
                onclick="selesaiWaterReminder(${hariKe})"
                disabled>
          <i class="fas fa-check"></i> Selesai Asupan Air
        </button>
      </div>
    </div>
  `;

  // Buat radio
  generateWaterRadioButtons(hariKe);
  // 🔥 INI BAGIAN KRITIS
  // Setiap kali form dibuat, langsung cek progress
  if (window.userProgress && window.userProgress[`waterHari${hariKe}`] === true) {
    console.log(`🔒 Water ${hariKe} sudah selesai → Lock ulang`);
    updateSubmenuLinkUI('water', hariKe);
    disableButtonsAfterCompletion(hariKe, 'water');
  }
}

/*************************************************
 * Generate Radiao Buttons utk pilihan Air Minum *
 *************************************************/
// Membuat konsumsi air radio buttons.
function generateWaterRadioButtons(hariKe) {
  const container = document.getElementById(`waterRadioContainer${hariKe}`);
  if (!container) return;

  const options = [{
      value: '1500 ml',
      label: '1.5 Liter / Hari'
    },
    {
      value: '2000 ml',
      label: '2 Liter / Hari'
    },
    {
      value: '2500 ml',
      label: '2.5 Liter / Hari'
    },
    {
      value: '3000 ml',
      label: '3 Liter / Hari'
    }
  ];

  container.innerHTML = options.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ opt => `
    <div class="form-check mb-1">
      <input class="form-check-input"
             type="radio"
             name="waterHari${hariKe}"
             id="water-${hariKe}-${opt.value}"
             value="${opt.value}">
      <label class="form-check-label" for="water-${hariKe}-${opt.value}">
        ${opt.label}
      </label>
    </div>
  `).join('');
}


/****************************************
 * Ambil Nilai Water Reminder hari ke X *
 ****************************************/
// Mengambil konsumsi air hari.
function getWaterHari(hariKe) {
  const checked = document.querySelector(
    `input[name="waterHari${hariKe}"]:checked`
  );
  return checked ? checked.value : '';
}

/**************************************************
 * Enable / Disable Semua Komponen Water Reminder *
 **************************************************/
// Mengatur konsumsi air components disabled.
function setWaterComponentsDisabled(hariKe, isDisabled) {
  // radio buttons
  document
    .querySelectorAll(`input[name="waterHari${hariKe}"]`)
    .forEach(r => {
      r.disabled = isDisabled;
      r.style.cursor = isDisabled ? 'not-allowed' : 'pointer';
    });

  // tombol simpan  
  const btnSimpan = document.getElementById(`btnSimpanWater${hariKe}`);
  if (btnSimpan) {
    btnSimpan.disabled = isDisabled;
    btnSimpan.style.cursor = isDisabled ? 'not-allowed' : 'pointer';
  }

  // tombol selesai 
  const btnSelesai = document.getElementById(`btnSelesaiWater${hariKe}`);
  if (btnSelesai) {
    btnSelesai.disabled = isDisabled;
    btnSelesai.style.cursor = isDisabled ? 'not-allowed' : 'pointer';
  }
}

/**************************
 * Simpan Data Asupan Air *
 **************************/
// Menyimpan konsumsi air reminder.
function simpanWaterReminder(hariKe) {
  const userId = localStorage.getItem('userId');
  const radio = document.querySelector(`input[name="asupanAir${hariKe}"]:checked`);

  if (!radio) {
    showMessage('warning', `Pilih jumlah asupan air terlebih dahulu`, 3000,
      `waterContent${hariKe}`);
    return;
  }

  const asupanAir = radio.value;
  console.log('📤 Kirim water:', {
    userId,
    hariKe,
    asupanAir
  });

  kirimKeServer({
    action: 'updateWater',
    userId,
    hariKe,
    asupanAir
  }, function(result) {
    console.log('📥 Response water:', result);
    // Handle both "OK" string and JSON {success: true}
    if ((typeof result === 'string' && result === 'OK') || (result && result.success)) {
      showMessage('success', 'Asupan air berhasil disimpan', 3000,
      `waterContent${hariKe}`);
      //btnSimpan.disabled = true;   // DISABLED SETELAH TERSIMPAN
      // Aktifkan tombol selesai
      const btnSelesai = document.getElementById(`btnSelesaiWater${hariKe}`);
      if (btnSelesai) btnSelesai.disabled = false;
    }
    // 🔒 Jika user lama sudah selesai → langsung lock
    if (
      window.userProgress &&
      window.userProgress[`waterHari${hariKe}`] === true
    ) {
      disableButtonsAfterCompletion(hariKe, 'water');
    }
  });
}

/****************************
 * Selesaikan Water Reminder *
 *****************************/
// Memperbarui window.userProgress saat memproses selesai konsumsi air reminder.
function selesaiWaterReminder(hariKe) {
  const userId = localStorage.getItem('userId');
  if (!userId) {
    showMessage('error', 'Silahkan login terlebih dahulu', 3000, `waterContent${hariKe}`);
    return;
  }

  kirimKeServer({
    action: 'completeWater',
    userId,
    hariKe
  }, function(result) {
    console.log('📥 Complete water response:', result);
    // Handle both "OK" string and JSON {success: true}
    if ((typeof result === 'string' && result === 'OK') || (result && result.success)) {
      // 🔥 SET PROGRESS FRONTEND (PENTING UNTUK USER LAMA)
      if (!window.userProgress) window.userProgress = {};
      window.userProgress[`waterHari${hariKe}`] = true;
      showMessage('success', 'Water Reminder Selesai', 3000, `waterContent${hariKe}`);
      // 🔒 LOCK TOTAL (pakai sistem global agar konsisten)
      disableButtonsAfterCompletion(hariKe, 'water');
      // ✅ UPDATE SUBMENU ICON CENTANG
      updateSubmenuLinkUI('water', hariKe);
    } else {
      showMessage('error', 'Gagal menyelesaikan Water Reminder', 3000,
        `waterContent${hariKe}`);
    }
  });
}

/********************************
 * Disable Water Setelah komplit *
 *********************************/
// Menonaktifkan konsumsi air after completion.
function disableWaterAfterCompletion(hariKe) {
  // disable radio
  document
    .querySelectorAll(`input[name="asupanAir${hariKe}"]`)
    .forEach(radio => radio.disabled = true);

  // disable tombol Simpan & Selesai
  const btnSimpan = document.getElementById(`btnSimpanWater${hariKe}`);
  const btnSelesai = document.getElementById(`btnSelesaiWater${hariKe}`);

  if (btnSimpan) btnSimpan.disabled = true;
  if (btnSelesai) btnSelesai.disabled = true;
}

/***************************************************
 * FUNGSI HELPER UNTUK CLEANUP SCRIPT
 * @param {object} script - Objek script DOM
 * @param {string} callbackName - Nama callback
 ***************************************************/
// Memproses clean up script dengan memanggil script.parentNode.removeChild().
function cleanUpScript(script, callbackName) {
  try {
    if (script && script.parentNode) {
      script.parentNode.removeChild(script);
    }
    if (callbackName && window[callbackName]) {
      delete window[callbackName];
    }
  } catch (e) {
    console.error('Error cleanup script:', e);
  }
}

/***************************************************
 * TANDAI SUBMENU SELESAI (GENERIC & REUSABLE)
 * @param {number} hariKe - Nomor hari
 * @param {string} submenuKeyword - Kata kunci submenu
 *   Contoh: 'Water Reminder','Materi', 'Meal Plan', 'Workout'
 ***************************************************/
// Memperbarui icon.className saat memproses tandai submenu selesai.
function tandaiSubmenuSelesai(hariKe, submenuKeyword) {
  if (!hariKe || !submenuKeyword) return;
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ item => {
    const text = item.textContent || '';
    // Cocokkan submenu + hari
    if (
      text.includes(submenuKeyword) &&
      text.includes(`Hari ${hariKe}`)
    ) {
      // Tebalkan teks menu
      // item.style.fontWeight = 'bold';

      // Cegah duplikasi icon
      if (!item.querySelector('.submenu-done')) {

        const icon = document.createElement('span');
        icon.className = 'submenu-done';
        icon.setAttribute('aria-label', 'Selesai');
        icon.setAttribute('title', 'Selesai');

        icon.innerHTML = '✓';

        // Styling icon lingkaran kecil
        icon.style.display = 'inline-flex';
        icon.style.alignItems = 'center';
        icon.style.justifyContent = 'center';
        icon.style.width = '14px';
        icon.style.height = '14px';
        icon.style.borderRadius = '50%';
        icon.style.border = '1.5px solid #2ecc71';
        icon.style.color = '#2ecc71';
        icon.style.fontSize = '10px';
        icon.style.marginLeft = '2px'; // '6px';
        icon.style.lineHeight = '1';

        item.appendChild(icon);
      }
    }
  });
}

/***************************************************
 * AMBIL CONTAINER SUBMENU BERDASARKAN HARI
 * @param {number} hariKe - Nomor hari
 * @param {string} prefix - Prefix container
 ***************************************************/
// Mengambil submenu container.
function getSubmenuContainer(hariKe, prefix) {
  if (!prefix) return null;
  return hariKe != null ?
    document.getElementById(prefix + hariKe) :
    document.getElementById(prefix);
}

/***************************************************
 * ENABLE / DISABLE SEMUA KOMPONEN DI SUBMENU
 * @param {number} hariKe - Nomor hari
 * @param {string} containerPrefix - Prefix container
 * @param {boolean} disabled - Apakah disabled (default: true)
 ***************************************************/
// Mengatur submenu disabled.
function setSubmenuDisabled(hariKe, containerPrefix, disabled = true) {
  const container = getSubmenuContainer(hariKe, containerPrefix);
  if (!container) return;

  container.querySelectorAll(
    'button, input, select, textarea, a'
  ).forEach(el => {
    if ('disabled' in el) el.disabled = disabled;
    el.style.pointerEvents = disabled ? 'none' : '';
    el.style.opacity = disabled ? '0.6' : '';
  });
}

/***********************************************
 * SETUP RADIO BUTTONS UNTUK WATER REMINDER
 * @param {number} hariKe - Nomor hari
 ***********************************************/
// Memperbarui btnSimpan.disabled saat memproses setup konsumsi air radio buttons.
function setupWaterRadioButtons(hariKe) {
  const radioName = 'asupanAir' + hariKe;
  const radios = document.querySelectorAll(`input[name="${radioName}"]`);

  radios.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ radio => {
    // Memproses perubahan pilihan atau nilai.
    radio.onchange = function() {
      console.log(`📻 Radio berubah hari ${hariKe}: ${this.value}`);

      // Aktifkan tombol Simpan
      const btnSimpan = document.getElementById('btnSimpanWater' + hariKe);
      if (btnSimpan) {
        btnSimpan.disabled = false;
        btnSimpan.classList.remove('btn-outline-success');
        btnSimpan.classList.add('btn-primary');
        btnSimpan.innerHTML = '<i class="fas fa-save"></i> Simpan';
      }
    };
  });
}

/*****************************************
 * CEK STATUS WATER REMINDER
 * @param {number} hariKe - Nomor hari
 *****************************************/
// Memeriksa konsumsi air status.
function checkWaterStatus(hariKe) {
  const saved = localStorage.getItem('water_saved_hari_' + hariKe);
  const btnSelesai = document.getElementById('btnSelesaiWater' + hariKe);

  if (btnSelesai && saved === 'true') {
    btnSelesai.disabled = false;
    btnSelesai.classList.remove('btn-secondary');
    btnSelesai.classList.add('btn-secondary');
  }
}

/*****************************************
 * LOAD DATA YANG SUDAH DISIMPAN
 * @param {number} hariKe - Nomor hari
 *****************************************/
// Memuat konsumsi air reminder data.
function loadWaterReminderData(hariKe) {
  console.log(`💾 Load water data hari ${hariKe}`);

  // Cek dari localStorage
  const saved = localStorage.getItem(`water_hari_${hariKe}_saved`);
  const completed = localStorage.getItem(`water_hari_${hariKe}_completed`);
  const asupanAir = localStorage.getItem(`water_hari_${hariKe}_asupan`);

  // Jika sudah selesai
  if (completed === 'true') {
    const btnSimpan = document.getElementById('btnSimpanWater' + hariKe);
    const btnSelesai = document.getElementById('btnSelesaiWater' + hariKe);
    const statusDiv = document.getElementById('waterStatus' + hariKe);

    if (btnSimpan) {
      btnSimpan.disabled = true;
      btnSimpan.innerHTML = '<i class="fas fa-check"></i> Simpan';
      btnSimpan.classList.remove('btn-primary');
      btnSimpan.classList.add('btn-primary');
    }

    if (btnSelesai) {
      btnSelesai.disabled = true;
      btnSelesai.innerHTML = '<i class="fas fa-check"></i> Selesai Asupan Air';
      btnSelesai.classList.remove('btn-secondary');
      btnSelesai.classList.add('btn-secondary');
    }

    if (statusDiv) {
      statusDiv.innerHTML = `
                <div class="alert alert-success alert-sm p-2 mb-0">
                    <i class="fas fa-check-circle"></i> 
                    Water reminder sudah selesai
                </div>
            `;
    }
    // Update menu icon
    updateWaterMenuIcon(hariKe);
    return;
  }

  // Jika sudah disimpan tapi belum selesai
  if (saved === 'true' && asupanAir) {
    const btnSimpan = document.getElementById('btnSimpanWater' + hariKe);
    const btnSelesai = document.getElementById('btnSelesaiWater' + hariKe);
    const statusDiv = document.getElementById('waterStatus' + hariKe);

    if (btnSimpan) {
      btnSimpan.disabled = true;
      btnSimpan.innerHTML = '<i class="fas fa-check"></i> Simpan';
      btnSimpan.classList.remove('btn-primary');
      btnSimpan.classList.add('btn-primary');
    }

    if (btnSelesai) {
      btnSelesai.disabled = false;
      btnSelesai.classList.remove('btn-secondary');
      btnSelesai.classList.add('btn-secondary');
    }

    // Set radio button yang sebelumnya dipilih
    const radioName = 'asupanAir' + hariKe;
    const radioToSelect = document.querySelector(
      `input[name="${radioName}"][value="${asupanAir}"]`);
    if (radioToSelect) {
      radioToSelect.checked = true;
    }

    if (statusDiv) {
      statusDiv.innerHTML = `
                <div class="alert alert-info alert-sm p-2 mb-0">
                    <i class="fas fa-info-circle"></i> 
                    Pilihan sebelumnya: <strong>${asupanAir}</strong>
                </div>
            `;
    }
  }
}

/*************************
 * LOCK WATER REMINDER UI *
 **************************/
// Mengunci konsumsi air reminder UI.
function lockWaterReminderUI(hariKe) {

  // Disable radio button
  document
    .querySelectorAll(`input[name="airputihRadioBtn${hariKe}"]`)
    .forEach(radio => radio.disabled = true);

  // Disable tombol Simpan
  const btnSimpan = document.getElementById(`btnSimpanAir${hariKe}`);
  if (btnSimpan) btnSimpan.disabled = true;

  // Disable tombol Selesai
  const btnSelesai = document.getElementById(`btnSelesaiAir${hariKe}`);
  if (btnSelesai) btnSelesai.disabled = true;
  console.log(`🔒 Water Reminder hari ${hariKe} terkunci`);
}

// Fungsi untuk update icon di menu
// Memperbarui konsumsi air menu icon.
function updateWaterMenuIcon(hariKe) {
  console.log('🎯 Update menu icon untuk water hari', hariKe);

  // Cari menu item untuk water hari ini
  const menuItem = document.querySelector(`[onclick*="waterReminder(${hariKe})"]`);

  if (menuItem) {
    // Hapus badge lama jika ada
    const oldBadges = menuItem.querySelectorAll('.badge');
    oldBadges.forEach(badge => badge.remove());

    // Tambah badge centang hijau
    const checkBadge = document.createElement('span');
    checkBadge.className = 'badge bg-success ms-2';
    checkBadge.innerHTML = '<i class="fas fa-check"></i>';
    checkBadge.title = 'Selesai Asupan';
    menuItem.appendChild(checkBadge);

    console.log('✅ Centang ditambahkan di menu');
  }
}

/***************************************************
 * UPDATE PROGRESS COUNTER DI DASHBOARD
 * @param {string} type - Jenis progress ('water', 'meal', 'workout', dll)
 * @param {number} hariKe - Nomor hari
 ***************************************************/
// Memperbarui progres counter.
function updateProgressCounter(type, hariKe) {
  // Implementasi sesuai kebutuhan dashboard Anda
  console.log(`📊 Progress ${type} hari ${hariKe} diupdate`);

  // Contoh: Update counter di suatu element
  const counterElement = document.getElementById('progressCounter');
  if (counterElement) {
    // Logika update counter
  }
}

/***************************************************
 * GET HARI AKTIF
 * @returns {number} - Nomor hari aktif
 ***************************************************/
// Mengambil hari aktif.
function getHariAktif() {
  // Cek dari URL
  const urlParams = new URLSearchParams(window.location.search);
  const hariFromUrl = urlParams.get('hari');

  // Cek dari localStorage
  const hariFromStorage = localStorage.getItem('currentDay');

  // Cek dari menu aktif
  const activeMenu = document.querySelector('.menu-item.active');
  let hariFromMenu = 1;
  if (activeMenu && activeMenu.textContent) {
    const match = activeMenu.textContent.match(/Hari\s*(\d+)/i);
    if (match) hariFromMenu = parseInt(match[1]);
  }

  const hariKe = hariFromUrl || hariFromStorage || hariFromMenu || 1;
  return parseInt(hariKe);
}

/***************************************
 * UPDATE PROGRESS TRACKER UNTUK MODUL
 * @param {number} modul - Nomor modul
 * @param {string} type - Jenis progress ('water_saved', 'water_completed', dll)
 * @param {number} hariKe - Nomor hari
 ****************************************/
// Memperbarui modul progres.
function updateModulProgress(modul, type, hariKe) {
  console.log(`📊 Update progress M${modul}: ${type} hari ${hariKe}`);

  // Key untuk localStorage
  const progressKey = `modul_${modul}_progress`;

  // Load progress yang ada
  let progress = JSON.parse(localStorage.getItem(progressKey) || '{}');

  // Update berdasarkan type
  if (type === 'water_saved') {
    progress.water_saved = progress.water_saved || [];
    if (!progress.water_saved.includes(hariKe)) {
      progress.water_saved.push(hariKe);
    }
  } else if (type === 'water_completed') {
    progress.water_completed = progress.water_completed || [];
    if (!progress.water_completed.includes(hariKe)) {
      progress.water_completed.push(hariKe);
    }
  }

  // Simpan kembali
  localStorage.setItem(progressKey, JSON.stringify(progress));

  // Update UI jika ada progress bar
  updateModulProgressUI(modul, progress);
}

/***************************************
 * UPDATE PROGRESS UI UNTUK MODUL
 * @param {number} modul - Nomor modul
 * @param {object} progress - Data progress
 ****************************************/
// Memperbarui modul progres UI.
function updateModulProgressUI(modul, progress) {
  // Cari progress bar untuk modul ini
  const progressBarId = `progressBarModul${modul}`;
  const progressBar = document.getElementById(progressBarId);

  if (progressBar) {
    // Hitung persentase progress
    const totalHari = 10; // Asumsi 10 hari per modul
    const completed = progress.water_completed ? progress.water_completed.length : 0;
    const percentage = Math.round((completed / totalHari) * 100);

    // Update progress bar
    progressBar.style.width = `${percentage}%`;
    progressBar.setAttribute('aria-valuenow', percentage);
    progressBar.textContent = `${percentage}%`;

    // Update label
    const progressLabel = document.getElementById(`progressLabelModul${modul}`);
    if (progressLabel) {
      progressLabel.textContent = `Progress: ${completed}/${totalHari} hari`;
    }
  }
}

/***************************************
 * LOAD SAVED DATA UNTUK MODUL
 * @param {number} modul - Nomor modul
 * @param {number} hariKe - Nomor hari
 ****************************************/
// Memuat saved konsumsi air data modul.
function loadSavedWaterDataModul(modul, hariKe) {
  console.log(`💾 Load saved water data M${modul}D${hariKe}`);

  const prefix = `M${modul}D${hariKe}`;

  // 1. Load pilihan asupan air
  const storageKey = `water_M${modul}_D${hariKe}_asupan`;
  const savedAsupan = localStorage.getItem(storageKey);

  if (savedAsupan) {
    const radioName = `asupanAir${prefix}`;
    const radioToSelect = document.querySelector(
      `input[name="${radioName}"][value="${savedAsupan}"]`);

    if (radioToSelect) {
      radioToSelect.checked = true;
      console.log(`✅ Pilihan asupan direstore M${modul}D${hariKe}:`, savedAsupan);
    }
  }

  // 2. Load status saved
  const savedKey = `water_M${modul}_D${hariKe}_saved`;
  const isSaved = localStorage.getItem(savedKey) === 'true';

  if (isSaved) {
    const btnSimpanId = `btnSimpanWater${prefix}`;
    const btnSimpan = document.getElementById(btnSimpanId);

    if (btnSimpan) {
      btnSimpan.disabled = true;
      btnSimpan.innerHTML = '<i class="fas fa-check"></i> Tersimpan';
      btnSimpan.className = btnSimpan.className.replace('btn-primary', 'btn-outline-success');
    }

    // Aktifkan tombol selesai
    const btnSelesaiId = `btnSelesaiWater${prefix}`;
    const btnSelesai = document.getElementById(btnSelesaiId);
    if (btnSelesai) {
      btnSelesai.disabled = false;
      btnSelesai.className = btnSelesai.className.replace('btn-secondary', 'btn-secondary');
    }
  }

  // 3. Load status completed
  const completedKey = `water_M${modul}_D${hariKe}_completed`;
  const isCompleted = localStorage.getItem(completedKey) === 'true';

  if (isCompleted) {
    // Jika sudah selesai, disable semua
    const btnSimpanId = `btnSimpanWater${prefix}`;
    const btnSelesaiId = `btnSelesaiWater${prefix}`;

    const btnSimpan = document.getElementById(btnSimpanId);
    const btnSelesai = document.getElementById(btnSelesaiId);

    if (btnSimpan) {
      btnSimpan.disabled = true;
      btnSimpan.innerHTML = '<i class="fas fa-check"></i> Simpan';
    }

    if (btnSelesai) {
      btnSelesai.disabled = true;
      btnSelesai.innerHTML = '<i class="fas fa-check"></i> Selesai Asupan Air';
      btnSelesai.className = btnSelesai.className.replace('btn-secondary', 'btn-secondary');
    }

    // Update status display
    const statusDivId = `waterStatus${prefix}`;
    const statusDiv = document.getElementById(statusDivId);
    if (statusDiv) {
      statusDiv.innerHTML = `
        <div class="alert alert-success alert-sm p-2 mb-0">
          <i class="fas fa-check-circle"></i> 
          <strong>Water reminder sudah selesai</strong>
          <br><small>Modul ${modul}, Hari ${hariKe}</small>
        </div>
      `;
    }

    // Update menu icon
    updateWaterMenuIconModul(modul, hariKe);
  }
}

/***************************************
 * UPDATE MENU ICON UNTUK MODUL
 * @param {number} modul - Nomor modul
 * @param {number} hariKe - Nomor hari
 ****************************************/
// Memperbarui konsumsi air menu icon modul.
function updateWaterMenuIconModul(modul, hariKe) {
  console.log(`🎯 Update menu icon M${modul}D${hariKe}`);

  const prefix = `M${modul}D${hariKe}`;

  // Cari menu item
  const menuSelectors = [
    `a[onclick*="waterReminderModul(${modul}, ${hariKe})"]`,
    `a[data-target*="waterContent${prefix}"]`,
    `#waterMenuItem${prefix}`,
    `.menu-item[data-modul="${modul}"][data-hari="${hariKe}"][data-type="water"]`
  ];

  let menuItem = null;
  for (const selector of menuSelectors) {
    menuItem = document.querySelector(selector);
    if (menuItem) break;
  }

  if (menuItem) {
    // Hapus badge lama
    const oldBadges = menuItem.querySelectorAll('.badge');
    oldBadges.forEach(badge => badge.remove());

    // Tambah badge centang
    const checkBadge = document.createElement('span');
    checkBadge.className = 'badge bg-success ms-2';
    checkBadge.innerHTML = '<i class="fas fa-check"></i>';
    checkBadge.title = `Water reminder selesai - Modul ${modul}, Hari ${hariKe}`;
    menuItem.appendChild(checkBadge);

    console.log(`✅ Centang ditambahkan di menu M${modul}D${hariKe}`);
  }
}

/***************************************
 * CHECK STATUS UNTUK MODUL
 * @param {number} modul - Nomor modul
 * @param {number} hariKe - Nomor hari
 ****************************************/
// Memeriksa konsumsi air status modul.
function checkWaterStatusModul(modul, hariKe) {
  const prefix = `M${modul}D${hariKe}`;
  const savedKey = `water_M${modul}_D${hariKe}_saved`;
  const isSaved = localStorage.getItem(savedKey) === 'true';

  const btnSelesaiId = `btnSelesaiWater${prefix}`;
  const btnSelesai = document.getElementById(btnSelesaiId);

  if (btnSelesai && isSaved) {
    btnSelesai.disabled = false;
    btnSelesai.className = btnSelesai.className.replace('btn-secondary', 'btn-secondary');
    return true;
  }

  return false;
}

/**********************************************
 * RESET WATER REMINDER UNTUK MODUL (TESTING)
 * @param {number} modul - Nomor modul
 * @param {number} hariKe - Nomor hari
 **********************************************/
// Mengatur ulang konsumsi air reminder modul.
function resetWaterReminderModul(modul, hariKe) {
  if (!confirm(`Reset Water Reminder Modul ${modul}, Hari ${hariKe}?`)) return;

  const prefix = `M${modul}D${hariKe}`;

  // Hapus dari localStorage
  localStorage.removeItem(`water_M${modul}_D${hariKe}_asupan`);
  localStorage.removeItem(`water_M${modul}_D${hariKe}_saved`);
  localStorage.removeItem(`water_M${modul}_D${hariKe}_completed`);

  // Reset progress tracker
  const progressKey = `modul_${modul}_progress`;
  let progress = JSON.parse(localStorage.getItem(progressKey) || '{}');

  if (progress.water_saved) {
    progress.water_saved = progress.water_saved.filter(day => day !== hariKe);
  }

  if (progress.water_completed) {
    progress.water_completed = progress.water_completed.filter(day => day !== hariKe);
  }

  localStorage.setItem(progressKey, JSON.stringify(progress));

  // Reset tombol
  const btnSimpanId = `btnSimpanWater${prefix}`;
  const btnSelesaiId = `btnSelesaiWater${prefix}`;

  const btnSimpan = document.getElementById(btnSimpanId);
  const btnSelesai = document.getElementById(btnSelesaiId);

  if (btnSimpan) {
    btnSimpan.disabled = false;
    btnSimpan.innerHTML = '<i class="fas fa-save"></i> Simpan';
    btnSimpan.className = btnSimpan.className.replace('btn-outline-success', 'btn-primary');
  }

  if (btnSelesai) {
    btnSelesai.disabled = true;
    btnSelesai.innerHTML = '<i class="fa fa-check"></i> Selesai Asupan Air';
    btnSelesai.className = btnSelesai.className.replace('btn-secondary', 'btn-secondary');
  }

  // Reset radio buttons
  const radioName = `asupanAir${prefix}`;
  document.querySelectorAll(`input[name="${radioName}"]`).forEach(radio => {
    radio.checked = false;
  });

  // Reset status display
  const statusDivId = `waterStatus${prefix}`;
  const statusDiv = document.getElementById(statusDivId);
  if (statusDiv) {
    statusDiv.innerHTML = '';
  }

  // Reset menu icon
  updateWaterMenuIconModul(modul, hariKe); // Akan menghapus badge
  console.log(`🔄 Water reminder M${modul}D${hariKe} di-reset`);
}

/****************************************************
/* FUNGSI REUSABLE: Load Saved Water Reminder Data *
/****************************************************/
// Memuat saved konsumsi air reminder data.
function loadSavedWaterReminderData(hariKe) {
  console.log(`💧 Loading saved water data for day ${hariKe}`);

  const userId = localStorage.getItem('userId');
  const savedKey = userId ? `water_asupan_${userId}_${hariKe}` : `water_asupan_${hariKe}`;
  const savedAsupan = localStorage.getItem(savedKey);
  const savedStatus = userId ?
    localStorage.getItem(`water_status_${userId}_${hariKe}`) :
    localStorage.getItem(`water_status_${hariKe}`);

  if (savedAsupan) {
    // Set radio button yang sesuai
    const radioIdMap = {
      'Kurang dari 1 ltr': `kurang1Ltr${hariKe}`,
      '1 ltr': `pas1Ltr${hariKe}`,
      '2 ltr': `pas2Ltr${hariKe}`,
      'Lebih dari 2 ltr': `lebih2Ltr${hariKe}`
    };

    const radioId = radioIdMap[savedAsupan];
    if (radioId) {
      const radioBtn = document.getElementById(radioId);
      if (radioBtn) {
        radioBtn.checked = true;

        // Tampilkan label yang dipilih
        const selectedLabel = document.querySelector(`label[for="${radioId}"]`);
        if (selectedLabel) {
          selectedLabel.style.backgroundColor = '#e8f4fd';
          selectedLabel.style.fontWeight = '500';
        }

        // Jika sudah disimpan, disable radio buttons
        const savedFlagKey = userId ? `water_saved_${userId}_${hariKe}` :
          `water_saved_${hariKe}`;
        if (localStorage.getItem(savedFlagKey)) {
          disableWaterRadioButtons(hariKe);
        }
      }
    }
  }

  // Jika sudah selesai, apply completion UI
  if (savedStatus === 'completed') {
    updateWaterReminderCompletionUI(hariKe);
    disableAllWaterButtons(hariKe);
  }
}

/**************************
/* Water Reminder Actions *
/**************************/
// Memperbarui konsumsi air save UI.
function updateWaterSaveUI(hariKe, asupanAir) {
  // Tampilkan info saved
  const savedInfo = document.getElementById(`waterSavedInfo${hariKe}`);
  const selectedText = document.getElementById(`waterSelectedText${hariKe}`);

  // Update tombol simpan
  const simpanBtn = document.getElementById(`btnSimpanWater${hariKe}`);
  if (simpanBtn) {
    simpanBtn.innerHTML = '<i class="fas fa-check"></i> Simpan';
    simpanBtn.disabled = true;
    simpanBtn.classList.remove('btn-primary');
    simpanBtn.classList.add('btn-primary');
    simpanBtn.style.opacity = '0.8';
  }
}

// Menonaktifkan konsumsi air radio buttons.
function disableWaterRadioButtons(hariKe) {
  const container = document.getElementById('waterContent' + hariKe);
  if (!container) return;

  const radios = container.querySelectorAll('input[type="radio"]');
  radios.forEach(radio => {
    radio.disabled = true;
  });
}

/*****************************
 * Non Aktifkan Water Button *
 *****************************/
// Menonaktifkan semua konsumsi air buttons.
function disableAllWaterButtons(hariKe) {
  const btnSimpan = document.getElementById('btnSimpanWater' + hariKe);
  const btnSelesai = document.getElementById('btnSelesaiWater' + hariKe);

  if (btnSimpan) btnSimpan.disabled = true;
  if (btnSelesai) btnSelesai.disabled = true;
}

/****************************************************
/* FUNGSI UTAMA: Initialize Water Reminder Forms *
/****************************************************/
// Menyiapkan semua konsumsi air reminder forms.
function initializeAllWaterReminderForms() {
  console.log('🚀 Initializing all water reminder forms...');

  // Generate form untuk semua hari (1-10)
  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    // Cari container untuk hari ini
    const containerId = `airputihRadioBtn${hariKe > 1 ? hariKe : ''}`;
    const container = document.getElementById(containerId);

    if (container) {
      // Generate form jika container ditemukan
      generateWaterReminderForm(hariKe, containerId);
    } else {
      console.log(`⚠️ Water container not found for day ${hariKe}: ${containerId}`);
    }
  }

  console.log('✅ All water reminder forms initialized');
}

/*****************************************
/* CSS STYLING UNTUK WATER REMINDER FORM *
/*****************************************/
// Menambahkan konsumsi air reminder styles.
function addWaterReminderStyles() {
  const styleId = 'water-reminder-styles';

  // Hapus style lama jika ada
  const oldStyle = document.getElementById(styleId);
  if (oldStyle) oldStyle.remove();

  // Tambahkan style baru
  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
        .water-reminder-form {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .water-form-header h6 {
            color: #000000;
            padding-bottom: 5px;
        }
        
        .water-option-label {
            cursor: pointer;
            transition: all 0.2s ease;
            border-left: none !important;
        }
        
        .water-option-label:hover {
            background-color: #f8f9fa;
        }
        
        .input-group:has(.water-radio:checked) .water-option-label {
            background-color: #e8f4fd !important;
            font-weight: 500 !important;
            color: #0a58ca;
        }
        
        .input-group-text:has(.water-radio:disabled) {
            background-color: #e9ecef;
            opacity: 0.6;
        }
        
        .water-actions {
            border-top: 1px solid #dee2e6;
            padding-top: 15px;
        }
        
        .water-saved-info .alert {
            border-radius: 8px;
            border: 1px solid #d1e7dd;
        }
        
        /* Responsive styles for mobile */
        @media (max-width: 768px) {
            .water-reminder-form {
                padding: 10px;
            }
            
            .water-actions .d-flex {
                flex-direction: row !important;
                flex-wrap: nowrap !important;
                gap: 10px;
            }
            
            .water-actions .btn {
                flex: 1 1 0px;
                font-size: 13px;
                padding: 8px 5px;
            }
        }
    `;

  document.head.appendChild(style);
  console.log('🎨 Water reminder styles added');
}

/******************************************
 * AUTO-LOCK WATER (USER LAMA / READ-ONLY) *
 ******************************************/
// Menampilkan konsumsi air reminder formulir.
function showWaterReminderForm(hariKe) {
  console.log(`💧 Showing water reminder form for day ${hariKe}`);

  // Tampilkan submenu
  showSubmenu(`waterContent${hariKe}`);

  const containerId = `airputihRadioBtn${hariKe > 1 ? hariKe : ''}`;
  const container = document.getElementById(containerId);

  if (!container) {
    console.error('❌ Water container tidak ditemukan:', containerId);
    return;
  }

  // Generate form jika belum ada
  if (container.innerHTML.trim() === '') {
    generateWaterReminderForm(hariKe, containerId);
  }

  // Load data tersimpan
  setTimeout(() => {
    loadSavedWaterReminderData(hariKe);
  }, 200);

  // 🔒 AUTO LOCK JIKA USER LAMA (WATER SUDAH OK)
  setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
    if (
      window.userProgress &&
      window.userProgress[`waterHari${hariKe}`] === true
    ) {
      console.log('🔒 Water Reminder hari', hariKe, 'READ ONLY');
      disableWaterAfterCompletion(hariKe);
    }
  }, 300);
}


/******************************
 * Inisialisasi Form Istirahat *
 *******************************/
// Menyiapkan istirahat forms.
function initializeIstirahatForms() {
  console.log('🔧 Initializing istirahat forms for all days...');
  const userId = localStorage.getItem("userId");
  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    const containerId = hariKe === 1 ? 'istirahatBtn' : `istirahatBtn${hariKe}`;
    const radioIstirahat = document.getElementById(containerId);

    if (!radioIstirahat) {
      console.warn(
        `⚠️ Container istirahat untuk hari ${hariKe} tidak ditemukan: ${containerId}`);
      continue;
    }
    // Cek apakah form sudah ada (hindari duplikasi)
    if (radioIstirahat.querySelector(`#mulaiIstirahat${hariKe}`)) {
      console.log(`✅ Form istirahat hari ${hariKe} sudah ada`);
      continue;
    }
    const wrapper = document.createElement("div");
    wrapper.className = "mb-1";
    wrapper.innerHTML = `  
      <h6><b>WAKTU ISTIRAHAT</b></h6>
      <b>Mulai Istirahat Jam</b>
      <div class="input-group mb-3">
        <input class="form-control" type="time" id="mulaiIstirahat${hariKe}">
      </div>

      <b>Berapa Jam Istirahat</b>
      <div class="input-group mb-3">
        <div class="input-group-text"> 
          <input type="radio" name="istirahatHari${hariKe}" value="Kurang dari 6 jam">
        </div>
        <input type="text" class="form-control" value="Kurang dari 6 jam per malam" readonly>
      </div>  
      
      <div class="input-group mb-3">
        <div class="input-group-text">
          <input type="radio" name="istirahatHari${hariKe}" value="6 - 8 jam">
        </div>
        <input type="text" class="form-control" value="6 - 8 jam per malam" readonly>
      </div>  
      
      <div class="input-group mb-3">
        <div class="input-group-text">
          <input type="radio" name="istirahatHari${hariKe}" value="Lebih dari 8 jam">
        </div>
        <input type="text" class="form-control" value="Lebih dari 8 jam per malam" readonly>
      </div>  

      <div class="container p-0">
        <button type="button" class="btn btn-primary btn-sm" id="btnSimpanIstirahat${hariKe}">
          Simpan
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="btnSelesaiIstirahat${hariKe}" disabled>
          Selesai Istirahat
        </button>
      </div>
    `;

    radioIstirahat.appendChild(wrapper);
    const btnSimpan = document.getElementById(`btnSimpanIstirahat${hariKe}`);
    const btnSelesai = document.getElementById(`btnSelesaiIstirahat${hariKe}`);

    // SIMPAN ISTIRAHAT
    btnSimpan.addEventListener("click", /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
      const jamMulai = document.getElementById(`mulaiIstirahat${hariKe}`).value;
      const radioChecked = document.querySelector(
        `input[name="istirahatHari${hariKe}"]:checked`);
      if (!jamMulai || !radioChecked) {
        showMessage('info', 'Lengkapi jam dan pilih durasi istirahat', 3000,
          `istirahatContent${hariKe}`);
        return;
      }

      kirimKeServer({
        action: "updateIstirahat",
        userId,
        hariKe,
        jamMulai,
        kualitas: radioChecked.value
      }, function(result) {
        // Handle both "OK" string and JSON {success: true}
        if ((typeof result === 'string' && result === "OK") || (result && result
            .success)) {
          btnSelesai.disabled = false;
          showMessage('success', 'Istirahat hari tersimpan', 3000,
            `istirahatContent${hariKe}`);
        }
      });
    });

    // SELESAI ISTIRAHAT
    btnSelesai.addEventListener("click", /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
      kirimKeServer({
        action: "completeIstirahat",
        userId,
        hariKe
      }, function(result) {
        // Handle both "OK" string and JSON {success: true}
        if ((typeof result === 'string' && result === "OK") || (result && result
            .success)) {
          wrapper.querySelectorAll("input").forEach(el => {
            el.disabled = true;
            el.style.cursor = "not-allowed";
          });
          showMessage('success', 'Istirahat selesai', 3000,
            `istirahatContent${hariKe}`);
          btnSimpan.disabled = true;
          btnSelesai.disabled = true;
          btnSimpan.style.cursor = "not-allowed";
          btnSelesai.style.cursor = "not-allowed";
          updateSubmenuLinkUI("istirahat", hariKe);
        }
      });
    });
    console.log(`✅ Form istirahat hari ${hariKe} dibuat`);
  }
}

/****************************
 * Inisialisasi Form Tracking *
 *****************************/
// Menyiapkan pemantauan forms.
function initializeTrackingForms() {
  console.log('🔧 Initializing tracking forms for all days...');
  const userId = localStorage.getItem("userId");
  for (let hariKe = 1; hariKe <= 10; hariKe++) {
    const containerId = hariKe === 1 ? 'kondisiTubuh' : `kondisiTubuh${hariKe}`;
    const inputKondisiTubuh = document.getElementById(containerId);

    if (!inputKondisiTubuh) {
      console.warn(
        `⚠️ Container tracking untuk hari ${hariKe} tidak ditemukan: ${containerId}`);
      continue;
    }

    // Cek apakah form sudah ada
    if (inputKondisiTubuh.querySelector(`#jenisKelamin${hariKe}`)) {
      console.log(`✅ Form tracking hari ${hariKe} sudah ada`);
      continue;
    }
    const wrapper = document.createElement("div");
    wrapper.className = "mb-1";
    wrapper.innerHTML = `  
      <!-- Pilih Jenis Kelamin -->
      <div class="input-group mt-3 mb-3">  
        <div class="input-group-text">
          <i class="fas fa-venus-mars"></i> 
        </div>
        <select class="form-select" id="jenisKelamin${hariKe}" required>
          <option value="">Pilihan Jenis Kelamin...</option>
          <option value="Pria">Pria</option>
          <option value="Wanita">Wanita</option>
        </select>
      </div> 

      <!-- Input Data Umur -->
      <div class="input-group mb-3">
        <div class="input-group-text">
          <i class="fas fa-user-alt" style="padding-left: 2px; padding-right:3px;"></i>
        </div>
        <input type="number" class="form-control" id="usia${hariKe}" placeholder="Input Usia Anda" min="18" max="80" required>
      </div>  
                    
      <!-- Input Berat Badan -->
      <div class="input-group mb-3">
        <div class="input-group-text">
          <i class="fas fa-weight" style="padding-left: 2px; padding-right:3px;"></i>
        </div>
        <input type="number" class="form-control" id="beratBadan${hariKe}" placeholder="Input Berat badan (kg)" min="40" max="150" required>
      </div>  

      <!-- Input Tinggi Badan -->
      <div class="input-group mb-3">
        <div class="input-group-text">
          <i class="fas fa-ruler-vertical" style="padding-left: 5px; padding-right: 6px;"></i>
        </div>
        <input type="number" class="form-control" id="tinggiBadan${hariKe}" placeholder="Input Tinggi badan (cm)" min="100" max="190" required>
      </div>  
                    
      <!-- Input Lingkar Pinggang -->
      <div class="input-group mb-3">
        <div class="input-group-text">
          <i class="fas fa-ribbon"> </i>
        </div>
        <select class="form-select" id="lingkarPerut${hariKe}" style="max-width: 100%;" required>
          <option value="">Pilih Ukuran Celana/Lingkar Perut...</option>
          <option value="68">26 = Lingkar 68 cm</option>
          <option value="70">27 = Lingkar 70 cm</option>
          <option value="72">28 = Lingkar 72 cm</option>
          <option value="74">29 = Lingkar 74 cm</option>
          <option value="76">30 = Lingkar 76 cm</option>
          <option value="78">31 = Lingkar 78 cm</option>
          <option value="80">32 = Lingkar 80 cm</option>
          <option value="82">33 = Lingkar 82 cm</option>
          <option value="84">34 = Lingkar 84 cm</option>
          <option value="86">35 = Lingkar 86 cm</option>
          <option value="88">36 = Lingkar 88 cm</option>
          <option value="90">37 = Lingkar 90 cm</option>
          <option value="92">38 = Lingkar 92 cm</option>
          <option value="94">39 = Lingkar 94 cm</option>
          <option value="96">40 = Lingkar 96 cm</option>
          <option value="98">41 = Lingkar 98 cm</option>
          <option value="100">42 = Lingkar 100 cm</option> 
          <option value="102">43 = Lingkar 102 cm</option>
          <option value="104">44 = Lingkar 104 cm</option>
          <option value="106">45 = Lingkar 106 cm</option>
          <option value="108">46 = Lingkar 108 cm</option>
          <option value="110">47 = Lingkar 110 cm</option>
        </select>
      </div>

      <!-- Input Aktivitas Olahraga -->
      <div class="input-group mt-3 mb-3">
        <div class="input-group-text">
          <i class="fas fa-dumbbell"></i> 
        </div>
        <select class="form-select" id="aktivitasOlahraga${hariKe}" style="max-width: 100%;" required>
          <option value="">Pilihan Aktivitas Olahraga...</option>
          <option value="Sedikit/Tidak Olahraga">Sedikit/Tidak Olahraga</option>
          <option value="Olahraga ringan 1-3 hari/minggu">Olahraga ringan 1-3 hari/minggu</option>
          <option value="Olahraga moderat 3-5 hari/minggu">Olahraga moderat 3-5 hari/minggu</option>
          <option value="Olahraga berat 6-7 hari per minggu">Olahraga berat 6-7 hari/minggu</option>
          <option value="Olahraga sangat aktif + Kegiatan fisik">Olahraga aktif + Kegiatan fisik</option>           
        </select>
      </div>

      <div>
        <button type="button" class="btn btn-primary btn-sm" id="btnSimpanDataTracking${hariKe}">
          <i class="fa fa-pencil-square-o"></i> Simpan
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="btnSelesaiDataTracking${hariKe}" disabled>
          <i class="fa fa-check"></i> Selesai Tracking
        </button>
      </div>
    `;

    inputKondisiTubuh.appendChild(wrapper);
    const btnSimpan = document.getElementById(`btnSimpanDataTracking${hariKe}`);
    const btnSelesai = document.getElementById(`btnSelesaiDataTracking${hariKe}`);

    // SIMPAN DATA TRACKING
    btnSimpan.addEventListener("click", /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
      const jenisKelamin = document.getElementById(`jenisKelamin${hariKe}`)?.value || "";
      const usia = document.getElementById(`usia${hariKe}`)?.value || "";
      const tinggiBadan = document.getElementById(`tinggiBadan${hariKe}`)?.value || "";
      const beratBadan = document.getElementById(`beratBadan${hariKe}`)?.value || "";
      const lingkarPerut = document.getElementById(`lingkarPerut${hariKe}`)?.value || "";
      const aktivitasFisik = document.getElementById(`aktivitasOlahraga${hariKe}`)
        ?.value || "";

      console.log("📤 Data Tracking hari", hariKe, ":", {
        jenisKelamin,
        usia,
        tinggiBadan,
        beratBadan,
        lingkarPerut,
        aktivitasFisik
      });

      if (!jenisKelamin || !usia || !tinggiBadan || !beratBadan || !lingkarPerut || !
        aktivitasFisik) {
        showMessage('warning', 'Semua field harus diisi', 3000,
        `trackingContent${hariKe}`);
        return;
      }

      kirimKeServer({
        action: 'updateDataTracking',
        userId,
        hariKe,
        jenisKelamin,
        usia,
        tinggiBadan,
        beratBadan,
        lingkarPerut,
        aktivitasFisik
      }, function(result) {
        console.log("📥 Response Data Tracking:", result);
        // Handle both plain "OK" and JSON {"success": true} responses
        if (result === "OK" || (result && result.success)) {
          showMessage('success', 'Data tracking tersimpan', 3000,
            `trackingContent${hariKe}`);
          btnSelesai.disabled = false;
        } else {
          showMessage('error', 'Gagal menyimpan data', 3000,
            `trackingContent${hariKe}`);
        }
      });
    });

    // SELESAI DATA TRACKING
    btnSelesai.addEventListener("click", /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
      kirimKeServer({
        action: 'completeDataTracking',
        userId,
        hariKe
      }, function(result) {
        console.log("📥 Response Complete Tracking:", result);
        if (result.success) {
          disableButtonsAfterCompletion(hariKe, 'tracking');
          updateSubmenuLinkUI('tracking', hariKe);
          showMessage('success',
            `Data tracking hari ${getDayName(hariKe).toLowerCase()} selesai`, 3000,
            `trackingContent${hariKe}`);
        } else {
          showMessage('error', 'Gagal menyelesaikan Data Tracking', 3000,
            `trackingContent${hariKe}`);
        }
      });
    });
    console.log(`✅ Form tracking hari ${hariKe} dibuat`);
  }
}

/***********************
 * Selesai tanya Coach *
 ***********************/
// Memperbarui textarea.disabled saat memproses selesai tanya coach.
function selesaiTanyaCoach(hariKe) {
  console.log("✅ Selesai tanya coach hari", hariKe);

  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("userName");
  const userHP = localStorage.getItem("userHP");

  if (!userId) {
    showMessage('error', 'Silakan login terlebih dahulu', 3000, `tanyaContent${hariKe}`);
    return;
  }

  kirimKeServer({
    action: 'completeTanyaCoach',
    userId,
    userName,
    userHP,
    hariKe
  }, function(result) {
    console.log("📥 Response selesai tanya coach:", result);

    if (result.success) {
      updateSubmenuLinkUI('tanya', hariKe);
      disableButtonsAfterCompletion(hariKe, 'tanya');
      // Disable textarea dan tombol
      const textarea = document.getElementById(`pesanCoach${hariKe}`);
      if (textarea) textarea.disabled = true;

      const btnKirim = document.querySelector(
        `#tanyaContent${hariKe} button[onclick*="kirimPesanCoach"]`);
      if (btnKirim) btnKirim.disabled = true;

      const btnSelesai = document.getElementById(`btnSelesaiWA${hariKe}`);
      if (btnSelesai) btnSelesai.disabled = true;
      showMessage('success', 'Tanya coach hari ini selesai', 3000,
      `tanyaContent${hariKe}`);
    } else {
      showMessage('error', 'Gagal menyelesaikan tanya coach', 3000,
        `tanyaContent${hariKe}`);
    }
  });
}

/*************************************
 * Otomatis isi pesan WA di textarea *
 **************************************/
// Memperbarui namaUser saat memproses isi pesan bawaan coach.
function isiPesanDefaultCoach(hariKe) {
  console.log("✏️ Isi pesan otomatis Tanya Coach hari", hariKe);

  // Debug: Lihat semua isi localStorage
  console.log("📦 Isi localStorage:", Object.keys(localStorage).map(k =>
    `${k}: ${localStorage.getItem(k)}`));
  console.log("📦 Isi window.userProgress:", window.userProgress);

  // Cari container tanya coach untuk hari ini
  const container = document.getElementById(`tanyaContent${hariKe}`);
  if (!container) {
    console.log(`❌ Container tanyaContent${hariKe} tidak ditemukan`);
    return;
  }

  // Cari textarea di dalam container
  const textarea = container.querySelector('textarea');
  if (!textarea) {
    console.log(`❌ textarea di tanyaContent${hariKe} tidak ditemukan`);
    return;
  }

  // Jangan timpa jika user sudah mengetik
  if (textarea.value.trim() !== "") {
    console.log("⚠️ textarea sudah ada isi");
    return;
  }

  // AMBIL NAMA USER
  let namaUser = "Peserta Program";
  const namaLocal = localStorage.getItem("userName");
  if (namaLocal) {
    namaUser = namaLocal;
  }

  if (window.userProgress && window.userProgress.namaKonsumen) {
    namaUser = window.userProgress.namaKonsumen;
  }

  // AMBIL NOMOR WA USER - Cek semua kemungkinan!
  let nomorWA = "...........";
  const hpLocal = localStorage.getItem("userHP");
  if (hpLocal) {
    nomorWA = hpLocal;
    console.log("✅ Ditemukan userHP dari localStorage:", hpLocal);
  }

  // Cek semua kemungkinan field di window.userProgress
  if (window.userProgress) {
    if (window.userProgress.nomorHP) {
      nomorWA = window.userProgress.nomorHP;
      console.log("✅ Ditemukan nomorHP dari userProgress");
    } else if (window.userProgress.hp) {
      nomorWA = window.userProgress.hp;
      console.log("✅ Ditemukan hp dari userProgress");
    } else if (window.userProgress.telepon) {
      nomorWA = window.userProgress.telepon;
      console.log("✅ Ditemukan telepon dari userProgress");
    } else if (window.userProgress.noHP) {
      nomorWA = window.userProgress.noHP;
      console.log("✅ Ditemukan noHP dari userProgress");
    } else if (window.userProgress.userHP) {
      nomorWA = window.userProgress.userHP;
      console.log("✅ Ditemukan userHP dari userProgress");
    }
  }

  // NAMA HARI
  const namaHari = {
    1: "Pertama",
    2: "Kedua",
    3: "Ketiga",
    4: "Keempat",
    5: "Kelima",
    6: "Keenam",
    7: "Ketujuh",
    8: "Kedelapan",
    9: "Kesembilan",
    10: "Kesepuluh"
  };
  const hariText = namaHari[hariKe] || hariKe;

  // TEMPLATE PESAN WA
  textarea.value = `*Halo Coach* 👋
Saya *${namaUser}*
Peserta *Program FIT Challange*
Hari Program : *${hariKe} (${hariText})*

Saya ingin bertanya mengenai materi hari ini.

*Pertanyaan Saya:*
(Isi pertanyaan anda disini..............)

Mohon arahan dari Coach 🙏
----------------------------------------------
Balasan langsung ke Nomor WA Saya ini : ${nomorWA}`;

  console.log(`✅ Pesan default untuk hari ${hariKe} diisi, nomorWA: ${nomorWA}`);
}

/***************************
 * Kirim Pesan WA ke Coach *
 ***************************/
// Mengirim pesan coach.
function kirimPesanCoach(hariKe) {
  console.log("📤 Kirim pesan coach hari", hariKe);

  // Cari container tanya coach untuk hari ini
  const container = document.getElementById(`tanyaContent${hariKe}`);
  if (!container) {
    console.error(`❌ Container tanyaContent${hariKe} tidak ditemukan`);
    showMessage('error', 'Form pesan tidak ditemukan', 3000, `tanyaContent${hariKe}`);
    return;
  }

  // Cari textarea di dalam container
  const textarea = container.querySelector('textarea');
  if (!textarea) {
    console.error(`❌ Textarea di tanyaContent${hariKe} tidak ditemukan`);
    showMessage('error', 'Form pesan tidak ditemukan', 3000, `tanyaContent${hariKe}`);
    return;
  }

  const pesan = textarea.value;
  if (!pesan) {
    showMessage('info', 'Isi pesan terlebih dahulu', 3000, `tanyaContent${hariKe}`);
    return;
  }

  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');
  const userHP = localStorage.getItem('userHP');

  kirimKeServer({
    action: "kirimWaCoach",
    userId: userId,
    userName: userName,
    hariKe: hariKe,
    pesan: pesan,
    noKonsumen: userHP,
    noCoach: "08114499640"
  }, function(result) {
    console.log("📥 Response kirim WA:", result);

    if (result.success) {
      // Cari tombol Selesai WA di dalam container
      const btnSelesai = container.querySelector(`button[id*="SelesaiWA"]`) ||
        container.querySelector(`button[onclick*="selesaiTanyaCoach"]`);
      if (btnSelesai) btnSelesai.disabled = false;
      showMessage('success', 'Pesan untuk coach, berhasil terkirim', 3000,
        `tanyaContent${hariKe}`);
    }
  });
}

/*******************************
 * Kirim Data Ke Google (JSONP) *
 ********************************/
// Mengirim ke server.
function kirimKeServer(data, callback = null) {
  if (!data || !data.action) {
    console.error('❌ Data atau action tidak valid:', data);
    return;
  }

  // Buat callback unik (JSONP)
  const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  data.callback = callbackName;

  // Bangun query string
  const params = Object.keys(data)
    .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&');

  const script = document.createElement('script');
  script.src = `${URL_dbProgram }?${params}`;
  console.log('🚀 Mengirim request ke server:', script.src);
  // JSONP callback
  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function(response) {
    console.log('📥 Respon dari server:', response);
    if (typeof callback === 'function') {
      callback(response);
    }
    // Cleanup
    delete window[callbackName];
    document.body.removeChild(script);
  };

  // Error handling
  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function() {
    console.error('❌ Gagal terhubung ke server');
    if (typeof callback === 'function') {
      callback({
        status: 'error',
        message: 'Gagal terhubung ke server'
      });
    }
    delete window[callbackName];
    document.body.removeChild(script);
  };
  document.body.appendChild(script);
}

/*******************
 * Mengurai JSONP  *
 *******************/
// Menguraikan JSONP.
function parseJSONP(text) {
  if (!text) return null;
  const match = text.match(/\((.*)\)/);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch (e) {
    console.error('❌ Gagal parse JSONP:', e);
    return null;
  }
}

/*******************************************
 * Hard Block Modul via Bootstrap Collapse *
 *******************************************/
document.addEventListener('show.bs.collapse', function(e) {
  const collapseEl = e.target;
  // Cari header yang mengontrol collapse ini
  const header = document.querySelector(
    `[data-bs-target="#${collapseEl.id}"], [href="#${collapseEl.id}"]`
  );

  if (!header) return;
  const hariKe = parseInt(header.getAttribute('data-hari'), 10);
  // ⛔ BLOK MODUL HARI 1 JIKA PERKENALAN BELUM SELESAI
  if (
    hariKe === 1 &&
    window.userProgress &&
    window.userProgress.perkenalan !== true
  ) {
    e.preventDefault();
    e.stopImmediatePropagation();
    showMessage('warning', 'Silakan selesaikan Perkenalan terlebih dahulu', 3000,
      `perkenalanContent${hariKe}`);
    console.warn(`⛔ Bootstrap collapse Hari ${hariKe} diblok TOTAL`);
  }
}, true);

// **********************************
// ***** KUMPULAN FUNGSI BANTU ******
/************************************

/*************************
* Helper untuk nama hari *
**************************/
// Mengambil hari nama.
function getDayName(hariKe) {
  const dayNames = {
    1: 'Pertama',
    2: 'Kedua',
    3: 'Ketiga',
    4: 'Keempat',
    5: 'Kelima',
    6: 'Keenam',
    7: 'Ketujuh',
    8: 'Kedelapan',
    9: 'Kesembilan',
    10: 'Kesepuluh'
  };
  return dayNames[hariKe] || `ke-${hariKe}`;
}

/***************************************************************************
 * Fungsi universal untuk menampilkan pesan
 * @param {string} type - Tipe pesan: 'success', 'error', 'warning', 'info'
 * @param {string} message - Pesan yang akan ditampilkan
 * @param {number} duration - Durasi tampil (ms)
 * @param {string} targetId - ID target untuk menampilkan pesan (opsional)
 **************************************************************************/
// Menampilkan pesan.
function showMessage(type, message, duration = 3000, targetId = null) {
  console.log('📢 showMessage called:', {
    type,
    message,
    duration,
    targetId
  });

  // Konfigurasi tipe pesan
  const typeConfig = {
    success: {
      cssClass: 'notification-success',
      icon: 'fas fa-check-circle'
    },
    error: {
      cssClass: 'notification-error',
      icon: 'fas fa-times-circle'
    },
    warning: {
      cssClass: 'notification-warning',
      icon: 'fas fa-exclamation-circle'
    },
    info: {
      cssClass: 'notification-info',
      icon: 'fas fa-info-circle'
    }
  };

  const config = typeConfig[type] || typeConfig.info;
  // Buat element pesan
  const messageElement = document.createElement('div');
  messageElement.className = `notification-message ${config.cssClass}`;
  messageElement.style.cssText =
    'display: flex !important; align-items: center; justify-content: space-between; margin: 10px 0;';
  messageElement.innerHTML = `
       <div style="display: flex; align-items: center; gap: 10px;">
            <i class="${config.icon}" style="font-size: 18px;"></i>
            <span>${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-sm" style="font-size: 10px;" onclick="this.parentElement.remove()"></button>
    `;

  // Tentukan target container
  let targetContainer = null;
  // Cari berdasarkan targetId yang diberikan
  if (targetId) {
    targetContainer = document.getElementById(targetId);
    if (!targetContainer) {
      targetContainer = document.getElementById(targetId + 'Content');
    }
    if (!targetContainer && (targetId.startsWith('mealplan') || targetId.startsWith(
        'workout') ||
        targetId.startsWith('water') || targetId.startsWith('istirahat') || targetId
        .startsWith('tracking') ||
        targetId.startsWith('tanya') || targetId.startsWith('selesaimodul') || targetId
        .startsWith('pertemuan'))) {
      targetContainer = document.getElementById(targetId);
      if (!targetContainer && !targetId.endsWith('Content')) {
        targetContainer = document.getElementById(targetId + 'Content');
      }
    }
  }
  // Jika tidak ada target spesifik, cari submenu yang sedang aktif
  if (!targetContainer) {
    const visibleSubmenus = document.querySelectorAll(
      '.submenu-content[style*="display: block"], .submenu-content[style*="display:block"]');
    if (visibleSubmenus.length > 0) {
      targetContainer = visibleSubmenus[0];
    }
  }
  // Jika masih tidak ada container, cari menu content yang sedang terbuka
  if (!targetContainer) {
    const openMenu = document.querySelector(
      '.menu-content[style*="display: block"], .menu-content[style*="display:block"]');
    if (openMenu) {
      targetContainer = openMenu;
    }
  }
  // Fallback ke card-body
  if (!targetContainer) {
    targetContainer = document.querySelector('.card-body');
  }
  // Fallback terakhir ke body
  if (!targetContainer) {
    targetContainer = document.body;
  }
  // ========== CARI TOMBOL "SELESAI" ==========
  const allButtons = targetContainer.querySelectorAll('button');
  let selesaiButton = null;
  for (const btn of allButtons) {
    const btnText = btn.textContent || '';
    if ((btnText.includes('Selesai') || btnText.includes('selesai')) &&
      !btnText.includes('Cek Disini') &&
      !btn.id?.includes('CekDisini')) {
      selesaiButton = btn;
      break;
    }
  }
  // Jika ada tombol Selesai, tempatkan pesan SETELAH tombol tersebut
  if (selesaiButton && selesaiButton.parentElement) {
    let parentForInsert = selesaiButton.closest(
      '.d-flex, .mt-4, .water-actions, .text-left, .action-row, .border > div');
    if (parentForInsert) {
      parentForInsert.insertAdjacentElement('afterend', messageElement);
    } else {
      selesaiButton.insertAdjacentElement('afterend', messageElement);
    }
  } else {
    // Fallback: cari area tombol umum
    const buttonAreaSelectors = [
      '.water-actions .text-left',
      '.water-actions',
      '.action-row',
      '.mt-4 .d-flex',
      '.mt-4',
      '.text-left'
    ];

    for (const selector of buttonAreaSelectors) {
      const area = targetContainer.querySelector(selector);
      if (area) {
        area.insertAdjacentElement('afterend', messageElement);
        break;
      }
    }

    if (!messageElement.parentElement) {
      targetContainer.appendChild(messageElement);
    }
  }
  // Scroll ke pesan
  setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
    if (messageElement && messageElement.parentElement) {
      messageElement.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, 100);
  // Auto-hide jika duration > 0
  if (duration > 0) {
    setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
      if (messageElement && messageElement.parentElement) {
        messageElement.style.opacity = '0';
        messageElement.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
          if (messageElement && messageElement.parentElement) {
            messageElement.remove();
          }
        }, 300);
      }
    }, duration);
  }
  return messageElement;
}

/********************************************
 * Memuat data dashboard dari SERVER (REAL)
 ********************************************/
// Memuat dashboard data.
function loadDashboardData() {
  console.log('📊 loadDashboardData dipanggil - mengambil data dari server...');

  const dashboardContainer = document.getElementById('dashboardContent');
  if (!dashboardContainer) {
    console.error('❌ Element dashboardContent tidak ditemukan');
    return;
  }

  // Tampilkan loading
  dashboardContainer.innerHTML = `
        <div class="text-center p-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-2">loading data ...</p>
        </div>
    `;

  const userId = localStorage.getItem('userId');
  if (!userId) {
    dashboardContainer.innerHTML = `
            <div class="text-center p-5 text-danger">
                <i class="fas fa-exclamation-triangle fa-3x mb-3"></i>
                <p>Silakan login terlebih dahulu</p>
            </div>
        `;
    return;
  }

  // Panggil data dari server
  fetchDashboardDataFromServer(userId);
}

/**********************************************
 * Fetch data dashboard dari server via JSONP
 **********************************************/
// Meminta dashboard data dari server.
function fetchDashboardDataFromServer(userId) {
  const callbackName = 'cb_dashboard_' + Date.now();
  const script = document.createElement('script');

  script.src =
    `${URL_dbProgram}?action=getDashboardData&userId=${encodeURIComponent(userId)}&callback=${callbackName}`;

  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function(response) {
    console.log('📊 Dashboard response dari server:', response);

    if (response && response.success) {
      // Konversi data dari server ke format yang sesuai untuk dashboard
      const dashboardData = konversiDataServer(response);

      // 🔥 LOG UNTUK VERIFIKASI DATA POINT PER HARI
      console.log('📊 Data point per hari setelah konversi:', dashboardData.pointPerHari);

      tampilkanDashboardSederhana(dashboardData);
    } else {
      // Jika tidak ada data, tampilkan pesan
      const container = document.getElementById('dashboardContent');
      if (container) {
        container.innerHTML = `
                    <div class="text-center p-5">
                        <i class="fas fa-chart-line fa-4x mb-3" style="color: #ccc;"></i>
                        <p>Belum ada data tracking yang tersedia.</p>
                        <p class="small text-muted">Data akan muncul setelah menyelesaikan:<br>
                        ✅ Data Tracking Hari ke-1<br>
                        ✅ Data Tracking Hari ke-5<br>
                        ✅ Data Tracking Hari ke-10</p>
                        <button class="btn btn-primary btn-sm mt-2" onclick="loadDashboardData()">
                            <i class="fas fa-sync-alt"></i> Refresh
                        </button>
                    </div>
                `;
      }
    }

    // Cleanup
    document.body.removeChild(script);
    delete window[callbackName];
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function() {
    console.error('❌ Gagal mengambil data dashboard dari server');
    const container = document.getElementById('dashboardContent');
    if (container) {
      container.innerHTML = `
                <div class="text-center p-5">
                    <i class="fas fa-exclamation-triangle fa-3x mb-3" style="color: #dc3545;"></i>
                    <p>Gagal terhubung ke server.</p>
                    <button class="btn btn-primary btn-sm mt-2" onclick="loadDashboardData()">
                        <i class="fas fa-sync-alt"></i> Coba Lagi
                    </button>
                </div>
            `;
    }
    document.body.removeChild(script);
    delete window[callbackName];
  };

  // Timeout 10 detik
  setTimeout(/* Menjalankan langkah berikut setelah jeda. */ function() {
    if (window[callbackName]) {
      console.warn('⚠️ Dashboard request timeout');
      const container = document.getElementById('dashboardContent');
      if (container) {
        container.innerHTML = `
                    <div class="text-center p-5">
                        <i class="fas fa-clock fa-3x mb-3" style="color: #ffc107;"></i>
                        <p>Request timeout. Silakan coba lagi.</p>
                        <button class="btn btn-primary btn-sm mt-2" onclick="loadDashboardData()">
                            <i class="fas fa-sync-alt"></i> Coba Lagi
                        </button>
                    </div>
                `;
      }
      document.body.removeChild(script);
      delete window[callbackName];
    }
  }, 10000);

  document.body.appendChild(script);
}

/**********************************************
 Konversi data dari server ke format dashboard
**********************************************/
// Menyusun objek berisi profile, trackingData, evaluasi, totalPoint.
function konversiDataServer(serverData) {
  console.log('🔄 Konversi data server:', serverData);

  var profile = serverData.profile || {};
  var trackingDataRaw = serverData.trackingData || [];
  var evaluasi = serverData.evaluasi || {};
  var totalPoint = serverData.totalPoint || 0;
  var modulSelesai = serverData.modulSelesai || '0';
  var pointPerHari = serverData.pointPerHari || {}; // 🔥 TAMBAHKAN INI

  console.log('📊 Data tracking untuk grafik:', trackingDataRaw);

  // ===== PROSES DATA TRACKING UNTUK GRAFIK (SEMUA DATA) =====
  var trackingData = [];
  if (trackingDataRaw.length > 0) {
    trackingDataRaw.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(item) {
      trackingData.push({
        hari: item.hari || 'Hari ' + item.hariKe,
        hariKe: item.hariKe || 1,
        beratBadan: parseFloat(item.beratBadan) || 0,
        lingkarPerut: parseFloat(item.lingkarPerut) || 0
      });
    });
  }
  console.log('📊 Data tracking untuk grafik (final):', trackingData);

  // ===== EVALUASI SUDAH DIHITUNG DI BACKEND =====
  var evaluasiFinal = {
    beratBadan: evaluasi.beratBadan || '-',
    lingkarPerut: evaluasi.lingkarPerut || '-',
    label: evaluasi.label || 'Belum ada data',
    bbIdeal: evaluasi.bbIdeal || '-',
    imt: evaluasi.imt || '-',
    lemakTubuh: evaluasi.lemakTubuh || '-',
    lemakPerut: evaluasi.lemakPerut || '-',
    massaOtot: evaluasi.massaOtot || '-',
    bmr: evaluasi.bmr || '-',
    kalori: evaluasi.kalori || '-',
    protein: evaluasi.protein || '-',
    skor: evaluasi.skor || '-',
    kesimpulan: evaluasi.kesimpulan || 'Belum tersedia',
    rekomendasi: evaluasi.rekomendasi || 'Belum tersedia',
    isModul10: (modulSelesai === '10'),
    isModul5_9: (modulSelesai === '5-9'),
    isModul1_4: (modulSelesai === '1-4')
  };

  console.log('📊 Evaluasi final:', evaluasiFinal);

  // 🔥 KEMBALIKAN DATA LENGKAP DENGAN POINT PER HARI
  return {
    profile: {
      namaKonsumen: profile.namaKonsumen || '-',
      jenisKelamin: profile.jenisKelamin || '-',
      usia: profile.usia || '-',
      tinggiBadan: profile.tinggiBadan || '-',
      aktivitasFisik: profile.aktivitasFisik || '-'
    },
    trackingData: trackingData,
    evaluasi: evaluasiFinal,
    totalPoint: totalPoint,
    modulSelesai: modulSelesai,
    pointPerHari: pointPerHari // 🔥 TAMBAHKAN INI
  };
}

/*****************************
 * Tampilkan Dashboard Peserta
 ******************************/
// Menampilkan dashboard sederhana.
function tampilkanDashboardSederhana(data) {
  console.log('🎨 Menampilkan dashboard dengan data:', data);

  const container = document.getElementById('dashboardContent');
  if (!container) return;

  const profile = data.profile || {};
  const tracking = data.trackingData || [];
  const evaluasi = data.evaluasi || {};
  const totalPoint = data.totalPoint || 0;
  const pointPerHari = data.pointPerHari || {};
  const modulSelesai = data.modulSelesai || '0'; // 🔥 AMBIL STATUS MODUL SELESAI

  // Tentukan referensi berdasarkan jenis kelamin
  const jenkel = profile.jenisKelamin || 'Pria';
  const refLemakTubuh = (jenkel === 'Pria') ? '10 - 20%' : '18 - 28%';
  const refLemakPerut = (jenkel === 'Pria') ? '< 90 cm' : '< 80 cm';
  const refIMT = '18.5 - 24.9';

  // AMBIL NILAI BERAT IDEAL DARI EVALUASI
  var beratIdeal = evaluasi.bbIdeal || '-';
  var refBeratBadan = (beratIdeal !== '-') ? beratIdeal + ' kg' : 'Sesuai target';

  // Cek apakah evaluasi kosong
  const isEvaluasiKosong = evaluasi.bbIdeal === '-' || evaluasi.bbIdeal === '';

  // Tentukan label untuk grafik berdasarkan modul terakhir
  var labelModul = data.labelModul || 'Belum ada data';
  var chartLabel = labelModul;
  if (tracking.length > 0 && tracking[0].hari) {
    chartLabel = tracking[0].hari;
  }

  // Data evaluasi dengan referensi
  const evaluasiData = [{
      parameter: 'Berat Badan',
      hasil: evaluasi.beratBadan || '-',
      referensi: refBeratBadan,
      satuan: 'kg'
    },
    {
      parameter: 'IMT',
      hasil: evaluasi.imt || '-',
      referensi: refIMT,
      satuan: ''
    },
    {
      parameter: 'Lemak Tubuh',
      hasil: evaluasi.lemakTubuh || '-',
      referensi: refLemakTubuh,
      satuan: '%'
    },
    {
      parameter: 'Lingkar Perut',
      hasil: evaluasi.lemakPerut || '-',
      referensi: refLemakPerut,
      satuan: 'cm'
    },
    {
      parameter: 'Massa Otot',
      hasil: evaluasi.massaOtot || '-',
      referensi: 'Sesuai target',
      satuan: 'kg'
    },
    {
      parameter: 'BMR',
      hasil: evaluasi.bmr || '-',
      referensi: 'Sesuai kebutuhan BMR',
      satuan: 'kal'
    },
    {
      parameter: 'Kebutuhan Kalori',
      hasil: evaluasi.kalori || '-',
      referensi: 'Sesuai aktifitas',
      satuan: 'kal'
    },
    {
      parameter: 'Kebutuhan Protein',
      hasil: evaluasi.protein || '-',
      referensi: 'Sesuai BB & aktifitas',
      satuan: 'gr'
    }
  ];

  // Buat baris tabel evaluasi
  var evaluasiRows = '';
  for (var i = 0; i < evaluasiData.length; i++) {
    var item = evaluasiData[i];
    var isKosong = (item.hasil === '-' || item.hasil === '');
    var rowStyle = isKosong ? 'color: #999;' : '';
    evaluasiRows += `
            <tr style="${rowStyle}">
                <td><strong>${item.parameter}</strong></td>
                <td style="text-align: center;">${item.hasil} ${item.satuan}</td>
                <td style="text-align: center;">${item.referensi}</td>
            </tr>
        `;
  }

  // Tentukan badge warna berdasarkan total point
  var pointBadgeClass = 'bg-secondary';
  var pointMessage = '';

  // Point maksimum adalah 50 per hari × 10 hari = 500
  var maxPoint = 500;
  var pointPercentage = Math.round((totalPoint / maxPoint) * 100);

  if (totalPoint >= 500) {
    pointBadgeClass = 'bg-success';
    pointMessage =
      '<span style="font-size:14px;"><strong>Point</strong> <i class="fas fa-award ms-2" style="font-size:14px; color: #ffd700;"></i> Luar biasa! Anda berhak reward spesial!</span>';
  } else if (totalPoint >= 250) {
    pointBadgeClass = 'bg-secondary';
    pointMessage =
      '<span style="font-size:14px;"><strong>Point</strong> <i class="fas fa-handshake ms-2" style="font-size:14px;"></i> Bagus! Tingkatkan lagi untuk reward maksimal!</span>';
  } else if (totalPoint >= 50) {
    pointBadgeClass = 'bg-info';
    pointMessage =
      '<span style="font-size:14px;"><strong>Point</strong> <i class="far fa-thumbs-up ms-2" style="font-size:14px;"></i> Semangat! Konsisten untuk kumpulkan point!</span>';
  } else if (totalPoint > 0) {
    pointBadgeClass = 'bg-secondary';
    pointMessage =
      '<span style="font-size:14px;"><strong>Point</strong> <i class="fas fa-clipboard-check ms-2" style="font-size:14px;"></i> Mulai kumpulkan point Anda!</span>';
  } else {
    pointBadgeClass = 'bg-warning text-dark';
    pointMessage =
      '<span style="font-size:14px;"><strong>Point</strong> <i class="fas fa-tasks ms-2" style="font-size:14px;"></i> Belum ada point, selesaikan seluruh program!</span>';
  }

  // 🔥 TENTUKAN APAKAH TOMBOL TUKAR POINT & SERTIFIKAT ENABLED
  // 🚨 PERATURAN BARU (DIPISAHKAN STATUSNYA):
  //    1) TOMBOL "Tukar Point Sekarang":
  //       - DISABLED JIKA: (totalPoint < 500) ATAU (kolom AO=Tukar Point = OK / flag tukarPointDone=true)
  //    2) TOMBOL "Download Sertifikat":
  //       - DISABLED HANYA JIKA: totalPoint < 500
  //       - TIDAK PERNAH DISABLED hanya karena AO=TukarPoint=OK ✅ (tetap enabled meskipun point sudah ditukar)
  var isModulSelesai = (totalPoint >= 500);

  // --- FLAG: Apakah user SUDAH PERNAH tukarkan point? ---
  // Sumber kebenaran: (a) localStorage flag; (b) sheet DataPesanan kolom AO=OK via backend async crosscheck
  var _flagTukarSudah = false;
  try {
    _flagTukarSudah = (localStorage.getItem('tukarPointDone') === 'true');
  } catch (_e) {}

  // --- Status untuk tombol Tukar Point ---
  var tukarPointDisabledAttr = (isModulSelesai && !_flagTukarSudah) ? '' : 'disabled';
  var tukarButtonClass = (isModulSelesai && !_flagTukarSudah) ? 'btn-outline-success' :
    'btn-outline-secondary';

  // --- Status untuk tombol Sertifikat (TERDIRI DARI 2 TOMBOL: Email & Download) ---
  // Selalu enabled jika isModulSelesai (tidak peduli _flagTukarSudah true / false)  ✅
  var sertifDisabledAttr = isModulSelesai ? '' : 'disabled';
  var sertifButtonClass = isModulSelesai ? 'btn-primary' : 'btn-secondary';

  // 🔥 PESAN KETERANGAN GABUNGAN (SATU PESAN SAJA, UNTUK KEDUA FUNGSI)
  var sharedProgressMessage = '';
  if (!isModulSelesai) {
    if (totalPoint > 0) {
      sharedProgressMessage =
        '<small class="text-muted d-block mt-2 mb-2">* Selesaikan seluruh modul untuk menukarkan point anda : (' +
        totalPoint + '/500 point terkumpul) serta dapatkan sertifikat</small>';
    } else {
      sharedProgressMessage =
        '<small class="text-muted d-block mt-2 mb-2">* Selesaikan seluruh modul untuk menukarkan point anda, serta dapatkan sertifikat</small>';
    }
  } else {
    if (_flagTukarSudah) {
      sharedProgressMessage =
        '<small class="text-primary d-block mt-2 mb-2"><strong>Point sudah Anda tukarkan, Download Sertifikat tetap dapat dilakukan.</strong> 👍</small>';
    } else {
      sharedProgressMessage =
        '<small class="text-success d-block mt-2 mb-2"><i class="fas fa-check-circle"></i> Selamat! telah menyelesaikan seluruh modul dan berhak </br> menukarkan point serta dapatkan sertifikat!</small>';
    }
  }

  // Buat rincian point per hari
  var detailPointHTML = '';
  if (pointPerHari && Object.keys(pointPerHari).length > 0) {
    var pointDetailRows = '';
    var sortedDays = Object.keys(pointPerHari).sort(function(a, b) {
      return parseInt(a) - parseInt(b);
    });
    var totalPointDisplay = 0;

    for (var d = 0; d < sortedDays.length; d++) {
      var day = sortedDays[d];
      var point = pointPerHari[day] || 0;
      totalPointDisplay += point;
      var statusText = '';
      var statusClass = '';
      var statusIcon = '';

      if (point === 50) {
        statusIcon = '<i class="fas fa-check-circle"></i>';
        statusText = ' Lengkap';
        statusClass = 'text-success';
      } else if (point >= 30) {
        statusIcon = '<i class="fas fa-exclamation-circle"></i>';
        statusText = ' Sebagian';
        statusClass = 'text-warning';
      } else if (point > 0) {
        statusIcon = '<i class="fas fa-times-circle"></i>';
        statusText = ' Belum optimal';
        statusClass = 'text-danger';
      } else {
        statusIcon = '<i class="far fa-circle"></i>';
        statusText = ' Belum dikerjakan';
        statusClass = 'text-muted';
      }

      pointDetailRows += `
                <tr>
                    <td><strong>Hari ${day}</strong></td>
                    <td class="text-center fw-bold">${point}</td>
                    <td class="text-center ${statusClass}">${statusIcon}${statusText}</td>
                </tr>
            `;
    }

    var totalStatusText = '';
    var totalStatusClass = '';
    var totalStatusIcon = '';

    if (totalPointDisplay >= 500) {
      totalStatusIcon = '<i class="fas fa-trophy"></i>';
      totalStatusText = ' Sempurna!';
      totalStatusClass = 'text-success';
    } else if (totalPointDisplay >= 250) {
      totalStatusIcon = '<i class="fas fa-chart-line"></i>';
      totalStatusText = ' Baik';
      totalStatusClass = 'text-warning';
    } else if (totalPointDisplay > 0) {
      totalStatusIcon = '<i class="fas fa-arrow-up"></i>';
      totalStatusText = ' Teruskan!';
      totalStatusClass = 'text-info';
    } else {
      totalStatusIcon = '<i class="fas fa-clock"></i>';
      totalStatusText = ' Belum ada';
      totalStatusClass = 'text-muted';
    }

    detailPointHTML = `
        <div class="mt-4">
            <div class="table-responsive" style="max-width:80%; margin: 0 auto;">
                <table class="table table-sm table-bordered mx-auto" style="font-size:14px; margin: 0 auto;">
                    <thead class="table-secondary">
                        <tr>
                          <h6 class="text-start"><i class="fas fa-list-ul"></i> Rincian Point per Hari:</h6>
                        </tr>
                        <tr>
                          <th style="width:25%;">Hari</th>
                          <th style="width:25%; text-align:center;">Point</th>
                          <th style="width:30%; text-align:center;">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${pointDetailRows}
                    </tbody>
                    <tfoot class="table-light">
                        <tr>
                            <th><strong>Total</strong></th>
                            <th class="text-center fw-bold">${totalPointDisplay}</th>
                            <th class="text-center fw-bold ${totalStatusClass}">${totalStatusIcon}${totalStatusText}</th>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <p class="text-muted small text-center mt-2">
                <i class="fas fa-info-circle"></i> Point maksimum per hari = <strong>50</strong><br>
                (Meal Plan 15 + Workout 15 + Water 5 + Istirahat 15)<br>
                Total point maksimum 10 hari = <strong>500</strong>
            </p>
        </div>
    `;

  } else {
    // Jika tidak ada point per hari, tapi totalPoint > 0, tampilkan info sederhana
    if (totalPoint > 0) {
      detailPointHTML = `
                <div class="mt-4">
                    <div class="alert alert-info">
                        <i class="fas fa-info-circle"></i>
                        <strong>Total point Anda: ${totalPoint} dari maksimum 500</strong>
                        <br><small>Point dihitung dari aktivitas yang sudah diselesaikan setiap hari.</small>
                    </div>
                </div>
            `;
    }
  }

  // Cek apakah ada data grafik
  var hasChartData = tracking.length > 0;

  // Buat HTML lengkap
  var html = `
        <div style="padding: 10px;">
            <!-- DATA PROFILE -->
            <div class="card mb-3 shadow">
                <div class="card-header bg-primary text-white ">
                    <i class="fas fa-user-circle"></i> Data Profile Peserta
                </div>
                <div class="card-body">
                    <table class="table table-sm dashboard-table">
                        <tr>
                          <th style="width:40%;">Nama</th>
                          <td style="width:60%;">${profile.namaKonsumen || '-'}</td>
                        </tr>
                        <tr>
                          <th>Jenis Kelamin</th>
                          <td>${profile.jenisKelamin || '-'}</td>
                        </tr>
                        <tr>
                          <th>Usia</th>
                          <td>${profile.usia || '-'} tahun</td>
                        </tr>
                        <tr>
                          <th>Tinggi Badan</th>
                          <td>${profile.tinggiBadan || '-'} cm</td>
                        </tr>
                        <tr>
                          <th>Aktivitas Fisik</th>
                          <td>${profile.aktivitasFisik || '-'}</td>
                        </tr>
                    </table>
                </div>
            </div>
            
            <!-- GRAFIK PERKEMBANGAN -->
            <div class="card mb-3 shadow">
                <div class="card-header bg-primary text-white">
                    <i class="fas fa-chart-line"></i> Grafik Perkembangan 
                </div>

                <div class="card-body">
                    ${hasChartData ? `
                    <div class="row">
                        <div class="col-12 col-md-6">
                            <h6 class="text-center">Berat Badan</h6>
                            <canvas id="beratChartCanvas" style="height: 250px; width: 100%;"></canvas>
                        </div>
                        <div class="col-12 col-md-6">
                            <h6 class="text-center">Lingkar Perut</h6>
                            <canvas id="lingkarChartCanvas" style="height: 250px; width: 100%;"></canvas>
                        </div>
                    </div>
                    ` : `
                    <div class="text-center p-4">
                        <i class="fas fa-chart-line fa-3x mb-3" style="color: #ccc;"></i>
                        <p class="text-muted">Belum ada data tracking untuk ditampilkan.</p>
                        <p class="small text-muted">Data akan muncul setelah menyelesaikan tracking di Hari ke-1, 5, atau 10.</p>
                    </div>
                    `}
                </div>
            </div>
            
            <!-- HASIL EVALUASI -->
            <div class="card mb-3 shadow">
                <div class="card-header bg-primary text-white">
                    <i class="fas fa-heartbeat"></i> Hasil Evaluasi ${isEvaluasiKosong ? '(Belum Tersedia)' : ''}
                </div>
                <div class="card-body p-0">
                    <table class="table table-sm dashboard-table">
                        <thead style="background-color: #e8f4fd;">
                            <tr>
                                <th style="width:35%;">Parameter</th>
                                <th style="width:25%; text-align:center;">Hasil</th>
                                <th style="width:40%; text-align:center;">Referensi</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${evaluasiRows}
                        </tbody>
                    </table>
                    ${isEvaluasiKosong ? `
                    <div class="text-center p-2 bg-light">
                        <small class="text-muted"><i class="fas fa-info-circle"></i> Data evaluasi lengkap akan tersedia setelah menyelesaikan Modul ke-10</small>
                    </div>
                    ` : ''}
                </div>
            </div>
            
            <!-- KESIMPULAN & REKOMENDASI -->
            <div class="card mb-3 shadow">
                <div class="card-header bg-primary text-white">
                    <i class="fas fa-clipboard-check"></i> Kesimpulan & Rekomendasi
                </div>
                <div class="card-body">
                    <p><strong>Kesimpulan:</strong> ${evaluasi.kesimpulan || '-'}</p>
                    <p><strong>Rekomendasi:</strong> ${evaluasi.rekomendasi || '-'}</p>
                </div>
            </div>
            
            <!-- POINT REWARD -->
            <div class="card shadow">
                <div class="card-header bg-success text-white">
                    <i class="fas fa-star"></i> Point Reward
                </div>
                <div class="card-body text-center" style="padding: 1rem;">
                    <div style="margin: 1rem 0;">
                        <span class="display-4 fw-bold ${pointBadgeClass}" style="display: inline-flex; justify-content: center; align-items: center; width: 50px; height: 50px; border-radius: 50%; font-size: 1.5rem;">
                            ${totalPoint}
                        </span>
                        ${pointMessage}
                    </div>
                    <p class="mb-2" style="margin: 0.8rem 0;">
                        <i class="fas fa-gift text-warning"></i> 
                        <strong>Total point anda yang terkumpul selama ini sebanyak: ${totalPoint} Point</strong>
                        ${totalPoint > 0 ? `<br><small class="text-muted">(${Math.round((totalPoint/500)*100)}% dari target 500 point)</small>` : ''}
                    </p>
                    ${detailPointHTML}
                    <p class="text-muted small" style="margin: 0.8rem 0;">
                        Tukarkan point anda untuk mendapatkan reward dari kami berupa <strong><br>VOUCHER BELANJA PRODUK HERBALIFE</strong>!
                    </p>
                    <div class="d-flex flex-wrap gap-2 align-items-center justify-content-center mt-1 mb-1">
                        <button class="btn ${tukarButtonClass} btn-sm"
                            onclick="tukarPoint(${totalPoint})" 
                            ${tukarPointDisabledAttr}>
                            <i class="fas fa-exchange-alt"></i> Tukar Point Sekarang
                        </button>
                        <button id="btnDownloadSertifikat" class="btn ${sertifButtonClass} btn-sm" onclick="bukaModalQuizSertifikat()" ${sertifDisabledAttr}>
                            <i class="fas fa-cloud-download-alt"></i> Download Sertifikat
                        </button>
                    </div>
                    ${sharedProgressMessage}
                </div>
            </div>
        </div>
    `;

  container.innerHTML = html;

  // ========================================================
  // 🔍 CROSS-CHECK ASYNC KE SERVER: Apakah AO (TukarPoint) SUDAH "OK"?
  //    Jika true tapi localStorage.tukarPointDone belum diset →
  //    set localStorage flag + DISABLE tombol "Tukar Point Sekarang" via DOM
  //    Menggunakan pola JSONP (mirip fetchJsonpEstihtools) karena endpoint Apps Script Web App
  // ========================================================
  (/* Memperbarui cleaned saat memproses async cek tukar point used. */ function _asyncCekTukarPointUsed() {
    try {
      var _uid = localStorage.getItem('userId');
      if (!_uid) return;
      if (typeof URL_dbEstihtools === 'undefined' || !URL_dbEstihtools) return;

      var cbName = '__cb_tp_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
      var timeoutMs = 4500;
      var timeoutId = null;
      var script = document.createElement('script');
      var cleaned = false;

      // Membersihkan sumber daya setelah proses selesai.
      function _cleanup() {
        if (cleaned) return;
        cleaned = true;
        if (timeoutId) clearTimeout(timeoutId);
        try {
          delete window[cbName];
        } catch (e) {
          try {
            window[cbName] = undefined;
          } catch (e2) {}
        }
        if (script && script.parentNode) {
          try {
            script.parentNode.removeChild(script);
          } catch (e) {}
        }
      }

      // Menangani respons JSONP dari layanan yang dipanggil.
      window[cbName] = function(res) {
        try {
          if (res && res.status === 'success' && res.tukarPointUsed === true) {
            // SERVER KONFIRMASI: user SUDAH PERNAH tukar point (AO=OK)
            localStorage.setItem('tukarPointDone', 'true');
            var _btn;
            try {
              _btn = container.querySelector('button[onclick^="tukarPoint("]');
            } catch (e) {}
            if (_btn) {
              _btn.classList.remove('btn-outline-success');
              _btn.classList.add('btn-outline-secondary');
              _btn.setAttribute('disabled', 'disabled');
            }
            var _msgWrap = container.querySelector('small.text-success.d-block.mt-2.mb-2');
            if (_msgWrap && _msgWrap.innerHTML.indexOf('menukarkan point') !== -1) {
              _msgWrap.className = 'small text-primary d-block mt-2 mb-2';
              _msgWrap.innerHTML =
                '<strong>Point sudah Anda tukarkan</strong>. Download Sertifikat tetap dapat dilakukan. 👍';
            }
          }
        } catch (eInner) {
          console.warn('_asyncCekTukarPointUsed inner err:', eInner.message);
        } finally {
          _cleanup();
        }
      };

      timeoutId = setTimeout(function() {
        _cleanup();
      }, timeoutMs);

      var qs = 'action=getTukarPointStatusByUserId&userId=' + encodeURIComponent(String(
        _uid || '')) + '&callback=' + encodeURIComponent(cbName);
      script.src = URL_dbEstihtools + (URL_dbEstihtools.indexOf('?') >= 0 ? '&' : '?') + qs;
      // Menangani kegagalan pemuatan atau permintaan.
      script.onerror = function() {
        _cleanup();
      };
      document.head.appendChild(script);

    } catch (eOuter) {
      console.warn('_asyncCekTukarPointUsed err:', eOuter.message);
    }
  })();

  // Buat grafik setelah HTML siap (hanya jika ada data)
  if (hasChartData) {
    setTimeout(/* Menjalankan langkah berikut setelah jeda. */ function() {
      // Hapus grafik lama sebelum membuat baru
      if (window.beratChartInstance) {
        window.beratChartInstance.destroy();
        window.beratChartInstance = null;
      }
      if (window.lingkarChartInstance) {
        window.lingkarChartInstance.destroy();
        window.lingkarChartInstance = null;
      }
      // Kirimkan data evaluasi (termasuk jenis kelamin)
      var evaluasiWithGender = {
        bbIdeal: evaluasi.bbIdeal,
        jenisKelamin: profile.jenisKelamin || 'Pria'
      };
      buatGrafik(tracking, evaluasiWithGender);
    }, 300);
  }
}

/*****************************
 * Fungsi untuk menukar point *
 * (Diubah: sebelum redirect frmTukarPoint.html
 *   1. CEK DULU ke server getStatusTestimoni(userId) → SUDAH PERNAH ISI? LANGSUNG REDIRECT frmTukarPoint.html TANPA BUKA MODAL
 *   2. JIKA BELUM → baru buka modal Testimoni & Feedback
 ******************************/
// Memperbarui redirectPage saat memproses tukar point.
function tukarPoint(totalPoint) {
  // 🔥 VALIDASI SERVER-SIDE / DOUBLE GUARD:
  //    Jika AO (TukarPoint) di sheet DataPesanan SUDAH = "OK" -> user tidak boleh tukar lagi
  //    Juga cek localStorage flag = true (lebih cepat)
  try {
    if (localStorage.getItem('tukarPointDone') === 'true') {
      showMessage('info',
        'Point Anda sudah pernah ditukarkan sebelumnya. Silakan tunggu voucher dari admin. <strong>Download Sertifikat tetap dapat dilakukan.</strong> 👍',
        5500);
      return;
    }
  } catch (_e) {}

  if (!totalPoint || totalPoint < 500) {
    showMessage('warning',
      'Maaf, Anda harus menyelesaikan seluruh 10 modul (minimal 500 point) untuk bisa menukarkan point.',
      4200);
    return;
  }
  const userId = localStorage.getItem('userId');
  if (!userId) {
    showMessage('error',
      'Sesi login tidak ditemukan. Silakan login kembali (userId tidak tersedia).', 4500);
    return;
  }
  // ====================================
  // CEK DULU: SUDAH PERNAH ISI TESTIMONI & FEEDBACK ATAU BELUM?
  // Aturan terbaru user: JIKA BELUM → TAMPILKAN TERLEBIH DAHULU MODAL "TESTIMONI DAN FEEDBACK",
  //                    setelah user submit → lanjut ke frmTukarPoint.html
  //                    JIKA SUDAH → LANGSUNG ke frmTukarPoint.html
  // ====================================
  kirimKeServer({
    action: 'getStatusTestimoni',
    userId: userId
  }, function(res) {
    if (res && res.status === 'success' && res.testimoniExists === true) {
      // SUDAH PERNAH ISI → LANGSUNG REDIRECT frmTukarPoint.html
      try {
        localStorage.setItem('tukarPointDone', 'true');
      } catch (_e) {}
      redirectPage = 'frmTukarPoint.html';
      window.location.href = redirectPage;
      return;
    }
    // BELUM PERNAH ISI → Buka modal "Testimoni & Feedback" TERLEBIH DAHULU
    // Setelah submit sukses → redirect frmTukarPoint.html (lihat handler _tfKirimDanTukar)
    console.log(
      '[Tukar Point] User BELUM PERNAH isi Testimoni & Feedback → tampilkan modal Testimoni dan Feedback.', {
        userId,
        totalPoint
      });
    _tfBukaModal();
  });
}

/*******************************
 * HELPER MODAL TESTIMONI FEEDBACK (TF)
 * Pola sama dengan modal QUIZ (seragam code style)
 *
 * USER REQUEST TERBARU (DIPAKAI DISINI):
 *  - ERROR  -> pesan "Isi terlebih data testimoni / Feedback"
 *  - SUKSES -> pesan "Data berhasil terkirim"
 *  - LOKASI PESAN: HANYA di tfMessageBox (persis DIATAS TOMBOL KIRIM di modal TF)
 *  - TIDAK BOLEH showMessage popup global untuk TF error & TF success.
 *  - Setelah sukses tampil pesan: ~900ms kemudian pindah ke frmTukarPoint.html.
 *******************************/
let _tfRedirectSukses = false;

// Memproses tf buka dialog dengan memanggil document.getElementById().
function _tfBukaModal() {
  const modalEl = document.getElementById('testimoniFeedbackModal');
  if (!modalEl) {
    showMessage('error',
      'Modal Testimoni & Feedback tidak ditemukan (structure HTML bermasalah).', 4200);
    return;
  }
  _tfResetForm();
  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  bsModal.show();
  setTimeout(() => document.getElementById('tfTestimoni')?.focus(), 400);
}

// Memproses tf tutup dialog dengan memanggil document.getElementById().
function _tfTutupModal() {
  const modalEl = document.getElementById('testimoniFeedbackModal');
  if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();
  _tfResetForm();
}

// Memperbarui el.checked saat memproses tf reset formulir.
function _tfResetForm() {
  const t = document.getElementById('tfTestimoni');
  const lainnya = document.getElementById('tfLainnya');
  const wrapLain = document.getElementById('tfLainnyaWrap');
  ['tfFb1', 'tfFb2', 'tfFb3', 'tfFb4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.checked = false;
  });
  if (t) {
    t.value = '';
  }
  if (lainnya) {
    lainnya.value = '';
  }
  if (wrapLain) wrapLain.classList.remove('aktif');
  _tfUpdateCounter();
  _tfHideMessage();
  _tfShowBox('form');
  document.getElementById('tfKirimBtn').disabled = false;
  _tfRedirectSukses = false;
}

// Memperbarui c1.textContent saat memproses tf update counter.
function _tfUpdateCounter() {
  const t = document.getElementById('tfTestimoni');
  const l = document.getElementById('tfLainnya');
  const c1 = document.getElementById('tfTestimoniCount');
  const c2 = document.getElementById('tfLainnyaCount');
  if (t && c1) c1.textContent = (t.value || '').length;
  if (l && c2) c2.textContent = (l.value || '').length;
}

// Memperbarui s.style.display saat memproses tf show box.
function _tfShowBox(which, successText) {
  const s = document.getElementById('tfStatusBox');
  const f = document.getElementById('tfFormBox');
  const k = document.getElementById('tfKirimBtn');
  const sm = document.getElementById('tfStatusMessage');
  if (!s || !f) return;
  if (which === 'status') {
    s.style.display = '';
    f.style.display = 'none';
    if (k) k.disabled = true;
    if (sm && successText) sm.innerHTML = successText;
  } else {
    s.style.display = 'none';
    f.style.display = '';
    if (k) k.disabled = false;
  }
}
/* ===================================================================
   _tfShowMessage / _tfHideMessage
   TUNGGAL: SEMUA pesan (error ATAU success) TF hanya tampil DISINI.
   LOKASI: #tfMessageBox → persis DIATAS TOMBOL KIRIM (sesuai user request!).
=================================================================== */
// Memperbarui text.textContent saat memproses tf show pesan.
function _tfShowMessage(tipe, teks) {
  const box = document.getElementById('tfMessageBox');
  const inner = document.getElementById('tfMessageBoxInner');
  const icon = document.getElementById('tfMessageBoxIcon');
  const text = document.getElementById('tfMessageBoxText');
  if (!box || !inner || !icon || !text) {
    // Fallback jika HTML tidak lengkap — HANYA SAAT INI pakai showMessage global
    showMessage((tipe === 'success' ? 'success' : 'warning'), teks, 4500);
    return;
  }
  // 1. Set class variant (warna bg, border kiri, icon, teks)
  inner.classList.remove('msg-error', 'msg-success');
  if (tipe === 'success') inner.classList.add('msg-success');
  else inner.classList.add('msg-error');
  // 2. Set ICON (sesuai fungsi existing fa fontawesome)
  icon.classList.remove('fa-exclamation-triangle', 'fa-check-circle', 'fas');
  icon.classList.add('fas');
  if (tipe === 'success') icon.classList.add('fa-check-circle');
  else icon.classList.add('fa-exclamation-triangle');
  // 3. Set TEKS
  text.textContent = teks;
  // 4. Tampilkan + scroll ke posisi (persis diatas tombol kirim)
  box.style.display = '';
  try {
    box.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest'
    });
  } catch (e) {}
}

// Memperbarui box.style.display saat memproses tf hide pesan.
function _tfHideMessage() {
  const box = document.getElementById('tfMessageBox');
  if (box) box.style.display = 'none';
}
/* ===================================================================
   _tfTombolKirimLoading(aktif)
   HANDLE loading HANYA DI TOMBOL KIRIM (user request: JANGAN modal spinner terpisah!)
   - aktif = true  : tombol disabled, icon spinner fa-spin, tulisan "Sedang Terkirim"
   - aktif = false : kembali normal icon pesawat + "Kirim Testimoni & Feedback"
=================================================================== */
// Memperbarui btn.disabled saat memproses tf tombol kirim loading.
function _tfTombolKirimLoading(aktif) {
  const btn = document.getElementById('tfKirimBtn');
  if (!btn) return;
  if (aktif === true) {
    btn.disabled = true;
    if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sedang Terkirim';
  } else {
    btn.innerHTML = btn.dataset.origHtml ?
      btn.dataset.origHtml :
      '<i class="fas fa-paper-plane"></i> Kirim Testimoni & Feedback';
    btn.disabled = false;
  }
}
// ============================
// User klik tombol [Kirim]
// ============================
// Memperbarui feedbackFinal saat memproses tf kirim dan tukar.
function _tfKirimDanTukar() {
  const PESAN_ERROR = 'Isi terlebih data testimoni & Feedback'; // KALIMAT USER (VERBATIM)
  const PESAN_SUKSES = 'Data berhasil terkirim'; // KALIMAT USER (VERBATIM)
  _tfHideMessage();
  // (A) Ambil value field
  const testimoni = (document.getElementById('tfTestimoni')?.value || '').trim();
  const pilihan = [];
  ['tfFb1', 'tfFb2', 'tfFb3', 'tfFb4'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.checked) pilihan.push(el.value);
  });
  const isFb4 = pilihan.indexOf('Fiture yang perlu diperbaiki') !== -1;
  const lainnyaEl = document.getElementById('tfLainnya');
  const wrapLain = document.getElementById('tfLainnyaWrap');
  const lainnya = isFb4 ? (lainnyaEl?.value || '').trim() : '';

  // (B) VALIDASI: SEMUA KASUS KESALAHAN FIELD → HANYA 1 PESAN: PESAN_ERROR
  const fieldKosong = (testimoni.length === 0) || (pilihan.length === 0) || (isFb4 && lainnya
    .length === 0);
  const fieldPendek = (testimoni.length < 10) || (isFb4 && lainnya.length < 10);
  if (fieldKosong || fieldPendek) {
    _tfShowMessage('error', PESAN_ERROR);
    if (testimoni.length === 0 || testimoni.length < 10) document.getElementById('tfTestimoni')
      ?.focus();
    else if (pilihan.length === 0) document.getElementById('tfFb1')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
    else if (isFb4) {
      wrapLain?.classList.add('aktif');
      lainnyaEl?.focus();
    }
    return;
  }

  // (C) Gabung feedback final
  let feedbackFinal = pilihan.join(' | ');
  if (isFb4 && lainnya) feedbackFinal += ': ' + lainnya;
  const userId = localStorage.getItem('userId');
  if (!userId) {
    showMessage('error',
      'Sesi login tidak ditemukan. Silakan refresh halaman dan login kembali.', 4500);
    return;
  }

  // (D) ⚡⚡⚡ USER REQUEST TERBARU: SPINNER HANYA DI TOMBOL KIRIM. JANGAN PAKAI STATUS BOX MODAL!
  _tfShowBox('form'); // TETAP di FORM (JANGAN pindah status box modal spinner)
  _tfTombolKirimLoading(true); // LOADING HANYA DI TOMBOL SAJA: spinner + Sedang Terkirim
  kirimKeServer({
    action: 'simpanTestimoniFeedback',
    userId: userId,
    testimoni: testimoni,
    feedback: feedbackFinal
  }, function(res) {
    // Case 1: Koneksi / server tidak merespon → kembalikan tombol normal
    if (!res) {
      _tfTombolKirimLoading(false);
      showMessage('error', 'Coba beberapa saat lagi.', 5000);
      return;
    }
    // Case 2: GAGAL → KEMBALIKAN tombol normal, tampil error message diatas kirim
    if (res.status !== 'success') {
      _tfTombolKirimLoading(false);
      _tfShowMessage('error', PESAN_ERROR);
      if (res.message && (res.message.indexOf('userId') !== -1 || res.message.indexOf(
          'Sheet') !== -1 || res.message.toLowerCase().indexOf('gagal menyimpan') !== -
        1)) {
        showMessage('error', res.message, 4800);
      }
      return;
    }
    // Case 3: ✅ BERHASIL SIMPAN → reset spinner tombol tapi TETAP disabled (hindari double klik)
    _tfTombolKirimLoading(false);
    document.getElementById('tfKirimBtn').disabled = true;
    _tfShowMessage('success', PESAN_SUKSES);
    // beberapa detik pindah ke frmTukarPoint.html
    _tfRedirectSukses = true;
    redirectPage = 'frmTukarPoint.html';
    // 🔥 SEBELUM REDIRECT frmTukarPoint.html: TANDAI tukarPointDone=true
    //    (agar tombol Tukar Point Sekarang otomatis DISABLED saat balik ke prog10hari.html nanti)
    try {
      localStorage.setItem('tukarPointDone', 'true');
    } catch (_e) {}
    setTimeout(() => {
      _tfTutupModal();
      window.location.href = redirectPage;
    }, 900);
  });
}
// ===== EVENT LISTENER ONLOAD TF =====
document.addEventListener('DOMContentLoaded', /* Menangani peristiwa DOMContentLoaded saat dipicu pengguna atau halaman. */ function() {
  // --- TF Listener ---
  document.getElementById('tfTestimoni')?.addEventListener('input', function() {
    _tfUpdateCounter();
    _tfHideMessage();
  });
  document.getElementById('tfLainnya')?.addEventListener('input', function() {
    _tfUpdateCounter();
    _tfHideMessage();
  });
  document.getElementById('tfFb4')?.addEventListener('change', /* Menangani peristiwa change saat dipicu pengguna atau halaman. */ function() {
    const wrap = document.getElementById('tfLainnyaWrap');
    if (!wrap) return;
    if (this.checked) {
      wrap.classList.add('aktif');
      setTimeout(() => document.getElementById('tfLainnya')?.focus(), 250);
    } else wrap.classList.remove('aktif');
  });
  ['tfFb1', 'tfFb2', 'tfFb3', 'tfFb4'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', function() {
      _tfHideMessage();
    });
  });
  document.getElementById('tfKirimBtn')?.addEventListener('click', function() {
    _tfKirimDanTukar();
  });
  document.getElementById('tfCloseBtn')?.addEventListener('click', function(e) {
    if (_tfRedirectSukses) {
      e.preventDefault();
      return false;
    }
    _tfResetForm();
  });
});

/**********************************************
 * Buat Grafik dengan Chart.js - Versi Garis
 * Dengan Perbandingan Berat Ideal & Lingkar Ideal
 **********************************************/
// Membuat grafik.
function buatGrafik(trackingData, evaluasiData) {
  console.log('📊 Membuat grafik dengan data:', trackingData);
  console.log('📊 Data evaluasi:', evaluasiData);

  if (!trackingData || trackingData.length === 0) {
    console.log('⚠️ Tidak ada data untuk grafik');
    return;
  }

  // Ambil data ideal dari evaluasi
  var beratIdeal = parseFloat(evaluasiData.bbIdeal) || 0;
  var lingkarIdeal = 0;

  // Tentukan lingkar perut ideal berdasarkan jenis kelamin dari profile
  // Kita ambil dari data evaluasi atau dari profile
  var jenkel = 'Pria';
  if (evaluasiData.jenisKelamin) {
    jenkel = evaluasiData.jenisKelamin;
  }
  lingkarIdeal = (jenkel === 'Pria') ? 90 : 80;

  console.log('📊 Berat Ideal:', beratIdeal);
  console.log('📊 Lingkar Ideal:', lingkarIdeal);

  // Data untuk grafik
  var labels = [];
  var beratData = [];
  var lingkarData = [];

  // Buat data untuk semua titik (1, 5, 10)
  var hariMapping = {
    1: {
      label: 'H1',
      berat: null,
      lingkar: null
    },
    5: {
      label: 'H5',
      berat: null,
      lingkar: null
    },
    10: {
      label: 'H10',
      berat: null,
      lingkar: null
    }
  };

  // Isi data dari trackingData
  trackingData.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(item) {
    var hariKe = item.hariKe || 1;
    if (hariMapping[hariKe]) {
      hariMapping[hariKe].berat = item.beratBadan || null;
      hariMapping[hariKe].lingkar = item.lingkarPerut || null;
    }
  });

  // Buat array untuk grafik (hanya titik yang ada datanya)
  var hariKeys = [1, 5, 10];
  var labelsFinal = [];
  var beratFinal = [];
  var lingkarFinal = [];

  hariKeys.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(hari) {
    var data = hariMapping[hari];
    // Jika ada data berat atau lingkar, tampilkan titik
    if (data.berat !== null || data.lingkar !== null) {
      labelsFinal.push(data.label);
      beratFinal.push(data.berat);
      lingkarFinal.push(data.lingkar);
    }
  });

  // Jika hanya ada 1 titik data, grafik tetap tampil dengan 1 titik
  if (labelsFinal.length === 0) {
    console.log('⚠️ Tidak ada data yang valid untuk grafik');
    return;
  }

  console.log('📊 Label final:', labelsFinal);
  console.log('📊 Data berat final:', beratFinal);
  console.log('📊 Data lingkar final:', lingkarFinal);

  // 🔥 BUAT GRAFIK BERAT BADAN DENGAN GARIS IDEAL
  var beratCtx = document.getElementById('beratChartCanvas');
  if (beratCtx) {
    if (window.beratChartInstance) {
      window.beratChartInstance.destroy();
      window.beratChartInstance = null;
    }

    // Siapkan data untuk garis berat ideal (nilai konstan sepanjang hari)
    var beratIdealData = [];
    for (var i = 0; i < labelsFinal.length; i++) {
      beratIdealData.push(beratIdeal);
    }

    window.beratChartInstance = new Chart(beratCtx, {
      type: 'line',
      data: {
        labels: labelsFinal,
        datasets: [{
            label: 'Berat Badan (kg)',
            data: beratFinal,
            borderColor: '#28a745',
            backgroundColor: 'rgba(40, 167, 69, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.1,
            pointRadius: 8,
            pointBackgroundColor: '#28a745',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointHoverRadius: 12
          },
          {
            label: 'Berat Ideal (kg)',
            data: beratIdealData,
            borderColor: '#dc3545',
            backgroundColor: 'rgba(220, 53, 69, 0.05)',
            borderWidth: 2,
            borderDash: [8, 6],
            fill: false,
            tension: 0,
            pointRadius: 0,
            pointHoverRadius: 0,
            pointHitRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                size: 12,
                weight: 'bold'
              },
              usePointStyle: true,
              pointStyle: 'line'
            }
          },
          tooltip: {
            callbacks: {
              // Menyiapkan nilai label dari context.
              label: function(context) {
                var label = context.dataset.label || '';
                var value = context.raw;
                if (context.datasetIndex === 0) {
                  return label + ': ' + value + ' kg';
                } else {
                  return label + ': ' + value + ' kg (target)';
                }
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Hari ke',
              font: {
                weight: 'bold'
              }
            }
          },
          y: {
            title: {
              display: true,
              text: 'BB (kg)'
            },
            beginAtZero: false,
            min: Math.max(0, Math.min.apply(null, beratFinal.concat(beratIdeal)) - 5)
          }
        }
      }
    });
    console.log('✅ Grafik berat badan dengan garis ideal selesai');
  }

  // 🔥 BUAT GRAFIK LINGKAR PERUT DENGAN GARIS IDEAL
  var lingkarCtx = document.getElementById('lingkarChartCanvas');
  if (lingkarCtx) {
    if (window.lingkarChartInstance) {
      window.lingkarChartInstance.destroy();
      window.lingkarChartInstance = null;
    }

    // Siapkan data untuk garis lingkar ideal (nilai konstan sepanjang hari)
    var lingkarIdealData = [];
    for (var i = 0; i < labelsFinal.length; i++) {
      lingkarIdealData.push(lingkarIdeal);
    }

    window.lingkarChartInstance = new Chart(lingkarCtx, {
      type: 'line',
      data: {
        labels: labelsFinal,
        datasets: [{
            label: 'Lingkar Perut (cm)',
            data: lingkarFinal,
            borderColor: '#007bff',
            backgroundColor: 'rgba(0, 123, 255, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.1,
            pointRadius: 8,
            pointBackgroundColor: '#007bff',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointHoverRadius: 12
          },
          {
            label: 'Lingkar Ideal (cm)',
            data: lingkarIdealData,
            borderColor: '#dc3545',
            backgroundColor: 'rgba(220, 53, 69, 0.05)',
            borderWidth: 2,
            borderDash: [8, 6],
            fill: false,
            tension: 0,
            pointRadius: 0,
            pointHoverRadius: 0,
            pointHitRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                size: 12,
                weight: 'bold'
              },
              usePointStyle: true,
              pointStyle: 'line'
            }
          },
          tooltip: {
            callbacks: {
              // Menyiapkan nilai label dari context.
              label: function(context) {
                var label = context.dataset.label || '';
                var value = context.raw;
                if (context.datasetIndex === 0) {
                  return label + ': ' + value + ' cm';
                } else {
                  return label + ': ' + value + ' cm (target)';
                }
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Hari ke',
              font: {
                weight: 'bold'
              }
            }
          },
          y: {
            title: {
              display: true,
              text: 'LP (cm)'
            },
            beginAtZero: false,
            min: Math.max(0, Math.min.apply(null, lingkarFinal.concat(lingkarIdeal)) - 5)
          }
        }
      }
    });
    console.log('✅ Grafik lingkar perut dengan garis ideal selesai');
  }
}

// Memperbarui window.beratChartInstance saat memproses backup buat grafik.
function BACKUP_buatGrafik(trackingData) {
  console.log('📊 Membuat grafik dengan data:', trackingData);

  if (!trackingData || trackingData.length === 0) {
    console.log('⚠️ Tidak ada data untuk grafik');
    return;
  }

  // Data untuk grafik
  var labels = [];
  var beratData = [];
  var lingkarData = [];

  // Buat data untuk semua titik (1, 5, 10)
  var hariMapping = {
    1: {
      label: 'H1',
      berat: null,
      lingkar: null
    },
    5: {
      label: 'H5',
      berat: null,
      lingkar: null
    },
    10: {
      label: 'H10',
      berat: null,
      lingkar: null
    }
  };

  // Isi data dari trackingData
  trackingData.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(item) {
    var hariKe = item.hariKe || 1;
    if (hariMapping[hariKe]) {
      hariMapping[hariKe].berat = item.beratBadan || null;
      hariMapping[hariKe].lingkar = item.lingkarPerut || null;
    }
  });

  // Buat array untuk grafik (hanya titik yang ada datanya)
  var hariKeys = [1, 5, 10];
  var labelsFinal = [];
  var beratFinal = [];
  var lingkarFinal = [];

  hariKeys.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(hari) {
    var data = hariMapping[hari];
    // Jika ada data berat atau lingkar, tampilkan titik
    if (data.berat !== null || data.lingkar !== null) {
      labelsFinal.push(data.label);
      beratFinal.push(data.berat);
      lingkarFinal.push(data.lingkar);
    }
  });

  // Jika hanya ada 1 titik data, grafik tetap tampil dengan 1 titik
  if (labelsFinal.length === 0) {
    console.log('⚠️ Tidak ada data yang valid untuk grafik');
    return;
  }

  console.log('📊 Label final:', labelsFinal);
  console.log('📊 Data berat final:', beratFinal);
  console.log('📊 Data lingkar final:', lingkarFinal);

  // Grafik Berat Badan
  var beratCtx = document.getElementById('beratChartCanvas');
  if (beratCtx) {
    if (window.beratChartInstance) {
      window.beratChartInstance.destroy();
      window.beratChartInstance = null;
    }

    // Tentukan warna berdasarkan jumlah data
    var borderColor = '#28a745';
    var bgColor = 'rgba(40, 167, 69, 0.1)';
    var pointColor = '#28a745';

    window.beratChartInstance = new Chart(beratCtx, {
      type: 'line',
      data: {
        labels: labelsFinal,
        datasets: [{
          label: 'Berat Badan (kg)',
          data: beratFinal,
          borderColor: borderColor,
          backgroundColor: bgColor,
          borderWidth: 3,
          fill: true,
          tension: 0.1,
          pointRadius: 8,
          pointBackgroundColor: pointColor,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 12
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                size: 12,
                weight: 'bold'
              }
            }
          },
          tooltip: {
            callbacks: {
              // Menyiapkan nilai label dari context.
              label: function(context) {
                var label = context.dataset.label || '';
                var value = context.raw;
                return label + ': ' + value + ' kg';
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Hari ke',
              font: {
                weight: 'bold'
              }
            }
          },
          y: {
            title: {
              display: true,
              text: 'BB (kg)'
            },
            beginAtZero: false,
            min: Math.max(0, Math.min.apply(null, beratFinal) - 5)
          }
        }
      }
    });
    console.log('✅ Grafik berat badan selesai');
  }

  // Grafik Lingkar Perut
  var lingkarCtx = document.getElementById('lingkarChartCanvas');
  if (lingkarCtx) {
    if (window.lingkarChartInstance) {
      window.lingkarChartInstance.destroy();
      window.lingkarChartInstance = null;
    }

    // Tentukan warna berdasarkan jumlah data
    var borderColor = '#ff3300';
    var bgColor = 'rgba(255, 99, 71, 0.2)';
    var pointColor = '#ff3300';

    window.lingkarChartInstance = new Chart(lingkarCtx, {
      type: 'line',
      data: {
        labels: labelsFinal,
        datasets: [{
          label: 'Lingkar Perut (cm)',
          data: lingkarFinal,
          borderColor: borderColor,
          backgroundColor: bgColor,
          borderWidth: 3,
          fill: true,
          tension: 0.1,
          pointRadius: 8,
          pointBackgroundColor: pointColor,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 12
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                size: 12,
                weight: 'bold'
              }
            }
          },
          tooltip: {
            callbacks: {
              // Menyiapkan nilai label dari context.
              label: function(context) {
                var label = context.dataset.label || '';
                var value = context.raw;
                return label + ': ' + value + ' cm';
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Hari ke',
              font: {
                weight: 'bold'
              }
            }
          },
          y: {
            title: {
              display: true,
              text: 'LP (cm)'
            },
            beginAtZero: false,
            min: Math.max(0, Math.min.apply(null, lingkarFinal) - 5)
          }
        }
      }
    });
    console.log('✅ Grafik lingkar perut selesai');
  }
}

/*********************************
 * Event listener untuk dashboard *
 **********************************/
document.addEventListener('DOMContentLoaded', /* Menangani peristiwa DOMContentLoaded saat dipicu pengguna atau halaman. */ function() {
  // Cari semua tombol yang membuka dashboard
  const dashboardButtons = document.querySelectorAll(
    '[data-bs-target="#dasboardFitTrack"]');
  dashboardButtons.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(btn) {
    btn.addEventListener('click', function() {
      console.log('🖱️ Dashboard button clicked (direct)');
      setTimeout(function() {
        loadDashboardData();
      }, 300);
    });
  });

  // Juga cari tombol dengan class menu-header yang menuju ke dashboard
  const menuHeaders = document.querySelectorAll('.menu-header');
  menuHeaders.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(header) {
    if (header.getAttribute('data-bs-target') === '#dasboardFitTrack') {
      header.addEventListener('click', function() {
        console.log('🖱️ Dashboard header clicked');
        setTimeout(function() {
          loadDashboardData();
        }, 300);
      });
    }
  });
});

/************************************
 * Fungsi bantu untuk keterangan IMT
 ************************************/
// Mengambil imtketerangan.
function getIMTKeterangan(imt) {
  if (!imt) return '-';
  const nilai = parseFloat(imt);
  if (nilai < 18.5) return 'Kekurangan berat badan';
  if (nilai >= 18.5 && nilai <= 24.9) return 'Normal (Ideal)';
  if (nilai >= 25 && nilai <= 29.9) return 'Kelebihan berat badan';
  return 'Obesitas';
}

/*************************************
 * Fungsi bantu untuk keterangan Lemak
 **************************************/
// Mengambil lemak keterangan.
function getLemakKeterangan(lemak, jenkel) {
  if (!lemak) return '-';
  const nilai = parseFloat(lemak);
  if (jenkel === 'Pria') {
    if (nilai < 10) return 'Rendah';
    if (nilai >= 10 && nilai <= 20) return 'Normal';
    return 'Tinggi';
  } else {
    if (nilai < 18) return 'Rendah';
    if (nilai >= 18 && nilai <= 28) return 'Normal';
    return 'Tinggi';
  }
}

/***********************************************************
 * Fungsi bantu untuk keterangan Lingkar Perut/Lemak Perut
 **********************************************************/
// Mengambil lemak perut keterangan.
function getLemakPerutKeterangan(lingkar, jenkel) {
  if (!lingkar) return '-';
  const nilai = parseFloat(lingkar);
  if (jenkel === 'Pria') {
    return nilai < 90 ? 'Normal' : 'Berisiko (Obesitas sentral)';
  } else {
    return nilai < 80 ? 'Normal' : 'Berisiko (Obesitas sentral)';
  }
}

/**************************
 * Database Emoji Picker
 * ***********************/
const emojiDB = {
  smile: [
    "😀", "😁", "😂", "🤣", "😃", "😄", "😅", "😆", "😉", "😊", "🙂", "🙃",
    "😍", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐",
    "😎", "🤓", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖",
    "😫", "😩", "🥺", "😢", "😭", "😤"
  ],
  hand: [
    "👍", "👎", "👌", "✌️", "🤞", "🤟", "🤘", "🤙", "👏", "🙌", "🙏", "💪",
    "👊", "✊", "🤛", "🤜"
  ],
  heart: [
    "❤️", "🧡", "💛", "💚", "💙", "💜", "🤎", "🖤", "🤍", "💔", "❣️", "💕",
    "💞", "💓", "💗", "💖"
  ],
  sport: [
    "⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸", "🥊", "🥋"
  ],
  food: [
    "🍎", "🍌", "🍓", "🍇", "🍉", "🍍", "🥭", "🥑", "🍕", "🍔", "🍟", "🌭",
    "🥪", "🍜", "🍣", "🍰", "🍩"
  ],
  activity: [
    "🏃", "🚶", "🏋️", "🚴", "🤸", "⛹️", "🏌️", "🏄", "🏊", "🤽", "🤾"
  ]
};

/**********************
 * Modal Emoji Picker *
 **********************/
document.addEventListener("click", /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function(e) {

  // buka panel
  if (e.target.classList.contains("emoji-toggle")) {
    const panel = e.target.nextElementSibling;
    panel.style.display =
      panel.style.display === "block" ? "none" : "block";
    showEmoji(panel, "smile");
  }

  // pilih kategori
  if (e.target.dataset.cat) {
    const panel = e.target.closest(".emoji-panel");
    showEmoji(panel, e.target.dataset.cat);
  }

  // klik emoji
  if (e.target.parentElement &&
    e.target.parentElement.classList.contains("emoji-list")) {
    const emoji = e.target.textContent;
    const box = e.target.closest(".tanya-coach-box");
    const textarea = box.querySelector("textarea");
    insertEmoji(textarea, emoji);
    saveRecentEmoji(emoji);
  }
});

/*************************
 * Tampilkan Render Emoji
 *************************/
// Menampilkan emoji.
function showEmoji(panel, cat) {
  const list = panel.querySelector(".emoji-list");
  list.innerHTML = "";
  let emojis = [];

  if (cat === "recent") {
    emojis = JSON.parse(localStorage.getItem("recentEmoji") || "[]");
  } else {
    emojis = emojiDB[cat];
  }

  emojis.forEach(e => {
    const span = document.createElement("span");
    span.textContent = e;
    list.appendChild(span);
  });
}

/******************
 * Insert Emoji
 ******************/
// Memperbarui textarea.value saat memproses insert emoji.
function insertEmoji(textarea, emoji) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  textarea.value =
    textarea.value.substring(0, start) +
    emoji +
    textarea.value.substring(end);
  textarea.focus();
}

/**************
 * Recent Emoji
 **************/
// Menyimpan recent emoji.
function saveRecentEmoji(emoji) {
  let r = JSON.parse(localStorage.getItem("recentEmoji") || "[]");
  r = r.filter(x => x !== emoji);
  r.unshift(emoji);
  r = r.slice(0, 20);
  localStorage.setItem("recentEmoji", JSON.stringify(r));
}

/****************
 * Search Emoji
 ****************/
document.addEventListener("keyup", /* Menangani peristiwa keyup saat dipicu pengguna atau halaman. */ function(e) {
  if (e.target.classList.contains("emoji-search")) {
    const panel = e.target.closest(".emoji-panel");
    const list = panel.querySelector(".emoji-list");
    const text = e.target.value;
    list.innerHTML = "";
    Object.values(emojiDB).flat().forEach(em => {
      if (em.includes(text)) {
        const span = document.createElement("span");
        span.textContent = em;
        list.appendChild(span);
      }
    });
  }
});

/*****************************************
 * AUTO CLEAR CACHE & REFRESH SAAT LOGIN
 *****************************************/

/*****************************************
 * Hapus cache browser (tanpa konfirmasi)
 ****************************************/
// Memproses auto clear browser cache dengan memanggil console.log().
function autoClearBrowserCache() {
  console.log('🗑️ Auto clear cache browser...');

  // Simpan data login sementara
  const tempUserId = localStorage.getItem('userId');
  const tempUserName = localStorage.getItem('userName');

  // Hapus semua localStorage yang terkait progress (tapi jangan hapus data login)
  const keysToRemove = [
    'progressData',
    'userProgress',
    'userProgressData',
    'completeProgress',
    'aksesList',
    'userToken',
    'userLevel'
  ];

  // Hapus keys yang sudah ditentukan
  for (var i = 0; i < keysToRemove.length; i++) {
    localStorage.removeItem(keysToRemove[i]);
  }

  // Hapus semua progress per user (jika ada userId)
  if (tempUserId) {
    localStorage.removeItem(`progressData_${tempUserId}`);
    localStorage.removeItem(`completeProgress_${tempUserId}`);
  }

  // Hapus semua data workout sementara
  for (var h = 1; h <= 10; h++) {
    localStorage.removeItem(`workoutSavedHari${h}`);
    localStorage.removeItem(`workoutHari${h}`);
    localStorage.removeItem(`materi_hari_${h}`);
    localStorage.removeItem(`mealplan_hari_${h}`);
    localStorage.removeItem(`water_hari_${h}_saved`);
    localStorage.removeItem(`water_hari_${h}_completed`);
    localStorage.removeItem(`workout_start_time_${h}`);
    localStorage.removeItem(`workout_stop_time_${h}`);
    localStorage.removeItem(`workout_kardio_type_${h}`);
    localStorage.removeItem(`workout_kardio_filename_${h}`);
    localStorage.removeItem(`workout_kardio_file_${h}`);
    localStorage.removeItem(`workout_status_${h}`);
    localStorage.removeItem(`resistance-${h}-`);
  }

  // Hapus juga data meal plan
  for (var h = 1; h <= 10; h++) {
    var mealTypes = ['sarapan', 'cemilanPagi', 'makanSiang', 'cemilanSore', 'makanMalam'];
    for (var m = 0; m < mealTypes.length; m++) {
      localStorage.removeItem(`meal_${h}_${mealTypes[m]}`);
      localStorage.removeItem(`mealFile_${h}_${mealTypes[m]}`);
    }
    localStorage.removeItem(`mealplanHari${h}`);
    localStorage.removeItem(`mealplan_hari_${h}`);
  }

  console.log('✅ Auto clear cache selesai');
}

/**************************************************
 * Refresh progress dari server (tanpa konfirmasi)
 **************************************************/
// Memperbarui script.src saat memproses auto refresh progres dari server.
function autoRefreshProgressFromServer() {
  console.log('🔄 Auto refresh progress dari server...');

  const userId = localStorage.getItem('userId');
  if (!userId) {
    console.log('⚠️ Tidak ada user ID, skip auto refresh');
    return;
  }

  // Panggil fetch progress dari server (ambil data terbaru)
  const callbackName = 'cb_auto_refresh_' + Date.now();
  const script = document.createElement('script');

  script.src =
    `${URL_dbProgram}?action=getLastProgress&userId=${encodeURIComponent(userId)}&callback=${callbackName}`;

  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function(response) {
    console.log('📡 Auto refresh response:', response);
    if (response && response.success) {
      // Update global progress
      window.userProgress = response;
      // Simpan ke localStorage
      localStorage.setItem(`progressData_${userId}`, JSON.stringify(response));
      localStorage.setItem('progressData', JSON.stringify(response));
      console.log('✅ Auto refresh progress berhasil');
    } else {
      console.log('⚠️ Auto refresh progress gagal');
    }
    document.body.removeChild(script);
    delete window[callbackName];
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function() {
    console.log('⚠️ Auto refresh progress - koneksi gagal');
    document.body.removeChild(script);
    delete window[callbackName];
  };

  document.body.appendChild(script);
}

/*********************************************
 * Fungsi utama yang dijalankan saat login
 * Menggabungkan clear cache dan refresh data
 *********************************************/
// Memproses saat pengguna login dengan memanggil console.log().
async function onUserLogin() {
  console.log('🔐 User login detected - menjalankan auto clear & refresh...');

  // 1. Hapus cache browser
  autoClearBrowserCache();

  // 2. Tunggu sebentar lalu jalankan setupAllComponents() untuk refresh semua data
  setTimeout(async function() {
    console.log('🔄 Menjalankan setup ulang semua komponen...');
    await setupAllComponents();
  }, 500);
}

/*********************************************************
 *  FITUR QUIZ DAN DOWNLOAD SERTIFIKAT FIT CHALLENGE
 *********************************************************/

// ===== STATE VARIABLES =====
let _quizState = {
  modal: null,
  questions: [],
  jawaban: {},
  nilaiPerSoal: 10,
  totalNilai: 100,
  currentScore: 0,
  userData: null,
  listenersAttached: false,
  initialized: false
};

// ===== UTILITAS =====
// Menentukan kuis shuffle array melalui arr.slice().
function _quizShuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Menyiapkan nilai kuis normalize dari s.
function _quizNormalize(s) {
  return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

// Menentukan kuis is jawaban benar melalui _quizNormalize().
function _quizIsJawabanBenar(userPilihan, jawabanBenar, daftarPilihan) {
  if (!userPilihan || !jawabanBenar) return false;

  const uNorm = _quizNormalize(userPilihan);
  const bNorm = _quizNormalize(jawabanBenar);

  if (uNorm === bNorm) return true;

  // Format 1: jawabanBenar HANYA huruf A/B/C/D (1 karakter) → map ke pilihan[index]
  const hurufOnly = bNorm.match(/^([a-d])$/);
  if (hurufOnly && daftarPilihan && daftarPilihan.length) {
    const mapHuruf = {
      a: 0,
      b: 1,
      c: 2,
      d: 3
    };
    const idx = mapHuruf[hurufOnly[1]];
    if (idx !== undefined && daftarPilihan[idx] !== undefined) {
      if (_quizNormalize(daftarPilihan[idx]) === uNorm) return true;
    }
  }

  // Format 2: jawabanBenar = "A. xxx" / "B) xxx" → ambil huruf lalu map ke pilihan[index]
  const hurufPrefix = bNorm.match(/^([a-d])[\.\)]/);
  if (hurufPrefix && daftarPilihan && daftarPilihan.length) {
    const mapHuruf = {
      a: 0,
      b: 1,
      c: 2,
      d: 3
    };
    const idx = mapHuruf[hurufPrefix[1]];
    if (idx !== undefined && daftarPilihan[idx] !== undefined) {
      if (_quizNormalize(daftarPilihan[idx]) === uNorm) return true;
    }
  }

  // Format 3: user memilih label "A. pilihan" → cocokkan hurufnya ke jawaban benar (huruf/teks)
  const hUser = uNorm.match(/^([a-d])[\.\)]\s*(.*)$/);
  if (hUser && daftarPilihan && daftarPilihan.length) {
    const mapHuruf = {
      a: 0,
      b: 1,
      c: 2,
      d: 3
    };
    const idx = mapHuruf[hUser[1]];
    if (idx !== undefined && daftarPilihan[idx] !== undefined) {
      const pilihanTeksNorm = _quizNormalize(daftarPilihan[idx]);
      if (pilihanTeksNorm === bNorm) return true;
      // jika jawabanBenar juga berformat huruf only / huruf prefix → bandingkan hurufnya
      const hBenar = bNorm.match(/^([a-d])([\.\)]|$)/);
      if (hBenar && hBenar[1] === hUser[1]) return true;
    }
  }

  return false;
}

/**
 * Mendapatkan TEKS jawaban benar dari jawabanBenar (bisa A/B/C/D, A. xxx, atau teks langsung)
 */
// Menentukan kuis get teks jawaban benar melalui _quizNormalize().
function _quizGetTeksJawabanBenar(jawabanBenar, daftarPilihan) {
  if (!jawabanBenar) return '';
  const bNorm = _quizNormalize(jawabanBenar);
  const mapHuruf = {
    a: 0,
    b: 1,
    c: 2,
    d: 3
  };

  const h = bNorm.match(/^([a-d])([\.\)]|$)/);
  if (h && daftarPilihan && daftarPilihan.length) {
    const idx = mapHuruf[h[1]];
    if (idx !== undefined && daftarPilihan[idx] !== undefined) {
      const label = h[1].toUpperCase();
      return label + '. ' + String(daftarPilihan[idx]);
    }
  }
  return String(jawabanBenar);
}

// ===== INISIALISASI MODAL & EVENT LISTENER =====
// Memperbarui _quizState.initialized saat memproses kuis init dialog.
function _quizInitModal() {
  if (_quizState.initialized) return;
  _quizState.initialized = true;

  try {
    const modalEl = document.getElementById('quizSertifikatModal');
    if (modalEl && typeof bootstrap !== 'undefined') {
      _quizState.modal = new bootstrap.Modal(modalEl, {
        backdrop: 'static',
        keyboard: false
      });
    }
  } catch (e) {
    console.warn('Gagal init modal quiz:', e);
  }

  if (_quizState.listenersAttached) return;
  _quizState.listenersAttached = true;

  const closeBtn = document.getElementById('quizSertifikatCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', _quizTutupModal);

  const closeFooter = document.getElementById('quizCloseFooterBtn');
  if (closeFooter) closeFooter.addEventListener('click', _quizTutupModal);

  const submitBtn = document.getElementById('quizSubmitBtn');
  if (submitBtn) submitBtn.addEventListener('click', _quizSubmitJawaban);

  const ulangiBtn = document.getElementById('quizUlangiBtn');
  if (ulangiBtn) ulangiBtn.addEventListener('click', _quizUlangi);

  const lanjutBtn = document.getElementById('quizLanjutDownloadBtn');
  if (lanjutBtn) lanjutBtn.addEventListener('click', _quizLanjutDownload);
}

// ===== TAMPILKAN / SEMBUNYIKAN BOX =====
// Memperbarui el.style.display saat memproses kuis show box.
function _quizShowBox(which) {
  const boxes = ['quizStatusBox', 'quizContentBox', 'quizResultBox'];
  boxes.forEach(function(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.display = (id === which) ? '' : 'none';
  });

  const modalDialog = document.querySelector('#quizSertifikatModal .modal-dialog');
  if (modalDialog) {
    modalDialog.classList.remove('modal-sm', 'modal-md', 'modal-lg', 'modal-xl');
    if (which === 'quizStatusBox') {
      modalDialog.classList.add('modal-md');
    } else {
      modalDialog.classList.add('modal-lg');
    }
  }
}

// Memperbarui msgBox.textContent saat memproses kuis set status pesan.
function _quizSetStatusMessage(msg, showSpinner) {
  const msgBox = document.getElementById('quizStatusMessage');
  const spinner = document.getElementById('quizLoadingSpinner');
  if (msgBox) msgBox.textContent = msg || '';
  if (spinner) spinner.style.display = showSpinner ? '' : 'none';
}

// ===== TUTUP MODAL =====
// Memproses kuis tutup dialog dengan memanggil _quizState.modal.hide().
function _quizTutupModal() {
  if (_quizState.modal) {
    try {
      _quizState.modal.hide();
    } catch (e) {}
  }
}

// Memproses kuis buka dialog dengan memanggil _quizInitModal().
function _quizBukaModal() {
  _quizInitModal();
  if (_quizState.modal) {
    try {
      _quizState.modal.show();
    } catch (e) {}
  }
}

// ===== ENTRY POINT: DIPANGGIL OLEH TOMBOL DOWNLOAD SERTIFIKAT =====
// Membuka dialog kuis sertifikat.
function bukaModalQuizSertifikat() {
  _quizInitModal();

  const userId = localStorage.getItem('userId');
  if (!userId) {
    showMessage('error', 'Sesi login tidak ditemukan. Silakan login kembali.', 4500);
    return;
  }

  _quizBukaModal();
  _quizShowBox('quizStatusBox');
  _quizSetStatusMessage(
    'Sebelum Download Sertifikat, terlebih dahulu selesaikan Quiz, untuk mengetahui sejauh mana pemahaman Anda dalam memahami modoul-modul yang ada pada Program FIT Challange',
    4000);

  _quizResetFooterButtons();

  kirimKeServer({
    action: 'getUserForSertifikat',
    userId: userId
  }, function(res) {
    if (!res || res.status !== 'success') {
      _quizSetStatusMessage((res && res.message) || 'Gagal memuat data user. Coba lagi.',
        false);
      console.error('getUserForSertifikat gagal:', res);
      return;
    }
    _quizState.userData = res;

    const btn = document.getElementById('btnDownloadSertifikat');
    if (res.sudahDownload) {
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-check-circle"></i> Sertifikat Sudah Diunduh';
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-primary');
      }
      _quizShowBox('quizStatusBox');
      let info = '<i class="fas fa-check-circle text-success me-1"></i>';
      info += '<strong>Anda sudah pernah mendownload sertifikat.</strong><br>';
      if (res.linkSertifikat) {
        info += '<a href="' + res.linkSertifikat +
          '" target="_blank" class="btn btn-sm btn-outline-primary mt-2">';
        info += '<i class="fas fa-external-link-alt"></i> Buka Kembali Sertifikat</a>';
      }
      document.getElementById('quizStatusMessage').innerHTML = info;
      const sp = document.getElementById('quizLoadingSpinner');
      if (sp) sp.style.display = 'none';
      const lanjut = document.getElementById('quizLanjutDownloadBtn');
      if (lanjut) {
        lanjut.disabled = true;
      }
      return;
    }

    _quizLoadSoal();
  });
}

// Memperbarui submit.style.display saat memproses kuis reset footer buttons.
function _quizResetFooterButtons() {
  const submit = document.getElementById('quizSubmitBtn');
  const ulangi = document.getElementById('quizUlangiBtn');
  const lanjut = document.getElementById('quizLanjutDownloadBtn');
  if (submit) submit.style.display = 'none';
  if (ulangi) ulangi.style.display = 'none';
  if (lanjut) {
    lanjut.style.display = '';
    lanjut.disabled = true;
    lanjut.innerHTML = '<i class="fas fa-cloud-download-alt"></i> Lanjut Download';
  }
}

// ===== LOAD SOAL QUIZ DARI SERVER =====
// Memperbarui _quizState.questions saat memproses kuis load soal.
function _quizLoadSoal() {
  _quizShowBox('quizStatusBox');
  // _quizSetStatusMessage('Memuat soal quiz...', true); 
  _quizResetFooterButtons();

  kirimKeServer({
    action: 'getQuizQuestions'
  }, function(res) {
    if (!res || res.status !== 'success' || !res.questions || !res.questions.length) {
      _quizSetStatusMessage(
        (res && res.message) ||
        'Gagal memuat soal quiz (tidak ada data). Hubungi admin.',
        false
      );
      console.error('getQuizQuestions gagal:', res);
      return;
    }

    const soal = res.questions;
    _quizState.questions = soal;
    _quizState.nilaiPerSoal = Math.round((100 / soal.length) * 100) / 100;
    _quizState.totalNilai = 100;
    _quizState.jawaban = {};

    const tSoal = document.getElementById('quizTotalSoal');
    const tNil = document.getElementById('quizNilaiPerSoal');
    if (tSoal) tSoal.textContent = soal.length;
    if (tNil) tNil.textContent = _quizState.nilaiPerSoal;

    const soalAcak = _quizShuffleArray(soal);
    _quizRenderSoal(soalAcak);

    _quizUpdateTerjawab();
    _quizShowBox('quizContentBox');
    const submit = document.getElementById('quizSubmitBtn');
    if (submit) submit.style.display = 'inline-flex';
  });
}

// ===== RENDER SOAL KE DOM =====
// Memperbarui html saat memproses kuis render soal.
function _quizRenderSoal(soalAcak) {
  const container = document.getElementById('quizSoalContainer');
  if (!container) return;

  const labelHuruf = ['A', 'B', 'C', 'D', 'E', 'F'];

  let html = '';
  soalAcak.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(soal, urutanIdx) {
    const noTampil = urutanIdx + 1;

    // HANYA urutan soal yang diacak. PILIHAN TIDAK DIACAK → urutan TETAP
    // A = pilihan[0], B = pilihan[1], C = pilihan[2], D = pilihan[3] (sesuai kolom sheet E-H)
    const daftarPilihan = (soal.pilihan && soal.pilihan.length) ? soal.pilihan.slice() :
  [];

    html += '<div class="quiz-question-card">';
    html += '<div class="quiz-question-text">';
    html += '<span class="quiz-question-number">' + noTampil + '</span>';
    html += (soal.pertanyaan || '');
    html += '</div>';

    daftarPilihan.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(pil, pilIdx) {
      const idRad = 'q_' + urutanIdx + '_' + pilIdx;
      const huruf = labelHuruf[pilIdx] || String(pilIdx + 1);
      const pilTeks = String(pil);
      // Value disimpan DENGAN prefix huruf "A. teks" agar saat review user
      // tahu jawabannya huruf apa, dan matching jawaban benar lebih jelas.
      const nilaiValue = huruf + '. ' + pilTeks;
      html += '<label class="quiz-option" for="' + idRad + '" data-urut="' +
        urutanIdx + '">';
      html += '<input type="radio" name="quiz_opt_' + urutanIdx + '" id="' + idRad +
        '" ';
      html += 'value="' + nilaiValue.replace(/"/g, '&quot;') + '" data-urut="' +
        urutanIdx + '" data-huruf="' + huruf + '">';
      html += '<strong style="color:#004499; margin-right:4px;">' + huruf +
        '.</strong>' + pilTeks;
      html += '</label>';
    });

    html += '</div>';
  });

  container.innerHTML = html;

  container.querySelectorAll('.quiz-option').forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(label) {
    label.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function() {
      const input = this.querySelector('input[type="radio"]');
      if (!input) return;
      const urut = parseInt(input.dataset.urut, 10);
      const val = input.value;
      _quizState.jawaban[urut] = val;

      const groupName = input.name;
      container.querySelectorAll('label.quiz-option input[name="' + groupName + '"]')
        .forEach(function(r) {
          const lab = r.closest('label.quiz-option');
          if (lab) lab.classList.remove('selected');
        });
      label.classList.add('selected');
      _quizUpdateTerjawab();
      _quizHideInlineAlert();
    });
  });
}

// Memperbarui el.textContent saat memproses kuis update terjawab.
function _quizUpdateTerjawab() {
  const terjawab = Object.keys(_quizState.jawaban).length;
  const el = document.getElementById('quizTerjawab');
  if (el) el.textContent = terjawab;
}

// ===== UTIL: Tampil/sembunyikan inline alert di dalam modal =====
// Memperbarui txt.textContent saat memproses kuis show inline alert.
function _quizShowInlineAlert(pesan, durasiMs) {
  const box = document.getElementById('quizInlineAlert');
  const txt = document.getElementById('quizInlineAlertText');
  if (!box || !txt) return;
  txt.textContent = pesan;
  box.classList.add('show');
  try {
    box.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  } catch (e) {}
  if (_quizState._inlineTimer) clearTimeout(_quizState._inlineTimer);
  if (!durasiMs || durasiMs <= 0) return;
  _quizState._inlineTimer = setTimeout(function() {
    box.classList.remove('show');
  }, durasiMs);
}

// Memperbarui _quizState._inlineTimer saat memproses kuis hide inline alert.
function _quizHideInlineAlert() {
  const box = document.getElementById('quizInlineAlert');
  if (box) box.classList.remove('show');
  if (_quizState._inlineTimer) {
    clearTimeout(_quizState._inlineTimer);
    _quizState._inlineTimer = null;
  }
}

// ===== SUBMIT JAWABAN & HITUNG NILAI =====
// Memperbarui pertanyaanText saat memproses kuis pengiriman jawaban.
function _quizSubmitJawaban() {
  const totalSoal = _quizState.questions.length;
  const terjawab = Object.keys(_quizState.jawaban).length;

  if (terjawab < totalSoal) {
    const msg = 'Lengkapi soal yang belum terjawab. Soal terjawab: ' + terjawab + ' / ' +
      totalSoal + '.';
    showMessage('warning', msg, 5500);
    _quizShowInlineAlert(msg + ' Silakan klik semua pilihan jawaban sebelum mengirim.', 7000);
    return;
  }
  _quizHideInlineAlert();

  let benar = 0;
  const soalSalahList = [];
  const soalContainer = document.getElementById('quizSoalContainer');
  const cards = soalContainer ? soalContainer.querySelectorAll('.quiz-question-card') : [];

  cards.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(card, urutanIdx) {
    const qTextEl = card.querySelector('.quiz-question-text');
    let pertanyaanText = '';
    if (qTextEl) {
      const badge = qTextEl.querySelector('.quiz-question-number');
      if (badge) {
        const clone = qTextEl.cloneNode(true);
        const b = clone.querySelector('.quiz-question-number');
        if (b) b.remove();
        pertanyaanText = clone.textContent || '';
      } else {
        pertanyaanText = qTextEl.textContent || '';
      }
    }
    const userJawaban = _quizState.jawaban[urutanIdx] || '';

    const originalQ = _quizState.questions.find(function(q) {
      const normQ = _quizNormalize(q.pertanyaan);
      const normP = _quizNormalize(pertanyaanText);
      return normQ && normP && (normQ === normP || normP.indexOf(normQ) !== -1 || normQ
        .indexOf(normP) !== -1);
    });

    if (originalQ) {
      if (_quizIsJawabanBenar(userJawaban, originalQ.jawabanBenar, originalQ.pilihan)) {
        benar += 1;
      } else {
        soalSalahList.push({
          noTampil: urutanIdx + 1,
          pertanyaan: originalQ.pertanyaan,
          jawabanUser: userJawaban,
          jawabanBenar: originalQ.jawabanBenar,
          jawabanBenarTeks: _quizGetTeksJawabanBenar(originalQ.jawabanBenar, originalQ
            .pilihan),
          jawabanPenjelasan: originalQ.jawabanPenjelasan || '',
          pembahasan: originalQ.pembahasan || '',
          pilihanAsli: originalQ.pilihan || []
        });
      }
    } else {
      console.warn('Soal tidak ditemukan di daftar asli:', pertanyaanText.substring(0,
      50));
    }
  });

  const nilai = Math.round(benar * _quizState.nilaiPerSoal * 100) / 100;
  _quizState.currentScore = nilai;

  _quizTampilkanHasil(nilai, benar, totalSoal, soalSalahList);
}

// Memperbarui html saat memproses kuis tampilkan hasil.
function _quizTampilkanHasil(nilai, benar, total, soalSalahList) {
  const box = document.getElementById('quizResultBox');
  if (!box) return;

  const passed = (nilai >= 100);
  const punyaReview = (!passed && soalSalahList && soalSalahList.length > 0);

  let html = '';
  html += '<div class="quiz-result-box ' + (passed ? 'passed' : 'failed') + '">';
  if (passed) {
    html += '<div style="font-size:3rem; color:#155724;"><i class="fas fa-trophy"></i></div>';
    html += '<div class="quiz-score passed">' + nilai + ' / 100</div>';
    html += '<div class="mt-2 fw-bold text-success">SELAMAT! Jawaban Anda BENAR SEMUA.</div>';
    html += '<div class="mt-1 small text-muted">Benar: ' + benar + ' dari ' + total +
      ' soal</div>';
  } else {
    html +=
      '<div style="font-size:3rem; color:#721c24;"><i class="fas fa-times-circle"></i></div>';
    html += '<div class="quiz-score failed">' + nilai + ' / 100</div>';
    html += '<div class="mt-2 fw-bold text-danger">Nilai belum mencapai 100.</div>';
    html += '<div class="mt-1 small text-muted">Benar: ' + benar + ' dari ' + total +
      ' soal &nbsp;·&nbsp; <span class="text-danger fw-bold">Salah: ' + (total - benar) +
      ' soal</span></div>';
    html +=
      '<div class="mt-2 small">Silakan pelajari <b>Review Soal Salah</b> di bawah ini, lalu klik tombol <b>Ulangi Quiz</b> (soal diacak lagi urutannya).</div>';
  }
  html += '</div>';

  if (punyaReview) {
    html += '<div class="mt-4">';
    html += '<div class="quiz-review-title">';
    html += '<i class="fas fa-exclamation-triangle me-2"></i>REVIEW SOAL YANG SALAH (' +
      soalSalahList.length + ' soal) · Pelajari sebelum mengulangi quiz';
    html += '</div>';

    soalSalahList.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function(item) {
      html += '<div class="quiz-review-card">';
      html += '<div class="quiz-review-q">';
      html += '<span class="badge bg-danger me-2">No. ' + item.noTampil + '</span>';
      html += (item.pertanyaan || '');
      html += '</div>';
      html += '<div class="quiz-review-user">';
      html += '<i class="fas fa-times-circle me-1"></i><b>Jawaban Anda:</b> ' + (item
        .jawabanUser || '(tidak dijawab)');
      html += '</div>';
      html += '<div class="quiz-review-benar">';
      html += '<i class="fas fa-check-circle me-1"></i><b>Jawaban Benar:</b> ' + (item
        .jawabanBenarTeks || item.jawabanBenar || '-');
      html += '</div>';
      if (item.jawabanPenjelasan && item.jawabanPenjelasan.trim() !== '') {
        html += '<div class="quiz-review-penjelasan mt-2">';
        html +=
          '<i class="fas fa-info-circle me-1 text-info"></i><b>JAWABAN (Penjelasan):</b><br>';
        html += item.jawabanPenjelasan;
        html += '</div>';
      }
      if (item.pembahasan && item.pembahasan.trim() !== '') {
        html += '<div class="quiz-review-pembahasan mt-1">';
        html += '<i class="fas fa-book me-1 text-purple"></i><b>PEMBAHASAN:</b><br>';
        html += item.pembahasan;
        html += '</div>';
      }
      html += '</div>';
    });

    html += '</div>';
  }

  box.innerHTML = html;
  _quizShowBox('quizResultBox');

  const submit = document.getElementById('quizSubmitBtn');
  const ulangi = document.getElementById('quizUlangiBtn');
  const lanjut = document.getElementById('quizLanjutDownloadBtn');

  if (passed) {
    if (submit) submit.style.display = 'none';
    if (ulangi) ulangi.style.display = 'none';
    if (lanjut) {
      lanjut.style.display = 'inline-flex';
      lanjut.disabled = false;
    }
  } else {
    if (submit) submit.style.display = 'none';
    if (ulangi) ulangi.style.display = 'inline-flex';
    if (lanjut) {
      lanjut.style.display = 'inline-flex';
      lanjut.disabled = true;
    }
  }
}

// ===== ULANGI QUIZ (ACAK LAGI) =====
// Memperbarui submit.style.display saat memproses kuis ulangi.
function _quizUlangi() {
  const submit = document.getElementById('quizSubmitBtn');
  const lanjut = document.getElementById('quizLanjutDownloadBtn');
  if (submit) submit.style.display = 'none';
  if (lanjut) {
    lanjut.style.display = 'inline-flex';
    lanjut.disabled = true;
  }
  _quizState.jawaban = {};
  _quizState.currentScore = 0;
  _quizLoadSoal();
}

// ===== LANJUT DOWNLOAD SERTIFIKAT (SETELAH NILAI 100) =====
// Memperbarui lanjutBtn.disabled saat memproses kuis lanjut download.
function _quizLanjutDownload() {
  const userId = localStorage.getItem('userId');
  if (!userId) {
    showMessage('error', 'Sesi login tidak ditemukan.', 4500);
    return;
  }

  const lanjutBtn = document.getElementById('quizLanjutDownloadBtn');
  if (lanjutBtn) {
    lanjutBtn.disabled = true;
    lanjutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
  }

  kirimKeServer({
    action: 'prosesDownloadSertifikat',
    userId: userId
  }, function(res) {
    if (!res || res.status !== 'success') {
      showMessage('error', 'Gagal mendownload sertifikat: ' +
        ((res && res.message) || 'Kesalahan tidak diketahui'), 6000);
      console.error('prosesDownloadSertifikat gagal:', res);
      if (lanjutBtn) {
        lanjutBtn.disabled = false;
        lanjutBtn.innerHTML = '<i class="fas fa-cloud-download-alt"></i> Lanjut Download';
      }
      return;
    }

    try {
      if (res.downloadUrl) {
        const a = document.createElement('a');
        a.href = res.downloadUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        if (res.namaFile) a.download = res.namaFile;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else if (res.fileUrl) {
        window.open(res.fileUrl, '_blank', 'noopener');
      }
    } catch (e) {
      console.warn('Gagal trigger auto-download:', e);
    }

    _quizTutupModal();
    setTimeout(function() {
      showMessage('success', (res.message || 'Sertifikat berhasil terdownload') +
        (res.namaFile ? ' (' + res.namaFile + ')' : ''), 6500);
    }, 350);

    const btnSertif = document.getElementById('btnDownloadSertifikat');
    if (btnSertif) {
      btnSertif.disabled = true;
      btnSertif.innerHTML = '<i class="fas fa-check-circle"></i> Sertifikat Sudah Diunduh';
      btnSertif.classList.remove('btn-primary');
      btnSertif.classList.add('btn-primary');
    }
  });
}