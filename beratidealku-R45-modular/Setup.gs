/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 15 / 15     Setup.gs
 * Pemeriksaan awal khusus pemilik proyek
 *
 *   aktifkanProduksi_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
// Inisialisasi khusus pemilik. Tidak tersedia melalui google.script.run.

/**
 * Memeriksa akses, struktur tabel, bank soal dan folder foto sebelum aktivasi.
 * Masukan: Tanpa masukan.
 * Hasil: Menetapkan READY32 jika semua pemeriksaan lolos. Tidak perlu dijalankan untuk R45.
 */
function aktifkanProduksi_() {
  const properties = PropertiesService.getScriptProperties();
  require_(bank_().length === 10);
  require_(sheet_('PROGRAM', legacyDb27) && sheet_('DATAKONSUMEN', legacyDb27) && sheet_('TabelUser', userDB26));
  require_(sheet_('FEEDBACK').getRange('A1').getValue() === 'User ID' && sheet_('HASIL_QUIZ').getRange('E1').getValue() === 'Kode');
  siapkan_(false);
  const folder = DriveApp.getFolderById(properties.getProperty('FILES32'));
  require_(!folder.isTrashed() && folder.getSharingAccess() === DriveApp.Access.PRIVATE);
  require_(DriveApp.getFileById(DB.production).getSharingAccess() === DriveApp.Access.PRIVATE);
  for (const id of ['baru', 'selesai']) {
    let rejected = false;
    try {
      login30_({
        id,
        pass: 'fit123'
      }, null, '');
    } catch (e) {
      rejected = e.message === deny30_;
    }
    require_(rejected);
  }
  properties.setProperty('READY32', 'yes');
  console.log('R32 OK | PROGRAM, FEEDBACK, HASIL_QUIZ, 10 soal, akses privat, demo ditolak');
}
