// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 11 / 15     Feedback.gs
 * Validasi testimoni dan pencegahan kiriman ganda
 *
 *   saveFeedback_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Memeriksa isi testimoni serta mencegah pengiriman ganda.
 * Masukan: login dan id adalah identitas lama dan produksi. value berisi jawaban. own
 *   mencari baris peserta. safe melindungi teks.
 * Hasil: Menambah satu baris FEEDBACK dan mengembalikan objek kosong.
 */
// Menyimpan feedback.
function saveFeedback_(login, value, own, safe, id) {
  require_(!profilRiwayat_(login).used, 'Testimoni sudah diterima sebelumnya.');
  require_(
    typeof value.story === 'string' &&
      typeof value.extra === 'string' &&
      value.story.trim().length >= 10 &&
      value.story.length <= 3000 &&
      Array.isArray(value.options) &&
      value.options.length &&
      value.options.every((i) => ['0', '1', '2', '3'].includes(i)) &&
      value.extra.length <= 500 &&
      (!value.options.includes('3') || value.extra.trim().length >= 10)
  );
  require_(!own('FEEDBACK').length, 'Feedback sudah tersimpan. Muat ulang halaman.');
  sheet_('FEEDBACK').appendRow([
    id,
    new Date(),
    safe(value.story),
    value.options.join(','),
    safe(value.extra)
  ]);
  return {};
}
