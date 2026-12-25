// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.37 | 23 Desember 2026 | Gunakan tab SERTIFIKAT di dbProgram tanpa akhiran versi.
/**
 * FIT Challenge | Penyimpanan.gs
 * R67.27 | 23 Desember 2026
 * Fungsi utama untuk menu Run. Hasil hanya ditulis ke Execution log.
 * Pemeriksa internal R67.25 dipertahankan tanpa perubahan.
 */
// Memeriksa lokasi folder proyek dan konfigurasi arsip.
function periksaPenyimpanan() {
  auditFolderProyek_();
}

// R67.25 | Jalankan dari editor gsFITChallenge sebagai pemilik.
// Hanya membaca konfigurasi dan akses. Tidak mengubah data atau izin.
// Memeriksa lokasi folder proyek dan konfigurasi arsip.
function auditFolderProyek_() {
  const induk = '1nc6p0sisOfx_nBl8PtthEGj06PCrhtam';
  const properti = PropertiesService.getScriptProperties();
  const folder = {
    FILES32: '1cwOClUqlQSOREjebkDA6D8nsPyRS-vaf',
    FOLDER64: '1881csW5jvc5OgdotQTI6fLZJgdvOtYMA',
    FOLDER_SERTIFIKAT: '1oTHHZBjgqcC0zSGrMdwC90BuNmZ3qUJB'
  };
  for (const key of Object.keys(folder)) {
    const id = (properti.getProperty(key) || '').trim();
    if (!id || id !== folder[key]) {
      console.log(
        key +
          (id
            ? ' berbeda dari folder proyek. Periksa arsip sebelum mengganti ID.'
            : key === 'FOLDER_SERTIFIKAT'
              ? ' kosong. Periksa folder cadangan FOLDER64.'
              : ' belum diisi.')
      );
      continue;
    }
    try {
      const dir = DriveApp.getFolderById(id);
      const parents = dir.getParents();
      const lokasi =
        !dir.isTrashed() && parents.hasNext() && parents.next().getId() === induk;
      const privat =
        dir.getSharingAccess() === DriveApp.Access.PRIVATE &&
        dir.getEditors().length === 0 &&
        dir.getViewers().length === 0;
      console.log(
        key +
          (lokasi ? ' di proyek' : ' periksa lokasi') +
          (privat ? ', privat.' : ', periksa izin berbagi.')
      );
    } catch (e) {
      console.log(key + ' gagal dibaca. Periksa akses akun pelaksana.');
    }
  }
  const tab = tabelDashboard_('PROGRAM').getParent().getSheetByName('SERTIFIKAT');
  if (!tab) return console.log('Tab sertifikat belum ditemukan.');
  const jumlah = Math.max(0, tab.getLastRow() - 1);
  const terisi = jumlah
    ? tab
        .getRange(2, 5, jumlah, 1)
        .getDisplayValues()
        .filter((r) => r[0].trim()).length
    : 0;
  console.log('Jumlah baris sertifikat ' + jumlah + ', dengan ID file ' + terisi + '.');
}
