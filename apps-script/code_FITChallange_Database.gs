// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R48     21 Desember 2026
 * 03 / 15     Database.gs
 * Pembacaan tabel dan penulisan progres harian
 *
 *   sheet_
 *   bacaRiwayat_
 *   saveProgramRow_
 *
 * R48 memakai satu spreadsheet untuk progres dan riwayat konsumen.
 ======================================================================*/
/**
 * Membuka tab pada spreadsheet yang dituju.
 * Masukan: name adalah nama tab. db memakai ID produksi jika tidak diisi.
 * Hasil: Objek Sheet atau null bila tab tidak ada.
 */
// Mengakses sheet berdasarkan nama.
function sheet_(name, db = DB.production) {
  return SpreadsheetApp.openById(db).getSheetByName(name);
}

/**
 * Membaca baris peserta dari DATAKONSUMEN produksi dan memeriksa kembali identitas.
 * Masukan: table nama tab, col nomor kolom ID, login ID peserta, width jumlah kolom.
 * Hasil: Daftar baris dalam bentuk teks tampilan.
 */
// Membaca nilai yang dibutuhkan proses.
function bacaRiwayat_(table, col, login, width) {
  require_(table === 'DATAKONSUMEN');
  const sheet = sheet_(table);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return [];
  }
  const ids = sheet.getRange(2, col, lastRow - 1, 1).getDisplayValues();
  const out = [];
  ids.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r, i) => {
    if (norm_(r[0]) === login) {
      const line = sheet.getRange(i + 2, 1, 1, width).getDisplayValues()[0];
      require_(
        norm_(line[col - 1]) === login,
        'Data kelas berubah. Muat ulang halaman.'
      );
      out.push(line);
    }
  });
  return out;
}

/**
 * Menulis kolom A sampai BB di baris lama atau baris baru.
 * Masukan: id, day dan name mengenali peserta dan hari. safe melindungi teks. progress
 *   memuat data yang ditulis. combinedPoints adalah poin harian. where memetakan nomor
 *   baris. snapshot memuat hasil lengkap.
 * Hasil: Objek row untuk portal. Satu baris PROGRAM diperbarui.
 */
// Menyimpan data pada baris program peserta.
function saveProgramRow_(
  id,
  day,
  name,
  safe,
  progress,
  combinedPoints,
  where,
  snapshot
) {
  // Susun satu baris A sampai BB. Indeks array dimulai dari nol.
  const row = Array(54).fill('');
  row[0] = new Date();
  row[1] = id;
  row[2] = day;
  row[4] = safe(name);
  COL.forEach((col, i) => {
    if (progress.done[i]) {
      row[col - 1] = 'OK';
    }
  });
  progress.files.forEach((f, j) => {
    if (f) {
      if (j < 5) {
        row[6 + j * 2] = 'OK';
      }
      row[j === 5 ? 18 : 7 + j * 2] = 'https://drive.google.com/open?id=' + f;
    }
  });
  if (progress[2]) {
    const w = progress[2];
    row[17] = safe(w.type);
    row[19] = w.start;
    row[20] = w.stop;
    row[21] = w.moves.map((m) => m.name).join(', ');
    for (let i = 0; i < 3; i++)
      row[22 + i] = w.moves.reduce((sum, m) => sum + Number(m.val[i]), 0);
  }
  // AA berisi teks asupan. Status selesai di AB ditulis melalui COL.
  if (progress[3] != null) {
    row[26] = ['Kurang dari 1 liter', '1 liter', '2 liter', 'Lebih dari 2 liter'][
      progress[3]
    ];
  }
  if (progress[4]) {
    row[28] = progress[4].hour + ':' + progress[4].minute;
    row[29] = ['Kurang dari 6 jam', '6 sampai 8 jam', 'Lebih dari 8 jam'][
      progress[4].index
    ];
  }
  if (progress[5]) {
    const [sex, age, kg, cm, waist, l] = progress[5];
    row.splice(31, 15, sex, +age, +cm, +kg, +waist, LEVELS[l], ...progress.eval);
  }
  // AZ berisi poin hari tersebut dan BB berisi JSON progres.
  row[51] = combinedPoints;
  row[53] = JSON.stringify(progress);
  require_(row[53].length < 45000);
  const sheet = sheet_('PROGRAM');
  sheet.getRange(where[day] || sheet.getLastRow() + 1, 1, 1, 54).setValues([row]);
  return {
    row: snapshot
  };
}
