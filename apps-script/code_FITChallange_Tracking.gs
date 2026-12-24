// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 08 / 15     Tracking.gs
 * Validasi enam masukan tracking dan perhitungan hasil
 *
 *   evaluateTracking_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Memeriksa hari tracking dan rentang enam nilai sebelum menghitung hasil.
 * Masukan: track menandai hari 1, 5 atau 10. value memuat jenis kelamin, umur, kg, tinggi,
 *   lingkar perut dan indeks aktivitas. progress adalah objek hari ini.
 * Hasil: Mengisi progress.eval dengan sembilan hasil.
 */
// Mengolah hasil pemantauan peserta.
function evaluateTracking_(track, value, progress) {
  require_(
    track &&
      Array.isArray(value) &&
      value.length === 6 &&
      ['Pria', 'Wanita'].includes(value[0]) &&
      [
        [18, 80],
        [40, 150],
        [100, 190],
        [68, 110],
        [0, 4]
      ].every(
        ([a, b], i) =>
          /^\d+(\.\d+)?$/.test(value[i + 1]) && +value[i + 1] >= a && +value[i + 1] <= b
      ) &&
      LEVELS[value[5]]
  );
  progress.eval = hitungParameter({
    mJenisKelamin: value[0],
    mUmur: +value[1],
    mBeratBadan: +value[2],
    mTinggiBadan: +value[3],
    mLingkarPerut: +value[4],
    mAktivitasFisik: LEVELS[value[5]]
  });
}
