// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// API publik hanya untuk pratinjau sponsor, tanpa rekening dan kontak pribadi lain.
// Menangani permintaan HTTP GET yang masuk ke aplikasi web.
function doGet(e) {
  const p = e.parameter || {},
    cb = p.callback || '';
  const a = String(p.slug || p.ref || '')
    .trim()
    .toLowerCase();
  let out = {
    status: 'error',
    message: 'Referral tidak tersedia.'
  };
  if (p.action === 'getReferralBySlug' && /^[a-z0-9_-]{2,40}$/.test(a)) {
    const rows = SpreadsheetApp.openById('1QBXPEYLNDYuu_dsoyTE6cgshLLq_fpNA7QNEWXXUuJc')
      .getSheetByName('REFERRAL')
      .getDataRange()
      .getDisplayValues()
      .slice(1)
      .filter(
        (r) =>
          r[19].trim().toLowerCase() === a &&
          r[23].trim().toUpperCase() === 'AKTIF' &&
          r[24]
      );
    if (rows.length === 1)
      out = {
        status: 'success',
        data: {
          nama: rows[0][3],
          telp: rows[0][6]
        }
      };
  }
  const body = JSON.stringify(out);
  if (/^[a-zA-Z_$][a-zA-Z0-9_$]{0,99}$/.test(cb))
    return ContentService.createTextOutput(cb + '(' + body + ')').setMimeType(
      ContentService.MimeType.JAVASCRIPT
    );
  return ContentService.createTextOutput(body).setMimeType(
    ContentService.MimeType.JSON
  );
}
