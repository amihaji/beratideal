// R67.63 | 2 Januari 2027 | Foto makanan melalui tautan dan dashboard.
// R67.57 | 1 Januari 2027 | Pisahkan WA Coach dan Sponsor untuk pengiriman peserta.
// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.38 | 23 Desember 2026 | Muat Fit Tracker dulu, menu lainnya saat dibuka.
/**
 * Code.gs | FIT Challenge | R67.30 | 23 Desember 2026
 * Portal.html di Drive hanya untuk jalur lama. Website menggunakan prog10hari.html.
 * Verifikasi SHA-256 dan aturan login tetap sama.
 * Jalankan periksaPortal sebelum memperbarui deployment lama.
 */
// Memeriksa kesiapan templat portal dan dependensi sebelum penerapan.
function periksaPortal() {
  const html = siapkan_(true, null, true);
  if (!html) throw Error('Portal kosong.');
  console.log('Portal peserta OK. Struktur tabel, FILES32 dan SHA-256 sesuai.');
}

/* FIT Challenge R67.20 | Code.gs | Publikasi R67.16 dan sertifikat R67.17 */
/**
 * Membaca permintaan JSON dari halaman login dan meneruskannya ke fitApi.
 * Masukan: e berisi isi POST dari browser.
 * Hasil: Respons JSON, termasuk portal bila login berhasil.
 */
// Menangani permintaan web portal.
function prosesPermintaanWeb_(e) {
  let out = {
    ok: false,
    message: 'Data tidak valid.'
  };
  try {
    const request = JSON.parse(e.postData.contents);
    // R67.48 | Login baru memuat prog10hari.html sendiri. Klien lama tetap didukung.
    if (request.client === 'web36') {
      out = fitApi(request);
      if (out.ok && request.op === 'login') {
        if (request.kelasLokal !== true && !['admin', 'member'].includes(out.role))
          out.portal = siapkan_(true, null, true);
      }
    }
  } catch (err) {
    out = {
      ok: false,
      message: 'Aplikasi belum dapat dimuat. Silakan coba kembali.'
    };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Memilih jalur JSON atau formulir login biasa.
 * Masukan: e adalah peristiwa POST dari Apps Script.
 * Hasil: Respons JSON atau halaman HTML.
 */
// Memproses data yang dikirim melalui HTTP POST.
function doPost(e) {
  if (
    e &&
    e.postData &&
    /^text\/plain/i.test(e.postData.type || '') &&
    !e.queryString
  ) {
    return prosesPermintaanWeb_(e);
  }
  const input = (e && e.parameter) || {};
  const result =
    e && e.postData && !e.queryString && e.postData.length <= 5000
      ? fitApi({
          op: 'login',
          id: input.uid,
          pass: input.password
        })
      : null;
  if (!result || !result.ok || !/^([a-f0-9-]{72})$/i.test(result.token || '')) {
    const msg =
      result && String(result.message).startsWith('Terlalu banyak')
        ? 'Terlalu banyak percobaan. Coba lagi dalam 10 menit.'
        : 'Login belum berhasil. Periksa User ID, password, dan akses akun.';
    return HtmlService.createHtmlOutput(
      '<main style="font:16px/1.6 system-ui;color:#12395e;max-width:380px;margin:12vh auto;padding:22px"><h2>Beratidealku</h2><p>' +
        msg +
        '</p><a href="https://www.beratidealku.com/loginBeratideal.html" target="_top">Kembali ke Login</a></main>'
    )
      .setTitle('Login | Beratidealku')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  return siapkan_(true, result.token)
    .setTitle('Beratidealku')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Memilih beranda atau halaman login.
 * Masukan: e memuat parameter page pada URL.
 * Hasil: Halaman HTML sesuai permintaan.
 */
// Menangani permintaan HTTP GET yang masuk ke aplikasi web.
function doGet(e) {
  if (e?.parameter?.page === 'beranda') {
    const b = DriveApp.getFileById('12T6WEmolWx0d9dQ7jz03KEwdAVKQEt1a').getBlob();
    const sha = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, b.getBytes())
      .map((n) => ('0' + (n & 255).toString(16)).slice(-2))
      .join('');
    require_(
      sha === '08cc5b1802fddc241e1ebfee67efd4b25afdf821e5b1c9431c1705976589561c',
      'Salinan halaman berubah.'
    );
    return HtmlService.createHtmlOutput(
      b.getDataAsString('UTF-8').replaceAll('FITURL27', ScriptApp.getService().getUrl())
    )
      .setTitle('Beratidealku | FIT Challenge')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  return siapkan_(true)
    .setTitle('Beratidealku | Login')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Memeriksa struktur data dan berkas portal, lalu menyiapkan halaman.
 * Masukan: web menandai akses web, entryToken membawa sesi, htmlMentah meminta HTML mentah.
 * Hasil: Teks HTML atau objek HtmlOutput.
 */
// Membaca dan memeriksa berkas HTML portal peserta.
function siapkan_(web = false, entryToken = null, htmlMentah = false) {
  require_(
    sheet_('PROGRAM').getRange('BB1').getValue() === 'R21 JSON' &&
      sheet_('FEEDBACK') &&
      sheet_('HASIL_QUIZ'),
    'Periksa struktur tabel peserta.'
  );
  const file = DriveApp.getFileById('12QQ0qvUPmHsj9RA2SvRke6zdl3f131Cs').getBlob();
  const sha = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    file.getBytes()
  )
    .map((n) => ('0' + (n & 255).toString(16)).slice(-2))
    .join('');
  // Cocokkan sidik berkas portal sebelum mengirim HTML ke browser.
  require_(
    sha === 'bec9ff9bf105606be781c3d3d927c891f5a5071888721b475128d1f486230e19',
    'File tampilan berubah. Gunakan templat portal lama yang sesuai.'
  );
  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty('FILES32')) {
    require_(!web, 'Kelas sedang disiapkan.');
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      if (!properties.getProperty('FILES32')) {
        properties.setProperty(
          'FILES32',
          DriveApp.createFolder('FIT Challenge - Foto Peserta').getId()
        );
      }
    } finally {
      lock.releaseLock();
    }
  }
  if (htmlMentah) {
    return file.getDataAsString('UTF-8');
  }
  const url = ScriptApp.getService().getUrl() || '';
  // Pertahankan teks penanda persis seperti templat lama di Drive.
  const html = file
    .getDataAsString('UTF-8')
    .replaceAll('fitID31', 'fitID32')
    .replace(
      'Contoh hari yang sudah selesai. Foto dan keterangan lama tidak tersedia dalam simulasi.',
      'Meal Plan sudah selesai di kelas sebelumnya.'
    )
    .replace(
      '<script>const paths',
      '<script>window.loginURL26=' + JSON.stringify(url) + ';const paths'
    );
  if (entryToken) {
    const marker = 'let session21=(()=>{';
    const end = ',remote={},quizItems=';
    const start = html.indexOf(marker);
    const stop = html.indexOf(end, start);
    require_(start > 0 && stop > start, 'Periksa versi login.');
    const init =
      'let session21=(()=>{const t=' +
      JSON.stringify(entryToken) +
      ";try{sessionStorage.setItem('fitID34',t)}catch{}return t})()";
    return HtmlService.createHtmlOutput(
      (html.slice(0, start) + init + html.slice(stop)).replaceAll('fitID33', 'fitID34')
    );
  }
  return HtmlService.createHtmlOutput(html.replaceAll('fitID33', 'fitID34'));
}

/**
 * Memeriksa sesi dan peran sebelum meneruskan operasi ke fungsi tujuan.
 * Masukan: request.op menentukan operasi. Token diperlukan setelah login.
 * Hasil: Objek dengan ok dan hasil operasi atau pesan kesalahan.
 */
// Meneruskan permintaan portal ke operasi yang sesuai.
function fitApi(request) {
  let tahap = 'D01 sesi';
  try {
    require_(
      PropertiesService.getScriptProperties().getProperty('READY32') === 'yes',
      'Kelas belum aktif.'
    );
    const c = CacheService.getScriptCache();
    const binding = 'web34';
    require_(
      [
        'publish6716',
        'material6716',
        'manage64',
        'profile',
        'dashboard',
        'login',
        'logout',
        'fotoPublik',
        'catatanMeal',
        'fotoMealWA',
        'pesanWA',
        'video',
        'photo',
        'load',
        'feedback',
        'quiz',
        'certificate',
        'write'
      ].includes(request.op)
    );
    // Tautan baru hanya memberikan satu foto. Semua operasi lain tetap memakai sesi.
    if (request.op === 'fotoPublik') return fotoPublik_(request.kode);
    if (request.op === 'login') {
      const result = loginPengguna_(request, c, binding);
      if (result.ok && request.dashboard64 === true) {
        const s = readSession_(result, c, binding).session;
        result.role = s.role;
        if (s.role === 'peserta') result.product64 = tujuanProdukPeserta_(s.id);
      }
      return result;
    }
    const { key, session } = readSession_(request, c, binding);
    if (request.op === 'logout') {
      c.remove(key);
      return {
        ok: true
      };
    }
    // Baca ulang hak akses agar perubahan peran langsung terdeteksi.
    tahap = 'D02 akun';
    const user = bacaAkun_(session.id.slice(4));
    require_(
      user && session.role === user.role && session.id === user.id,
      'Sesi berakhir. Masuk kembali.'
    );
    // R67.61 | Hanya penerima yang sudah login dapat membuka foto WA.
    // Sesi dan peran telah dibaca ulang. Batasi juga setiap baris di server.
    if (request.op === 'catatanMeal') return catatanMeal_(user, request);
    if (request.op === 'fotoMealWA') return lihatFotoMealWA_(user, request.kode);
    if (request.op === 'publish6716') return terbitkanMateriKuis_(user, request);
    if (request.op === 'manage64') {
      tahap = 'D03 Dashboard.gs';
      const response = kelolaDashboard_(user, request);
      if (
        !response.fitOnly &&
        user.role === 'admin' &&
        !request.change &&
        !request.asset
      ) {
        // Metadata publikasi bersifat tambahan. Jangan tampilkan kontrol jika rusak.
        try {
          response.live = ringkasanPublikasi_(bacaPublikasi_());
        } catch (err) {
          console.warn('D04 Periksa Publikasi.gs dan LIVE6716');
          response.live = null;
        }
      }
      return response;
    }
    if (request.op === 'profile') {
      return {
        ok: true,
        role: user.role,
        userId: user.userId,
        userHP: user.userHP,
        userName: user.name,
        access: user.access
      };
    }
    if (user.role !== 'peserta') {
      require_(request.op === 'dashboard', 'Akses ditolak.');
      const dashboard = DriveApp.getFileById(
        '18G43E2T1avcIcXpURIv1b3Fvx0fL5iM4'
      ).getBlob();
      const sha = Utilities.computeDigest(
        Utilities.DigestAlgorithm.SHA_256,
        dashboard.getBytes()
      )
        .map((n) => ('0' + (n & 255).toString(16)).slice(-2))
        .join('');
      require_(
        sha === '5c9cfb47b08a481af1c99e37ad465e74254132159041bcfd63b0162cb024d8ba',
        'Periksa berkas dashboard.'
      );
      return {
        ok: true,
        html: dashboard
          .getDataAsString('UTF-8')
          .replaceAll('{{ROLE33}}', user.role === 'admin' ? 'Admin' : 'Member')
      };
    }
    require_(request.op !== 'dashboard', 'Akses ditolak.');
    if (request.op === 'video') {
      require_(
        /^(panduan|intro[1-3]|hari([1-9]|10)|resep([1-9]|1[0-9]|2[0-6]))$/.test(
          request.media
        )
      );
      const source = PropertiesService.getScriptProperties().getProperty(
        'VIDEO_' + request.media
      );
      if (!source && request.media.startsWith('resep')) {
        return {
          ok: true,
          video: null
        };
      }
      const file = DriveApp.getFileById(source || '1bqRwDogOPOvv-vyzMMGxaOETsLG_kPqC');
      require_(file.getSize() < 12000000, 'Berkas terlalu besar.');
      return {
        ok: true,
        sample: !source,
        video: Utilities.base64Encode(file.getBlob().getBytes())
      };
    }
    if (['photo', 'load', 'material6716'].includes(request.op)) {
      return {
        ok: true,
        ...prosesAktivitasKelas_(user, request)
      };
    }
    // Kunci proses tulis agar dua permintaan tidak mengubah baris bersamaan.
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      return {
        ok: true,
        ...prosesAktivitasKelas_(user, request)
      };
    } finally {
      SpreadsheetApp.flush();
      lock.releaseLock();
    }
  } catch (e) {
    return {
      ok: false,
      message: e.fit
        ? e.message.slice(0, 220)
        : request && request.op === 'manage64'
          ? 'Dashboard gagal dimuat. Periksa ' + tahap + '.'
          : 'Layanan belum tersedia. Silakan coba kembali.'
    };
  }
}
