# Beratidealku & FIT Challenge | R67.19 | 23 Desember 2026
Tujuan tahap ini adalah memulihkan login bersama tanpa mengubah akses, data pengguna, alur kuis, template PDF atau penomoran.

## Bukti dan pekerjaan selesai
Alamat /exec dari js/jsLoadUrlPublic.js dalam beratideal_Versi_1.1.zip menampilkan SyntaxError: Identifier 'certTemplate17_' has already been declared (line 1, file "Sertifikat6717"). Login web menangkap kegagalan umum sebagai pesan koneksi. Dalam 18 sumber FIT Challenge di ZIP hanya ada satu deklarasi. Lokasi salinan lainnya di deployment belum diketahui.
Sertifikat6717.gs R67.19 membatasi konstanta dan fungsi bantu di dalam certificate6717_. Quiz.gs tetap memanggil fungsi yang sama. Tidak ada perubahan GitHub, database atau deployment.

## Validasi
Node mereproduksi konflik saat kode lama dimuat dua kali. Uji 18 file dengan pengganti saja dan bersama satu salinan lama dalam kedua urutan lolos. Simulasi doPost menghasilkan peran dan token Admin serta Member dengan akun, pemeriksaan sandi dan layanan Google tiruan. Permintaan sertifikat tanpa hasil lulus ditolak. Belum menguji akun nyata atau PDF di Google.

## Pemasangan dan tindak lanjut
Perlu akses editor gsFITChallenge dan deployment yang digunakan website. Cadangkan sumber di luar proyek. Timpa isi tab Sertifikat6717.gs dengan file R67.19. Cari function certificate6717_ di seluruh proyek dan pastikan hanya satu definisi. Jika ada salinan lama di tab lain, hapus hanya blok duplikat setelah dibandingkan. Jangan hapus fungsi kuis atau tab gabungan. Simpan.
Pilih Deploy > Manage deployments > deployment Web App yang URL-nya cocok dengan URL_loginBeratideal > Edit > New version > Deploy. Pertahankan URL dan pengaturan akses. Buka /exec untuk memastikan SyntaxError hilang kemudian uji login Admin, Member, Peserta dan cek unduhan sertifikat peserta lulus. Jika masih gagal catat pesan /exec dan status eksekusi doPost tanpa sandi atau token. Tahap aktif menunggu penerapan dan UAT.
