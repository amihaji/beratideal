/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 10 / 15     Quiz.gs
 * Bank soal, penilaian dan sertifikat PDF
 *
 *   bank_
 *   gradeQuiz_
 *   getCertificate_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Membaca maksimal sepuluh soal lengkap dan mencocokkan kunci jawaban.
 * Masukan: Tanpa masukan. Sumber dari tab QUIZ.
 * Hasil: Daftar soal, empat pilihan dan kunci untuk penilaian di server.
 */
function bank_() {
  return sheet_('QUIZ', DB.dbQuiz).getDataRange().getDisplayValues().slice(1).map(r => {
    const choices = r.slice(4, 8).map(v => v.replace(/^[A-D][.)]\s*/i, '').trim());
    const key = String(r[8] || '').trim();
    const answer = /^[a-d]$/i.test(key) ? key.toUpperCase() : 'ABCD'[choices.findIndex(v => norm_(v) === norm_(key))];
    return [r[1], choices, answer];
  }).filter(q => q[0] && q[1].length === 4 && q[1].every(Boolean) && q[2]).slice(0, 10);
}

/**
 * Membandingkan sepuluh jawaban dengan kunci dan mencatat nilai bila belum lulus.
 * Masukan: value adalah jawaban, result hasil lulus sebelumnya, id peserta.
 * Hasil: Daftar nomor jawaban salah dalam properti wrong.
 */
function gradeQuiz_(value, result, id) {
  const bank = bank_();
  require_(bank.length === 10 && value.length === 10 && Array.isArray(value) && value.every(a => /^[A-D]$/.test(a)));
  const wrong = bank.map((q, i) => q[2] === value[i] ? 0 : i + 1).filter(Boolean);
  if (!result) {
    sheet_('HASIL_QUIZ').appendRow([id, new Date(), 100 - 10 * wrong.length, wrong.length ? 'ULANG' : 'OK', Utilities.getUuid()]);
  }
  return {
    wrong
  };
}

/**
 * Memeriksa kelulusan, mengambil PDF yang ada atau membuat sertifikat.
 * Masukan: result adalah catatan lulus, id dan name adalah identitas peserta.
 * Hasil: Tautan dan isi PDF dalam bentuk Base64.
 */
function getCertificate_(result, id, name) {
  require_(result, 'Lulus kuis terlebih dahulu.');
  const props = PropertiesService.getScriptProperties();
  const key = 'pdf32_' + result.r[4];
  const pdfResponse = f => ({
    url: f.getUrl(),
    pdf: Utilities.base64Encode(f.getBlob().getBytes())
  });
  // Gunakan kembali PDF yang masih tersedia agar tidak membuat duplikat.
  if (props.getProperty(key)) {
    try {
      const old = DriveApp.getFileById(props.getProperty(key));
      if (!old.isTrashed()) {
        return pdfResponse(old);
      }
    } catch (e) {}
  }
  const doc = DocumentApp.create('Sertifikat FIT ' + id);
  const body = doc.getBody();
  try {
    for (const [line, size] of [['FIT CHALLENGE', 22], ['Sertifikat Penyelesaian', 28], [name, 24], ['Telah menyelesaikan Program 10 Hari dan lulus kuis dengan nilai 100/100.', 14], ['Kode sertifikat ' + result.r[4], 11]]) {
      const el = body.appendParagraph(String(line)).setAlignment(DocumentApp.HorizontalAlignment.CENTER).setSpacingBefore(24);
      el.editAsText().setFontSize(size).setForegroundColor('#12395e');
    }
    doc.saveAndClose();
    const saved = DriveApp.createFile(DriveApp.getFileById(doc.getId()).getAs(MimeType.PDF).setName('Sertifikat-FIT-' + id + '.pdf'));
    props.setProperty(key, saved.getId());
    return pdfResponse(saved);
    // Hapus dokumen kerja setelah PDF dibuat, termasuk jika terjadi kesalahan.
  } finally {
    DriveApp.getFileById(doc.getId()).setTrashed(true);
  }
}
