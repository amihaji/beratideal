/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 02 / 15     Config.gs
 * ID spreadsheet, kolom status dan tingkat aktivitas
 *
 *   DB, COL, LEVELS, userDB26, deny30_, legacyDb27
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
// DB menyimpan lokasi kuis dan data produksi.
const DB = {
  "dbQuiz": "1xUWdAJVuJnoRQ07k_Ch4zapZruhM4Q3B7ZBCP-Bi2Mw",
  "production": "187o75MXsgp0hBx2O-vZBMxQi3j1Ow7VhbbJ14s4UDaA"
};
// Urutan status dari Materi sampai Selesai. Nomor kolom dimulai dari 1.

// F Materi, Q Meal Plan, Z Workout, AB Water, AE Istirahat, AW Tracking, AX Tanya, AY Selesai.
const COL = [6, 17, 26, 28, 31, 49, 50, 51];

// Urutan ini mengikuti pilihan tingkat aktivitas dengan indeks 0 sampai 4.
const LEVELS = ['Sedikit/Tidak Olahraga',
    'Olahraga ringan 1-3 hari/minggu',
    'Olahraga moderat 3-5 hari/minggu',
    'Olahraga berat 6-7 hari per minggu',
    'Olahraga sangat aktif + Kegiatan fisik'];
const userDB26 = '1oNOSh0L9HkXDpEXGMAZOVRMw7crMGWbuOKUu7f4sSqY';
const deny30_ = 'User ID atau password salah, atau akses belum aktif.';
const legacyDb27 = '12PzCrNdv_0Xxa4a8RBBv4d005hXmYFY5DjqxGl3QbE8';
