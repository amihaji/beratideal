/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 06 / 15     Program.gs
 * Penggabungan progres dan urutan program sepuluh hari
 *
 *   execute_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Menyatukan progres kelas lama dengan produksi dan menjalankan operasi peserta.
 * Masukan: user adalah akun terverifikasi. request membawa operasi, hari, tugas dan nilai.
 * Hasil: Data untuk portal sesuai operasi. Perubahan disimpan hanya setelah validasi.
 */
function execute_(user, request) {
  const {
    id,
    name
  } = user;

  // Mengambil baris milik peserta ini saja. Periksa ID lagi setelah membaca satu baris penuh.
  const rows = n => {
    const sh = sheet_(n);
    const count = sh.getLastRow() - 1;
    const col = n === 'PROGRAM' ? 2 : 1;
    if (count <= 0) {
      return [];
    }
    const keys = sh.getRange(2, col, count, 1).getDisplayValues();
    const found = [];
    keys.forEach((r, j) => {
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
  const own = n => rows(n).filter(o => norm_(o.r[0]) === id);

  // data berisi progres per hari. where menyimpan nomor baris pada sheet PROGRAM.
  const data = {};
  const where = {};

  // Baca progres produksi dari JSON di kolom BB. Catat nomor baris untuk pembaruan.
  for (const {
    r,
    i
  } of rows('PROGRAM')) {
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
  // Simpan salinan sebelum menggabungkan riwayat lama.
  const baseline = JSON.parse(JSON.stringify(data));
  const legacy = legacy27_(login);
  for (const [j, prev] of Object.entries(legacy)) {
    const cur = data[j];
    if (!cur) {
      data[j] = JSON.parse(JSON.stringify(prev));
      continue;
    }
    cur.legacy = true;
    for (let task = 0; task <= 7; task++) if (prev.done[task] && !cur.done[task]) {
      cur.done[task] = true;
      if (prev[task] != null) {
        cur[task] = prev[task];
      }
      if (task === 5 && prev.eval) {
        cur.eval = prev.eval;
      }
      if (task === 1 || task === 2) {
        prev.files.forEach((f, i) => {
          if (f && (task === 1 ? i < 5 : i === 5)) {
            cur.files[i] = f;
          }
        });
      }
    }
    if (+j === 0) {
      cur.intro = Math.max(prev.intro || 0, cur.intro || 0);
    }
  }
  let limit = data[0]?.intro === 3 ? 1 : 0;
  // Buka hari berikutnya hanya setelah aktivitas Selesai pada hari ini.
  while (limit && limit < 10 && data[limit]?.done[7]) limit++;
  const finished = limit === 10 && data[10]?.done[7];

  // Hari 0 untuk perkenalan. Hari 1 sampai 10 untuk modul harian.
  const day = request.day;
  const task = request.task;
  const value = request.value;

  // Poin per hari untuk Meal Plan, Workout, Water dan Istirahat. Maksimum 50.
  const points = z => [15, 15, 5, 15].reduce((n, w, j) => n + (z.done[j + 1] ? w : 0), 0);
  // Lindungi teks masukan agar spreadsheet tidak membacanya sebagai rumus.
  const safe = t => typeof t === 'string' && /^\s*[=+@-]/.test(t) ? "'" + t : t;
  if (request.op === 'load') {
    const profile = legacyProfile27_(login);
    const fb = own('FEEDBACK')[0]?.r;
    const cert = own('HASIL_QUIZ').find(o => o.r[3] === 'OK');
    const questions = finished ? bank_().map(q => q.slice(0, 2)) : [];
    return {
      name,
      data,
      limit,
      hasOld: !!Object.keys(legacy).length,
      archive: profile.cert,
      feedback: fb ? fb.slice(2).map(String) : profile.used ? ['Testimoni sudah diterima di kelas sebelumnya.', '', ''] : null,
      passed: !!cert,
      questions,
      coach: PropertiesService.getScriptProperties().getProperty('COACH') || ''
    };
  }
  if (request.op === 'photo') {
    const ref = data[day]?.files?.[request.slot];
    require_(Number.isInteger(day) &&
        day >= 1 &&
        day <= 10 &&
        ref &&
        Number.isInteger(request.slot) &&
        request.slot >= 0 &&
        request.slot <= 5);
    const file = DriveApp.getFileById(ref);
    if (legacy[day]?.files?.[request.slot] === ref) {
      image27_(file, login, day, request.slot);
    }
    return {
      image: Utilities.base64Encode(file.getBlob().getBytes())
    };
  }
  // Kuis, sertifikat dan feedback memerlukan 10 hari lengkap dan 500 poin.
  if (['feedback', 'quiz', 'certificate'].includes(request.op)) {
    require_(finished &&
        Object.keys(data).filter(j => +j > 0 &&
        points(data[j]) === 50).length === 10, 'Selesaikan semua modul dan 500 poin.');
    if (request.op === 'feedback') {
      return saveFeedback_(login, value, own, safe, id);
    }
    const result = own('HASIL_QUIZ').find(o => o.r[3] === 'OK');
    if (request.op === 'certificate') {
      return getCertificate_(result, id, name);
    }
    return gradeQuiz_(value, result, id);
  }
  require_(request.op === 'write' &&
      Number.isInteger(day) &&
      day >= 0 &&
      day <= limit &&
      Number.isInteger(task) &&
      task >= 0 &&
      task <= 7, 'Modul terkunci.');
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
  // Ambil salinan untuk portal sebelum membatasi data yang ditulis ke produksi.
  progress.rev++;
  const snapshot = JSON.parse(JSON.stringify(progress));
  const combinedPoints = points(progress);
  // Untuk peserta lama, simpan hanya perubahan produksi tanpa menyalin riwayat kelas lama.
  if (legacy[day]) {
    const delta = baseline[day] || {
      done: Array(8).fill(false),
      files: []
    };
    delta.rev = progress.rev;
    delta.done[task] = progress.done[task];
    if (!day) {
      delta.intro = progress.intro;
    }
    if (task > 0 && task < 7) {
      delta[task] = progress[task];
    }
    if (task === 5) {
      delta.eval = progress.eval;
    }
    if (task === 1 || task === 2) {
      progress.files.forEach((f, i) => {
        if (f && (task === 1 ? i < 5 : i === 5)) {
          delta.files[i] = f;
        }
      });
    }
    Object.keys(progress).forEach(key => delete progress[key]);
    Object.assign(progress, delta);
  }
  return saveProgramRow_(id, day, name, safe, progress, combinedPoints, where, snapshot);
}
