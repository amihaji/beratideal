// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R48     21 Desember 2026
 * 12 / 15     Legacy.gs
 * Riwayat konsumen dan validasi foto kelas lama
 *
 *   profilRiwayat_
 *   fotoRiwayat_
 *
 * R48 memakai satu spreadsheet untuk progres dan riwayat konsumen.
 ======================================================================*/
/**
 * Memeriksa riwayat testimoni dan sertifikat pada DATAKONSUMEN.
 * Masukan: login adalah ID peserta lama.
 * Hasil: Status used dan tautan cert jika tersedia.
 */
// Menyusun objek berisi used, cert.
function profilRiwayat_(login) {
  const records = bacaRiwayat_('DATAKONSUMEN', 13, login, 18);
  const cert = records
    .map((r) => r[17])
    .find((v) =>
      /^https:\/\/drive\.google\.com\/(file\/d\/|open\?id=)[a-zA-Z0-9_-]+/.test(v)
    );
  return {
    used: records.some((r) => String(r[15] || '').trim() || String(r[16] || '').trim()),
    cert: cert || ''
  };
}

/**
 * Memeriksa folder, nama dan jenis foto dari kelas lama.
 * Masukan: file objek Drive, login ID peserta, day nomor hari, slot urutan foto.
 * Hasil: Menghentikan proses bila foto tidak cocok.
 */
// Memperbarui folder saat memproses gambar.
function fotoRiwayat_(file, login, day, slot) {
  const parents = file.getParents();
  let folder = false;
  while (parents.hasNext())
    if (parents.next().getId() === '1luBfilKzCmyUBeOD14qcfqpDmPvnMcV_') {
      folder = true;
    }
  const prefix = login + '_' + (slot === 5 ? 'ka' : 'mp') + day;
  const name = norm_(file.getName());
  require_(
    folder &&
      name.startsWith(prefix) &&
      !/^\d/.test(name.slice(prefix.length)) &&
      file.getMimeType() === 'image/jpeg',
    'Foto lama tidak tersedia.'
  );
}
