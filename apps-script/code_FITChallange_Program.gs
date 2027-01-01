 // R67.56 | 1 Januari 2027 | Tujuan WhatsApp mengikuti sponsor di DATAKONSUMEN.
// Pemasangan: timpa Program.gs di gsFITChallenge dan perbarui deployment aktif.
// Hanya kembalikan nomor sponsor aktif yang mempunyai izin Coach.
function nomorCoachPeserta_(login) {
  try {
    const peserta = normalisasiIdPeserta_(login);
    if (!peserta) return '';

    // Identitas sponsor harus tunggal agar pesan tidak salah tujuan.
    const sponsor = cariSponsor_(peserta, barisDashboard_('DATAKONSUMEN'));
    if (!sponsor || sponsor === peserta) return '';

    // Baca kolom identitas dan hak akses tanpa mengambil kolom kata sandi.
    const tabel = tabelDashboard_('TabelUser');
    const jumlah = tabel.getLastRow() - 1;
    if (jumlah < 1) return '';
    const baris = tabel.getRange(2, 1, jumlah, 4).getDisplayValues();
    const posisi = baris
      .map((data, indeks) => norm_(data[0]) === sponsor ? indeks : -1)
      .filter((indeks) => indeks >= 0);
    if (posisi.length !== 1) return '';

    const indeks = posisi[0];
    const hak = tabel.getRange(indeks + 2, 6, 1, 15).getDisplayValues()[0];
    if (!['admin', 'member'].includes(norm_(hak[0]))) return '';
    if (norm_(hak[2]) !== 'y' || norm_(hak[14]) !== 'y') return '';

    // Terima format Indonesia 08, 8, 628, dan +628.
    const hp = String(baris[indeks][3] || '').trim().replace(/[ ().-]/g, '');
    if (!/^(?:[+]?62|0)?8[1-9][0-9]{7,10}$/.test(hp)) return '';
    return '62' + hp.replace(/^(?:[+]?62|0)/, '');
  } catch (error) {
    // Portal tetap dapat digunakan bila kontak perlu dipilih secara manual.
    console.warn('Kontak sponsor belum dapat dibaca.');
    return '';
  }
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
      coach: nomorCoachPeserta_(login)
    };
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
