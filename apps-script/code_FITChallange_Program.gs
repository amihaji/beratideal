// R67.59 | 2 Januari 2027 | Diagnostik Fonnte dari editor gsFITChallenge.
// Jalankan periksaFonnte sebagai pemilik. Tidak mengirim WA atau mengubah data.
// Token, nomor, foto, isi pesan dan respons mentah tidak dicetak ke log.
function periksaFonnte() {
  const properti = PropertiesService.getScriptProperties();
  const token = (properti.getProperty('FONNTE_TOKEN') || '').trim();

  // Periksa penanda lokal untuk sarapan hari pertama akun uji saja.
  const kunci = 'WA:r32.testabdullah:1:0';
  const data = properti.getProperty(kunci);
  let status = 'tidak ada penanda';
  if (data) {
    try {
      const catatan = JSON.parse(data);
      if (catatan.pending) status = 'pending, jangan kirim ulang';
      else if (catatan.ok) status = 'permintaan diterima API';
      else status = 'belum ada konfirmasi';
    } catch (error) {
      status = 'format penanda tidak dikenali';
    }
  }
  console.log('Sarapan UAT hari pertama: ' + status);
  if (!token) {
    console.log('FONNTE_TOKEN kosong di proyek ini.');
    return;
  }

  // R67.60 | 2 Januari 2027 | Minta izin sebelum mengakses API dari editor.
  // Letakkan di luar try agar dialog persetujuan Google tidak tertutup oleh catch.
  ScriptApp.requireScopes(ScriptApp.AuthMode.FULL, [
    'https://www.googleapis.com/auth/script.external_request'
  ]);

  // Hanya minta profil perangkat. Tidak menggunakan endpoint pengiriman.
  let respons;
  try {
    respons = UrlFetchApp.fetch('https://api.fonnte.com/device', {
      method: 'post',
      headers: { Authorization: token },
      followRedirects: false,
      muteHttpExceptions: true
    });
  } catch (error) {
    const detail = String(error.message || '');
    if (/permission|authorization|scope|izin|otorisasi/i.test(detail)) {
      console.log('Periksa izin UrlFetchApp dan scope script.external_request.');
    } else if (/quota|too many|limit exceeded/i.test(detail)) {
      console.log('Batas pemakaian Apps Script tercapai.');
    } else {
      console.log('Tidak memperoleh respons HTTP dari API perangkat.');
    }
    return;
  }

  // Pisahkan gangguan HTTP dari respons API yang tidak dapat dibaca.
  const kode = respons.getResponseCode();
  console.log('Profil perangkat HTTP ' + kode);
  if (kode < 200 || kode >= 300) return;
  let profil;
  try {
    profil = JSON.parse(respons.getContentText());
  } catch (error) {
    console.log('Respons API bukan JSON yang valid.');
    return;
  }
  if (profil && profil.status === false) {
    console.log('Profil ditolak. Periksa token perangkat di Fonnte.');
    return;
  }
  if (!profil || profil.status !== true) {
    console.log('Struktur respons profil tidak dikenali.');
    return;
  }

  // Batasi keluaran ke informasi operasional yang dibutuhkan untuk UAT.
  const koneksi = ['connect', 'disconnect'].includes(profil.device_status)
    ? profil.device_status
    : 'tidak diketahui';
  const kuota = String(profil.quota ?? '');
  console.log('Status perangkat: ' + koneksi);
  console.log('Kuota: ' + (/^[0-9]+$/.test(kuota) ? kuota : 'lihat dashboard Fonnte'));
  console.log('Profil terbaca. Cocokkan pengiriman lama di Message History.');
}

// R67.57 | 1 Januari 2027 | WhatsApp peserta melalui Fonnte.
// Simpan FONNTE_TOKEN di Script Properties. Jangan menuliskannya di website.

// Buat sidik data untuk memeriksa tujuan dan mencegah kirim ulang.
function sidikWA_(teks) {
  const bytes = Utilities.newBlob(teks).getBytes();
  return Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes)
  );
}

// Baca satu peserta. Kolom Y diutamakan, kolom U hanya jika Y kosong.
function kontakWA_(login) {
  const id = normalisasiIdPeserta_(login);
  const rows = barisDashboard_('DATAKONSUMEN').filter(
    (r) => normalisasiIdPeserta_(r[12]) === id
  );
  if (!id || rows.length !== 1) return null;
  const r = rows[0];
  const coach = String(r[24] ?? '').trim();
  const utama = coach !== '' && coach !== '-';
  const hp = String(utama ? coach : r[20] ?? '').trim().replace(/[ ().-]/g, '');
  if (!/^(?:[+]?62|0)?8[1-9][0-9]{7,10}$/.test(hp)) return null;
  const target = '62' + hp.replace(/^(?:[+]?62|0)/, '');
  const jenis = utama ? 'Coach' : 'Sponsor';
  const nama = String(r[utama ? 23 : 19] || '').trim();
  const kunci = sidikWA_([id, jenis, nama, target].join('|'));
  return { target, jenis, nama, kunci };
}

// Portal cukup menampilkan empat angka terakhir. Gangguan kontak tidak memblokir login.
function ringkasanWA_(login) {
  try {
    const tujuan = kontakWA_(login);
    if (!tujuan) return null;
    const { jenis, nama, kunci, target } = tujuan;
    return { jenis, nama, kunci, akhir: target.slice(-4) };
  } catch (e) {
    return null;
  }
}

// Dipanggil dalam penguncian fitApi. Nomor selalu dibaca ulang dari database.
function kirimPesertaWA_(user, q) {
  const kontak = kontakWA_(user.id.slice(4));
  require_(kontak && kontak.kunci === q.kunci, 'Kontak berubah atau tidak valid. Muat ulang.');
  const foto = q.task === 1;
  const slot = foto ? q.slot : 5;
  const menu = ['Sarapan', 'Camilan pagi', 'Makan siang', 'Camilan sore', 'Makan malam'];
  require_(Number.isInteger(slot) && slot >= 0 && slot < (foto ? 5 : 6));
  require_(typeof q.value === 'string' && q.value.length < 4000);
  const isi = q.value.trim();
  require_(foto || isi, 'Pertanyaan masih kosong.');
  const salam = 'Halo ' + kontak.jenis + ', saya ' + user.name;
  const message = foto
    ? salam + '. Ini foto ' + menu[slot].toLowerCase() + ' saya untuk hari ke-' +
      q.day + '.\n' + isi + '\nMohon masukannya, ya.'
    : salam + ', peserta FIT Challenge hari ke-' + q.day + '.\n' + isi + '\nTerima kasih.';
  const payload = { target: kontak.target, countryCode: '62', message };
  if (foto) {
    require_(typeof q.photo === 'string' && q.photo.length <= 1600000 &&
      /^\/9j\/[A-Za-z0-9+/]+=*$/.test(q.photo), 'Gunakan foto JPEG yang lebih kecil.');
    payload.file = Utilities.newBlob(Utilities.base64Decode(q.photo), 'image/jpeg', 'meal.jpg');
  }

  // Simpan hanya sidik kiriman terakhir per peserta, hari dan kegiatan.
  const props = PropertiesService.getScriptProperties();
  const token = (props.getProperty('FONNTE_TOKEN') || '').trim();
  require_(token, 'Admin belum mengatur Fonnte.');
  const key = ['WA', user.id, q.day, slot].join(':');
  const hash = sidikWA_(kontak.kunci + '|' + isi + '|' + (foto ? q.photo : ''));
  const lama = JSON.parse(props.getProperty(key) || '{}');
  if (lama.ok && lama.hash === hash) return { diterima: true, ulang: true };
  require_(!lama.pending, 'Status belum pasti. Minta admin memeriksa riwayat Fonnte.');
  require_(!lama.waktu || Date.now() - lama.waktu >= 30000, 'Tunggu 30 detik sebelum mengirim lagi.');
  props.setProperty(key, JSON.stringify({ pending: true, hash }));
  let hasil;
  try {
    const res = UrlFetchApp.fetch('https://api.fonnte.com/send', {
      method: 'post',
      headers: { Authorization: token },
      payload,
      followRedirects: false,
      muteHttpExceptions: true
    });
    hasil = JSON.parse(res.getContentText());
    if (hasil.status !== false && (res.getResponseCode() < 200 ||
        res.getResponseCode() >= 300 || hasil.status !== true)) throw Error();
  } catch (e) {
    require_(false, 'Status belum pasti. Minta admin memeriksa riwayat Fonnte.');
  }
  if (!hasil.status) {
    props.setProperty(key, JSON.stringify(lama));
    require_(false, 'Fonnte menolak pesan. Hubungi admin.');
  }
  props.setProperty(key, JSON.stringify({ ok: true, hash, waktu: Date.now() }));
  return { diterima: true };
}

// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R48     21 Desember 2026
 * 06 / 15     Program.gs
 * Pembacaan progres dan urutan program sepuluh hari
 *
 *   execute_
 *
 * R48 memakai satu spreadsheet untuk progres dan riwayat konsumen.
 ======================================================================*/
/**
 * Membaca progres dari satu tabel produksi dan menjalankan operasi peserta.
 * Masukan: user adalah akun terverifikasi. request membawa operasi, hari, tugas dan nilai.
 * Hasil: Data untuk portal sesuai operasi. Perubahan disimpan hanya setelah validasi.
 */
// Menjalankan operasi sesuai jenis permintaan.
function execute_(user, request) {
  const { id, name } = user;

  // Mengambil baris milik peserta ini saja. Periksa ID lagi setelah membaca satu baris penuh.
  // Mengambil baris data yang akan diproses.
  const rows = (n) => {
    const sh = sheet_(n);
    const count = sh.getLastRow() - 1;
    const col = n === 'PROGRAM' ? 2 : 1;
    if (count <= 0) {
      return [];
    }
    const keys = sh.getRange(2, col, count, 1).getDisplayValues();
    const found = [];
    keys.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r, j) => {
      if (norm_(r[0]) === id) {
        const i = j + 2;
        const row = sh.getRange(i, 1, 1, col === 2 ? 54 : 5).getValues()[0];
        require_(norm_(row[col - 1]) === id, 'Data berubah. Muat ulang.');
        found.push({
          r: row,
          i
        });
      }
    });
    return found;
  };

  // Feedback dan hasil kuis memakai ID peserta pada kolom A.
  // Menentukan own melalui rows().
  const own = (n) => rows(n).filter((o) => norm_(o.r[0]) === id);

  // data berisi progres per hari. where menyimpan nomor baris pada sheet PROGRAM.
  const data = {};
  const where = {};

  // Baca progres produksi dari JSON di kolom BB. Catat nomor baris untuk pembaruan.
  for (const { r, i } of rows('PROGRAM')) {
    if (norm_(r[1]) !== id) {
      continue;
    }
    const d = Number(r[2]);
    require_(!data[d] && r[53], 'Baris peserta ganda atau format lama.');
    data[d] = JSON.parse(r[53]);
    where[d] = i;
  }
  require_(id.startsWith('r32.') && id.length > 4);
  const login = id.slice(4);
  // Baris impor dan baris baru memakai kunci yang sama, satu peserta per hari.
  const hasOld = Object.values(data).some((row) => row.legacy === true);
  let limit = data[0]?.intro === 3 ? 1 : 0;
  // Buka hari berikutnya hanya setelah aktivitas Selesai pada hari ini.
  while (limit && limit < 10 && data[limit]?.done[7]) limit++;
  const finished = limit === 10 && data[10]?.done[7];

  // Hari 0 untuk perkenalan. Hari 1 sampai 10 untuk modul harian.
  const day = request.day;
  const task = request.task;
  const value = request.value;

  // Poin per hari untuk Meal Plan, Workout, Water dan Istirahat. Maksimum 50.
  // Menghitung poin aktivitas peserta.
  const points = (z) =>
    [15, 15, 5, 15].reduce((n, w, j) => n + (z.done[j + 1] ? w : 0), 0);
  // Lindungi teks masukan agar spreadsheet tidak membacanya sebagai rumus.
  // Menyiapkan nilai safe dari t.
  const safe = (t) => (typeof t === 'string' && /^\s*[=+@-]/.test(t) ? "'" + t : t);
  if (request.op === 'load') {
    const profile = profilRiwayat_(login);
    const fb = own('FEEDBACK')[0]?.r;
    const cert = own('HASIL_QUIZ').find((o) => o.r[3] === 'OK');
    const questions = finished ? bank_().map((q) => q.slice(0, 2)) : [];
    return {
      name,
      data,
      limit,
      hasOld,
      archive: profile.cert,
      feedback: fb
        ? fb.slice(2).map(String)
        : profile.used
          ? ['Testimoni sudah diterima di kelas sebelumnya.', '', '']
          : null,
      passed: !!cert,
      questions,
      tujuanWA: ringkasanWA_(login)
    };
  }
  // Batasi kiriman pada kegiatan dan hari yang sudah dibuka untuk sesi peserta.
  if (request.op === 'pesanWA') {
    require_(user.role === 'peserta' && Number.isInteger(day) && day >= 1 && day <= limit);
    require_(task === 1 || (task === 6 && !data[day]?.done[6]), 'Aktivitas terkunci.');
    return kirimPesertaWA_(user, request);
  }
  if (request.op === 'photo') {
    const ref = data[day]?.files?.[request.slot];
    require_(
      Number.isInteger(day) &&
        day >= 1 &&
        day <= 10 &&
        ref &&
        Number.isInteger(request.slot) &&
        request.slot >= 0 &&
        request.slot <= 5
    );
    const file = DriveApp.getFileById(ref);
    if (data[day].legacy === true) {
      fotoRiwayat_(file, login, day, request.slot);
    }
    return {
      image: Utilities.base64Encode(file.getBlob().getBytes())
    };
  }
  // Kuis, sertifikat dan feedback memerlukan 10 hari lengkap dan 500 poin.
  if (['feedback', 'quiz', 'certificate'].includes(request.op)) {
    require_(
      finished &&
        Object.keys(data).filter((j) => +j > 0 && points(data[j]) === 50).length === 10,
      'Selesaikan semua modul dan 500 poin.'
    );
    if (request.op === 'feedback') {
      return saveFeedback_(login, value, own, safe, id);
    }
    const result = own('HASIL_QUIZ').find((o) => o.r[3] === 'OK');
    if (request.op === 'certificate') {
      return getCertificate_(result, id, name);
    }
    return gradeQuiz_(value, result, id);
  }
  require_(
    request.op === 'write' &&
      Number.isInteger(day) &&
      day >= 0 &&
      day <= limit &&
      Number.isInteger(task) &&
      task >= 0 &&
      task <= 7,
    'Modul terkunci.'
  );
  const progress = data[day] || {
    done: Array(8).fill(false),
    files: [],
    rev: 0
  };
  // Tolak penyimpanan jika tab lain telah mengubah revisi atau aktivitas sudah terkunci.
  require_(request.rev === progress.rev, 'Data sudah berubah. Muat ulang halaman.');
  require_(!progress.done[task] && !progress.done[7], 'Aktivitas sudah dikunci.');
  const track = [1, 5, 10].includes(day);
  if (!day) {
    require_(task === 0 && value === (progress.intro || 0) + 1 && value <= 3);
    progress.intro = value;
    progress.done[0] = value === 3;
  } else {
    // Hanya kunci pertanyaan yang sudah diterima Fonnte untuk peserta dan hari ini.
    if (task === 6) {
      const key = ['WA', id, day, 5].join(':');
      const bukti = JSON.parse(PropertiesService.getScriptProperties().getProperty(key) || '{}');
      const kontak = kontakWA_(login);
      require_(bukti.ok && kontak && typeof value === 'string' &&
        bukti.hash === sidikWA_(kontak.kunci + '|' + value.trim() + '|'),
        'Kirim pertanyaan ini ke tujuan yang aktif terlebih dahulu.');
    }
    applyActivity_(task, track, value, progress, request);
  }
  // Ambil salinan untuk portal sebelum menulis data lengkap ke produksi.
  progress.rev++;
  const snapshot = JSON.parse(JSON.stringify(progress));
  const combinedPoints = points(progress);
  return saveProgramRow_(
    id,
    day,
    name,
    safe,
    progress,
    combinedPoints,
    where,
    snapshot
  );
}
