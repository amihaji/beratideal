# Beratidealku & FITChallange
22 Desember 2026 | R64 | Implementasi awal untuk uji integrasi

## Tujuan dan acuan
Menghubungkan dashboard Admin dan Member yang disetujui pada R63 ke layanan Apps Script yang ada. Sumber lokal berasal dari beratideal_Versi_1.0 dan R48. Belum diverifikasi terhadap kode aktif di server. R63 disetujui untuk desain. R64 belum disetujui untuk produksi.

## Keputusan dan hasil
Pertahankan satu database program, proyek Apps Script terpisah, navigasi HP, ikon aksi, Analytics, ekspor Fit Tracker, WETools dalam FollowUp WE dan tombol tutup R63. Admin dan Member menggunakan sesi R48. Sponsor mengacu ke ID dan link Herbalife profil. Tidak ada tautan pembelian default di jalur login R64. Riwayat aktivitas peserta hanya dibaca.
File R64 meliputi 01-GitHub/loginBeratideal.html, formDashboard.html, js/dashboard64.js, js/jsFrmDaftar.js dan 02-Privat/gsFITChallenge/Code.gs, Dashboard64.gs, Pendaftaran/Code.gs serta Referral/Code.gs. Panduan BACA-DULU.md dan Template-Kuis.xlsx dari R63 disertakan.

## Pengujian lokal
Node memeriksa sintaks JS, login dan GS. DOM tiruan menjalankan navigasi 15 menu Admin dan 9 menu Member dengan izin lengkap. Data sintetis menguji pembatasan sponsor, penolakan peserta dan penulisan Member tanpa hak, konflik revisi, simpan master tiruan, pembuatan Member dengan verifikasi bcrypt, profil referral, kode salah, nomor ganda, pengikatan peserta, penolakan sponsor pengganti, validasi URL dan dua penggantian link portal R36. Ekspor XLSX dibuka ulang dengan openpyxl dan nilai peserta diperiksa. Tidak ada pengiriman pesan atau transaksi nyata dalam pengujian.

## Pekerjaan aktif dan tersisa
Paket uji disiapkan. Belum ada deployment, uji browser nyata, Google Sheets, Drive, pengiriman, pembayaran atau verifikasi eksternal Herbalife. Risiko meliputi API lama, token lama, penulisan lintas tabel, hak folder, keterbatasan waktu Apps Script dan ukuran data. Sesuaikan dependensi sesuai BACA-DULU.md. Identitas sponsor DataWE masih perlu pemetaan. Publikasi materi dan kuis, penggabungan master nutrisi ke peserta, pengelolaan transaksi lanjutan dan pemulihan penuh belum selesai.

## Tahap berikutnya
Jalankan uji integrasi pada salinan terisolasi mengikuti BACA-DULU.md. Validasi hak akun, kesesuaian struktur, sponsor dan regresi peserta dahulu. Catat hasil sebelum memperluas pengelolaan data dan menyiapkan rilis produksi. Jangan mengulang migrasi R48.
