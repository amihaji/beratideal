# Beratidealku & FITChallange | R65.1 | 22 Desember 2026

Tujuan tahap ini adalah integrasi langsung R64 pada data uji yang sudah ada sesuai arahan Amin. Desain R63, basis R48 dan sponsor berdasarkan ID tetap berlaku.

## Selesai dan terverifikasi
Repo amihaji/beratideal memakai CNAME www.beratidealku.com. Isi loginBeratideal.html, formDashboard.html, js/dashboard64.js dan js/jsFrmDaftar.js di branch default sesuai paket R64 setelah normalisasi akhir baris. Tidak ada commit baru. Keempat kolom tujuan sebelumnya kosong. Penulisan dan baca ulang berhasil di dbReferral REFERRAL Y1 (Link Member Herbalife), dbDaftarBeratideal DAFTAR AA1, dbProgram DATAKONSUMEN AA1 dan dbWETools DataWE AQ1 (SponsorID64). Pada tahap awal hanya header yang diubah. File baru PROJECT_CHECKPOINT_R65.md. Kode tetap R64.

## Implementasi R65.1
Deployment gsFITChallenge versi 8, gsDaftarBeratideal 43 dan gsReferral 16 cocok dengan URL di jsLoadUrlPublic.js. Tidak ada deploy baru. Integrasi65.gs di editor gsFITChallenge menjalankan periksaIntegrasi65 untuk semua akun aktif. Otorisasi, folder privat dan header berhasil diperiksa.
PROGRAM B2:B18 memakai ID polos sementara Authentication.gs mengembalikan r32.login. Setelah verifikasi ID dan hari unik, kunci asli beserta hari dicadangkan di Script Properties R65_BACKUP_ID_PROGRAM. Hanya 17 sel kolom B diperbarui dengan awalan r32. Penulisan diverifikasi dan jumlah hari kedua akun berizin dicocokkan. Kode migrasi sekali pakai telah dilepas. Jangan jalankan migrasi ulang atau menimpa baris yang berubah setelahnya.
## Uji langsung
Log 15.18.38 selesai. Admin membaca 3 peserta, 2 pesanan, 13 WE dan 3 CRM. Member tanpa SponsorID64 tidak menerima baris. Satu peserta tanpa izin ditolak. Dua peserta berizin hanya dapat mengakses portal peserta dan batas modul berubah dari 0 ke 10 dan 2. Uji server lewat editor, tanpa mengetik sandi. Browser tanpa sesi diarahkan ke login. Tidak ada pengiriman pesan.
## Tersisa dan langkah berikutnya
Kedua profil referral belum memiliki URL Herbalife. AA DATAKONSUMEN dan DAFTAR serta AQ DataWE belum memiliki ID sponsor. Konfirmasi hubungan akun dan pemilik link sebelum mengisi agar akses tidak salah. Uji login browser per peran, tampilan Member dengan data terikat, pendaftaran hingga pembelian, pembayaran dan notifikasi belum lengkap. Periksa FONNTE_TOKEN sebelum memakai pengiriman. Publikasi materi dan nutrisi tetap sesuai batas R64. File catatan baru PROJECT_CHECKPOINT_R65.1.md.
