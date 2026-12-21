/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 13 / 15     Utilities.gs
 * Penyeragaman teks dan pemeriksaan syarat
 *
 *   norm_
 *   require_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
// norm_ menerima nilai sel dan menghasilkan teks huruf kecil tanpa spasi tepi.
const norm_ = v => String(v || '').trim().toLowerCase();

/**
 * Menghentikan operasi jika syarat tidak terpenuhi.
 * Masukan: ok adalah kondisi yang harus benar. message adalah pesan untuk pengguna.
 * Hasil: Melempar kesalahan bertanda fit jika syarat gagal.
 */
function require_(ok, message = 'Data tidak valid. Periksa isian Anda.') {
  if (!ok) {
    const e = Error(message);
    e.fit = true;
    throw e;
  }
}
