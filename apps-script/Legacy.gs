/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 12 / 15     Legacy.gs
 * Pembacaan riwayat kelas lama tanpa mengubah sumbernya
 *
 *   legacy27_
 *   legacyProfile27_
 *   image27_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Mengubah kolom PROGRAM lama menjadi progres per hari untuk portal.
 * Masukan: login adalah ID peserta kelas lama.
 * Hasil: Objek dengan nomor hari sebagai kunci. Pilihan Water ada di indeks 3.
 */
function legacy27_(login) {
  const data = {};

  // Ubah koma desimal menjadi titik sebelum konversi ke angka.
  const num = v => Number(String(v || '').replace(',', '.'));

  // Status selesai pada spreadsheet lama ditulis OK.
  const ok = v => norm_(v) === 'ok';
  for (const r of read27_('PROGRAM', 2, login, 53)) {
    const day = Number(r[2]);
    require_(String(r[2]).trim() &&
        Number.isInteger(day) &&
        day >= 0 &&
        day <= 10 &&
        !data[day], 'Periksa nomor hari atau baris ganda di PROGRAM.');
    const done = COL.map(c => ok(r[c - 1]));
    const progress = data[day] = {
      done,
      files: [],
      rev: 0,
      legacy: true
    };

    // Hari 0 menyimpan progres perkenalan, hari 1 sampai 10 menyimpan aktivitas.
    if (day === 0) {
      progress.intro = done[0] ? 3 : 0;
      continue;
    }
    if (done[7]) {
      done.forEach((_, i) => {
        if (i !== 5 || [1, 5, 10].includes(day)) {
          done[i] = true;
        }
      });
    }
    if (done[1]) {
      progress[1] = Array.from({
        length: 5
      }, (_, i) => ok(r[6 + i * 2]) ? 'Tercatat di kelas sebelumnya' : '');
    }
    for (const [i, c] of [7, 9, 11, 13, 15, 18].entries()) {
      const m = String(r[c] || '').match(/^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,100})(?:[/?&]|$)/);
      if (m && done[i === 5 ? 2 : 1]) {
        progress.files[i] = m[1];
      }
    }

    // Terima jam dengan pemisah titik atau titik dua.
    const time = v => {
      const m = String(v).match(/^(\d{1,2})[:.](\d{2})/);
      return m && +m[1] < 24 && +m[2] < 60 ? m[1].padStart(2, '0') + ':' + m[2] : '';
    };
    if (done[2]) {
      progress[2] = {
        type: ['Lari', 'Sepeda', 'Renang', 'Aerobic', 'Zumba', 'Jalan Cepat'].find(x => norm_(x) === norm_(r[17])) || '',
        start: time(r[19]),
        stop: time(r[20]),
        moves: []
      };
    }
    // R44. Kolom AA memakai indeks 26. Ubah satuan ltr menjadi liter saat membaca saja.
    const water = ['kurang dari 1 liter', '1 liter', '2 liter', 'lebih dari 2 liter'].indexOf(norm_(r[26]).replace(/\s+/g, ' ').replace(/(\d)\s*ltr\.?$/, '$1 liter'));
    // Indeks 0 berarti kurang dari 1 liter. Nilai -1 berarti pilihan tidak dikenal.
    if (water >= 0) {
      progress[3] = water;
    }
    const sleepTime = time(r[28]);
    const durationIndex = ['kurang dari 6 jam', '6 sampai 8 jam', 'lebih dari 8 jam'].indexOf(norm_(r[29]).replace(/\s*-\s*/, ' sampai '));
    if (sleepTime && durationIndex >= 0) {
      progress[4] = {
        hour: sleepTime.slice(0, 2),
        minute: sleepTime.slice(3),
        index: durationIndex
      };
    }
    if ([1, 5, 10].includes(day) &&
        ['Pria', 'Wanita'].includes(r[31]) &&
        [32, 34, 33, 35].every(j => Number.isFinite(num(r[j])) &&
        num(r[j]) > 0)) {
      const level = LEVELS.findIndex(x => norm_(x) === norm_(r[36]));
      progress[5] = [r[31], num(r[32]), num(r[34]), num(r[33]), num(r[35]), level < 0 ? '' : level];
      progress.eval = r.slice(37, 46).map(v => v && Number.isFinite(num(v)) ? num(v) : null);
    }
  }
  if (Object.keys(data).some(k => +k > 0) && !data[0]?.intro) {
    data[0] = {
      intro: 3,
      done: [true, false, false, false, false, false, false, false],
      files: [],
      legacy: true,
      rev: 0
    };
  }
  return data;
}

/**
 * Memeriksa riwayat testimoni dan sertifikat pada DATAKONSUMEN.
 * Masukan: login adalah ID peserta lama.
 * Hasil: Status used dan tautan cert jika tersedia.
 */
function legacyProfile27_(login) {
  const records = read27_('DATAKONSUMEN', 13, login, 18);
  const cert = records.map(r => r[17]).find(v => /^https:\/\/drive\.google\.com\/(file\/d\/|open\?id=)[a-zA-Z0-9_-]+/.test(v));
  return {
    used: records.some(r => String(r[15] || '').trim() || String(r[16] || '').trim()),
    cert: cert || ''
  };
}

/**
 * Memeriksa folder, nama dan jenis foto dari kelas lama.
 * Masukan: file objek Drive, login ID peserta, day nomor hari, slot urutan foto.
 * Hasil: Menghentikan proses bila foto tidak cocok.
 */
function image27_(file, login, day, slot) {
  const parents = file.getParents();
  let folder = false;
  while (parents.hasNext()) if (parents.next().getId() === '1luBfilKzCmyUBeOD14qcfqpDmPvnMcV_') {
    folder = true;
  }
  const prefix = login + '_' + (slot === 5 ? 'ka' : 'mp') + day;
  const name = norm_(file.getName());
  require_(folder &&
      name.startsWith(prefix) &&
      !/^\d/.test(name.slice(prefix.length)) &&
      file.getMimeType() === 'image/jpeg', 'Foto lama tidak tersedia.');
}
