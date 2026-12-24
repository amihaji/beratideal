# Cara membaca kode Beratidealku

Buka folder beratideal di editor. Mulai dari INDEKS_FUNGSI.md. Komentar menjelaskan maksud fungsi dan beberapa langkah yang panjang. Komentar dibuat dengan bantuan analisis otomatis. Untuk fungsi yang namanya singkat, periksa juga pemanggilnya.

## Latihan pertama

1. Buka formDashboard.html. Cari jsDashboard.js untuk melihat dari mana browser memuat kode.
2. Di js/jsDashboard.js cari paymentForm. Perhatikan parameter i untuk baris yang dipilih dan fromCRM untuk asal tindakan. Ikuti kondisi if dan return untuk memahami kapan proses berhenti.
3. Bandingkan dengan verifyOrder_ dalam ../Uji/AppsScript/Dashboard.gs. Perhatikan pemeriksaan izin dan nominal sebelum perubahan data.
4. Untuk alur sertifikat, buka apps-script/code_FITChallange_Sertifikat.gs. Cari terbitkanSertifikatPeserta_ dan ikuti proses penentuan nomor, nama PDF, folder, dan pencatatan ID berkas.

## Aturan penulisan mulai sekarang

Pertahankan nama berkas. Catat revisi di dalam file. Gunakan dua spasi per tingkat, satu pernyataan per baris dan blok terpisah untuk percabangan panjang. Beri komentar bahasa Indonesia di atas setiap fungsi tentang tujuan, parameter yang kurang jelas, hasil, dan perubahan data penting. Jelaskan alasan validasi sebelum langkah berisiko. Biarkan URL, pola pencarian, isi templat dan gambar Base64 utuh bila pemenggalan dapat mengubah nilainya. Jangan menyunting pustaka eksternal secara manual.

## Batas penggunaan

Paket ini untuk belajar secara lokal. Jangan unggah seluruh folder ke GitHub publik. Ada salinan basis data ODS di gSheet dan konfigurasi layanan dalam kode. Riwayat .git tidak disertakan. Pustaka core.min.js, bootstrap.css, fonts.css dan Library_Bcrypt.gs tetap asli. CSS templat code-weTolls-TemplatePDF.html memuat penutup komentar */ di akhir aturan ul. Bagian itu dipertahankan untuk pemeriksaan cetak terpisah.

Kode Dashboard dalam apps-script berasal dari lampiran R67.45. Antarmuka lampiran sudah R67.46. Untuk uji pembayaran gunakan salinan R67.46 di folder Uji sebagai pengganti Dashboard.gs hanya pada salinan proyek uji. Jangan memasang kedua Dashboard bersamaan. Jangan menimpa server yang sudah lebih baru.

Untuk mengulang simulasi dengan Node.js, salin folder Audit, js serta formDashboard.html dari beratideal ke Uji. Jalankan `node Audit/uji.cjs` dari Uji. Lihat Audit/README.md untuk skenario. Simulasi memakai layanan tiruan. Pengujian browser, cetak dan Apps Script asli masih diperlukan sebelum deployment.
