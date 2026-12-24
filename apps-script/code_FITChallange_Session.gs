// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 05 / 15     Session.gs
 * Pemeriksaan token dan masa berlaku sesi
 *
 *   readSession_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Memeriksa format token, masa berlaku dan jenis klien.
 * Masukan: request membawa token, cache menyimpan sesi, binding adalah klien yang
 *   diharapkan.
 * Hasil: Kunci cache dan data sesi. Sesi tidak sah menghentikan proses.
 */
// Membaca sesi untuk mengenali pengguna aktif.
function readSession_(request, cache, binding) {
  require_(
    typeof request.token === 'string' && /^[a-f0-9-]{72}$/i.test(request.token),
    'Sesi berakhir.'
  );
  const key = 'uid34.session.' + request.token;
  const session = JSON.parse(cache.get(key) || 'null');
  require_(
    session && session.until > Date.now() && binding === session.binding,
    'Sesi berakhir. Masuk kembali.'
  );
  return {
    key,
    session
  };
}
