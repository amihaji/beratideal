// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.32 | 23 Desember 2026 | Gunakan penerbit di Sertifikat.gs, pertahankan penilaian.
/* FIT Challenge R67.20 | Quiz.gs | Publikasi R67.16 dan sertifikat R67.17 */
/**
 * Membaca maksimal sepuluh soal lengkap dan mencocokkan kunci jawaban.
 * Masukan: Tanpa masukan. Sumber dari tab QUIZ.
 * Hasil: Daftar soal, empat pilihan dan kunci untuk penilaian di server.
 */
// Menyiapkan kumpulan soal kuis.
function bank_() {
  if (typeof kuisAktif_ !== 'undefined' && kuisAktif_)
    return kuisAktif_;
  return sheet_('QUIZ', DB.dbQuiz)
    .getDataRange()
    .getDisplayValues()
    .slice(1)
    .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r) => {
      const choices = r.slice(4, 8).map((v) => v.replace(/^[A-D][.)]\s*/i, '').trim());
      const key = String(r[8] || '').trim();
      const answer = /^[a-d]$/i.test(key)
        ? key.toUpperCase()
        : 'ABCD'[choices.findIndex((v) => norm_(v) === norm_(key))];
      return [r[1], choices, answer];
    })
    .filter((q) => q[0] && q[1].length === 4 && q[1].every(Boolean) && q[2])
    .slice(0, 10);
}

/**
 * Membandingkan sepuluh jawaban dengan kunci dan mencatat nilai bila belum lulus.
 * Masukan: value adalah jawaban, result hasil lulus sebelumnya, id peserta.
 * Hasil: Daftar nomor jawaban salah dalam properti wrong.
 */
// Mencocokkan jawaban peserta dengan kunci kuis.
function gradeQuiz_(value, result, id) {
  const bank = bank_();
  require_(
    bank.length === 10 &&
      value.length === 10 &&
      Array.isArray(value) &&
      value.every((a) => /^[A-D]$/.test(a))
  );
  const wrong = bank.map((q, i) => (q[2] === value[i] ? 0 : i + 1)).filter(Boolean);
  if (!result) {
    sheet_('HASIL_QUIZ').appendRow([
      id,
      new Date(),
      100 - 10 * wrong.length,
      wrong.length ? 'ULANG' : 'OK',
      Utilities.getUuid()
    ]);
  }
  return {
    wrong
  };
}

/** Pembuatan PDF dan nomor tetap ditangani Sertifikat.gs. */
// Mengambil sertifikat setelah memeriksa hasil kuis.
function getCertificate_(result, id, name) {
  return terbitkanSertifikatPeserta_(result, id, name);
}

// Mode pemeriksaan tanpa pembuatan file.
// Membaca arsip kuis.
function bacaArsipKuis_(result, id) {
  return terbitkanSertifikatPeserta_(result, id, '', true);
}
