// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.16. Semua fungsi privat. ID revisi Drive dan kunci tidak dikirim ke peserta.
// MASTER64 menunjuk file baru setiap kali Simpan. Publikasi hanya menunjuk revisi terpilih.
// Menyiapkan status publikasi.
function bacaPublikasi_() {
  const raw = PropertiesService.getScriptProperties().getProperty('LIVE6716');
  return raw ? JSON.parse(raw) : { version: '', quiz: null, media: null };
}

// Menyusun ringkasan data.
function ringkasanPublikasi_(state) {
  const out = { version: state.version };
  for (const k of ['quiz', 'media']) {
    const row = state[k];
    out[k] = row ? { at: row.at, count: row.count } : null;
  }
  return out;
}

// Menentukan terpilih melalui Array.isArray().
function pilihSoal_(bank, ids) {
  require_(
    Array.isArray(ids) &&
      ids.length === 10 &&
      new Set(ids).size === 10 &&
      ids.every((i) => Number.isInteger(i) && i >= 0 && i < bank.length),
    'Pilih 10 soal berbeda.'
  );
  return ids.map((i) => bank[i]);
}
// Menyiapkan daftar pertanyaan kuis.
function validasiSoal_(rows) {
  require_(Array.isArray(rows) && rows.length === 10, 'Terbitkan tepat 10 soal.');
  const seen = new Set();
  return rows.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (item, i) => {
    const name = String(item.name || '').trim();
    const choices = ['a', 'b', 'c', 'd'].map((k) => String(item[k] || '').trim());
    require_(
      name &&
        !seen.has(norm_(name)) &&
        choices.every(Boolean) &&
        new Set(choices.map((v) => norm_(v))).size === 4 &&
        /^[A-D]$/.test(item.answer),
      'Periksa soal ' + (i + 1) + ', pilihan atau kunci yang tidak valid atau ganda.'
    );
    seen.add(norm_(name));
    return [name, choices, item.answer];
  });
}

// Hanya berkas di folder privat yang berasal dari master, bukan ID kiriman peserta.
// Mengambil sumber berkas yang dibutuhkan.
function periksaAsetMateri_(row) {
  require_(
    row.asset &&
      ['PDF', 'Video'].includes(row.type) &&
      /^([1-9]|10)$/.test(row.day) &&
      row.name.trim(),
    'Periksa judul, hari dan berkas materi.'
  );
  const file = DriveApp.getFileById(row.asset);
  const parents = file.getParents();
  require_(
    !file.isTrashed() &&
      parents.hasNext() &&
      parents.next().getId() === folderDashboard_().getId() &&
      file.getMimeType() === (row.type === 'PDF' ? 'application/pdf' : 'video/mp4') &&
      file.getSize() > 0 &&
      file.getSize() <= 20971520,
    'Materi tidak tersedia atau format tidak cocok.'
  );
  return file;
}

// Memperbarui state.version saat memproses publish.
function terbitkanMateriKuis_(user, q) {
  require_(
    user.role === 'admin' &&
      ['media', 'quiz'].includes(q.kind) &&
      ['publish', 'reset'].includes(q.mode),
    'Akses ditolak.'
  );
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const fresh = bacaAkun_(user.id.slice(4));
    require_(fresh && fresh.id === user.id && fresh.role === 'admin', 'Sesi berakhir.');
    const props = PropertiesService.getScriptProperties();
    const rev = props.getProperty('MASTER64') || '';
    const state = bacaPublikasi_();
    require_(
      q.rev === rev && q.version === state.version,
      'Data berubah. Muat ulang dashboard.'
    );
    const k = q.kind;
    if (q.mode === 'reset') {
      require_(state[k], 'Publikasi belum ada.');
      state[k] = null;
    } else {
      require_(rev, 'Simpan draf terlebih dahulu.');
      const rows = konfigurasiDashboard_(rev)[k];
      if (k === 'quiz') validasiSoal_(pilihSoal_(rows, q.indices));
      else {
        require_(rows.length > 0, 'Tambahkan materi terlebih dahulu.');
        rows.forEach(periksaAsetMateri_);
      }
      state[k] = {
        rev,
        tag: Utilities.getUuid(),
        at: new Date().toISOString(),
        count: k === 'quiz' ? 10 : rows.length
      };
      if (k === 'quiz') state[k].indices = q.indices;
    }
    state.version = Utilities.getUuid();
    props.setProperty('LIVE6716', JSON.stringify(state));
    return { ok: true, live: ringkasanPublikasi_(state) };
  } finally {
    lock.releaseLock();
  }
}

// Berlaku hanya selama execute_ berjalan. Bank bawaan tetap digunakan oleh setup dan draf awal.
let kuisAktif_ = null;
// Menjalankan operasi sesuai jenis permintaan.
function prosesAktivitasKelas_(user, q) {
  if (!['load', 'quiz', 'material6716'].includes(q.op)) return execute_(user, q);
  const state = bacaPublikasi_();
  const tag = state.quiz ? state.quiz.tag : '';
  if (q.op === 'quiz')
    require_(
      (q.quizVersion || '') === tag,
      'Kuis telah berubah. Masuk ulang untuk memuat soal terbaru. Jawaban belum dinilai.'
    );
  if (q.op === 'material6716') {
    require_(
      state.media && q.version === state.media.tag && Number.isInteger(q.index),
      'Muat ulang materi.'
    );
    const row = konfigurasiDashboard_(state.media.rev).media[q.index];
    require_(
      row && +row.day <= execute_(user, { op: 'load' }).limit,
      'Modul belum terbuka.'
    );
    const file = periksaAsetMateri_(row);
    return { bytes: Utilities.base64Encode(file.getBlob().getBytes()), type: row.type };
  }
  try {
    if (state.quiz)
      kuisAktif_ = validasiSoal_(
        pilihSoal_(konfigurasiDashboard_(state.quiz.rev).quiz, state.quiz.indices)
      );
    const out = execute_(user, q);
    if (q.op === 'load') {
      out.quizVersion = tag;
      out.materials = [];
      if (state.media)
        konfigurasiDashboard_(state.media.rev).media.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r, index) => {
          if (+r.day <= out.limit)
            out.materials.push({
              index,
              day: +r.day,
              type: r.type,
              name: r.name,
              note: r.note || '',
              version: state.media.tag
            });
        });
    }
    return out;
  } finally {
    kuisAktif_ = null;
  }
}
