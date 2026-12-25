// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R48     21 Desember 2026
 * 15 / 15     Setup.gs
 * Pemeriksaan awal khusus pemilik proyek
 *
 *   aktifkanProduksi_
 *
 * R48 memakai satu spreadsheet untuk progres dan riwayat konsumen.
 ======================================================================*/
// Inisialisasi khusus pemilik. Tidak tersedia melalui google.script.run.

/**
 * Memeriksa akses, struktur tabel, bank soal dan folder foto sebelum aktivasi.
 * Masukan: Tanpa masukan.
 * Hasil: Menetapkan READY32 jika semua pemeriksaan lolos. Tidak perlu dijalankan ulang untuk R48.
 */
// Memperbarui rejected saat memproses aktifkan produksi.
function aktifkanProduksi_() {
  const properties = PropertiesService.getScriptProperties();
  require_(bank_().length === 10);
  require_(
    sheet_('PROGRAM') && sheet_('DATAKONSUMEN') && sheet_('TabelUser', idDatabasePengguna)
  );
  require_(
    sheet_('FEEDBACK').getRange('A1').getValue() === 'User ID' &&
      sheet_('HASIL_QUIZ').getRange('E1').getValue() === 'Kode'
  );
  siapkan_(false);
  const folder = DriveApp.getFolderById(properties.getProperty('FILES32'));
  require_(
    !folder.isTrashed() && folder.getSharingAccess() === DriveApp.Access.PRIVATE
  );
  require_(
    DriveApp.getFileById(DB.production).getSharingAccess() === DriveApp.Access.PRIVATE
  );
  for (const id of ['baru', 'selesai']) {
    let rejected = false;
    try {
      loginPengguna_(
        {
          id,
          pass: 'fit123'
        },
        null,
        ''
      );
    } catch (e) {
      rejected = e.message === pesanLoginDitolak_;
    }
    require_(rejected);
  }
  properties.setProperty('READY32', 'yes');
  console.log(
    'Pemeriksaan OK | PROGRAM, FEEDBACK, HASIL_QUIZ, 10 soal, akses privat, demo ditolak'
  );
}

// Pemeriksaan baca saja. Tidak mencetak identitas peserta.
// Memeriksa migrasi R.
function periksaMigrasiProgram_() {
  const p = sheet_('PROGRAM'),
    k = sheet_('DATAKONSUMEN');
  require_(
    p &&
      k &&
      p.getRange('BB1').getValue() === 'R21 JSON' &&
      norm_(k.getRange('M1').getValue()) === 'user id',
    'Periksa struktur tabel produksi.'
  );
  const seen = new Set(),
    orders = new Set();
  let imported = 0,
    points = 0,
    profiles = 0;
  for (const row of p.getRange(2, 1, Math.max(1, p.getLastRow() - 1), 54).getValues()) {
    if (row.every((v) => v === '')) continue;
    const id = norm_(row[1]),
      day = Number(row[2]),
      key = id + ':' + day;
    require_(
      id.startsWith('r32.') &&
        row[2] !== '' &&
        Number.isInteger(day) &&
        day >= 0 &&
        day <= 10 &&
        !seen.has(key),
      'Periksa ID, hari atau duplikasi PROGRAM.'
    );
    seen.add(key);
    const data = JSON.parse(row[53]);
    require_(
      data.done.length === 8 && Array.isArray(data.files),
      'Periksa JSON progres.'
    );
    if (data.legacy) {
      imported++;
      if (day > 0)
        points += [15, 15, 5, 15].reduce(
          (n, w, i) => n + (data.done[i + 1] ? w : 0),
          0
        );
    }
  }
  for (const line of k
    .getRange(2, 2, Math.max(1, k.getLastRow() - 1), 12)
    .getDisplayValues()) {
    const v = line[0];
    if (line[11].trim() && !v.trim()) profiles++;
    if (!v.trim()) continue;
    require_(!orders.has(norm_(v)), 'Ada nomor pesanan ganda.');
    orders.add(norm_(v));
  }
  require_(
    imported >= 10 && points >= 450 && orders.size >= 2 && orders.size + profiles >= 3,
    'Riwayat belum lengkap.'
  );
  console.log(
    JSON.stringify({
      baris: seen.size,
      impor: imported,
      poinImpor: points,
      pesanan: orders.size,
      profilTanpaNomor: profiles
    })
  );
}
