# FITChallange | Meal Plan peserta R47E.1

Paket pembaruan GitHub Pages untuk repositori Beratidealku yang sudah menjalankan R46 atau R47C dengan portal kompatibel R36 dan backend R45. Ini bukan situs mandiri. Login dan penyimpanan memerlukan koneksi ke Apps Script.

## Pemasangan

1. Simpan commit terakhir yang berfungsi. Jika loginBeratideal.html sudah direvisi setelah R47C, bandingkan perubahan sebelum menimpa.
2. Ekstrak ZIP di komputer. Salin isinya ke root repositori, sejajar dengan index.html. Timpa loginBeratideal.html dan gabungkan folder mealplan-r47. Pertahankan huruf besar dan kecil pada nama file. Jangan menghapus file lama lain.
3. Periksa keberadaan js/jsLoadUrlPublic.js serta images/background-1.webp, images/logo-beratidealku.png dan images/herbalife-independent.png di repositori. Gunakan konfigurasi URL yang sudah berfungsi. Tidak perlu mengganti file .gs, mengubah spreadsheet atau deploy ulang Apps Script.
4. Di GitHub Desktop periksa Changes, commit lalu Push origin. Jika memakai web GitHub, unggah hasil ekstraksi beserta foldernya. Jangan unggah ZIP sebagai pengganti kode.
5. Tunggu GitHub Pages selesai. Buka loginBeratideal.html lewat alamat situs dan muat ulang dengan Ctrl+F5. Uji dengan akun khusus sebelum digunakan peserta. Jika gagal, revert commit pembaruan dan push kembali.

## Berkas dan program

- loginBeratideal.html berisi HTML, CSS dan JavaScript. Fungsi install39 memasang perubahan di portal setelah autentikasi. pesertaE memasang editor pada mealView, hitungE menghitung bahan yang diketahui, teksE menyusun keterangan, generate47 membuat PDF. Tidak ada script tambahan yang harus ditempel di Apps Script.
- mealplan-r47 berisi 16 gambar JPG dan 3 templat BIN. Pertahankan ekstensi BIN. PDF pribadi dibuat di browser. Jangan commit hasil PDF peserta atau foto ke GitHub.
- PANDUAN-R47E.1.md dan PROJECT_CHECKPOINT_R47E.1.md adalah dokumentasi. Tidak ada dashboard Admin di paket ini.

## Cara peserta mencatat

Selesaikan Tracking pada hari 1, 5 dan 10 untuk membuka panduan fase terkait. H1 mencakup hari 1 sampai 4, H5 hari 5 sampai 9, H10 menyediakan tujuh contoh hari lanjutan. Pilihan di editor hari 10 mengikuti halaman pertama panduan lanjutan. Menu bersifat umum. Ringkasan Tracking mengikuti peserta.

Unggah satu foto setiap waktu makan. Pilih menu panduan untuk mengganti daftar, atau tambahkan bahan lewat Cari makanan dan Lainnya. Isi jumlah serta satuan. Catatan tambahan dan WhatsApp opsional. Foto WhatsApp dilampirkan manual. Tombol Simpan draf merapikan tampilan dan mempertahankan isian selama sesi di tab tersebut. Muat ulang atau keluar sebelum pengiriman akan menghilangkan draf.

Setelah kelima waktu makan lengkap, pilih Selesai Meal Plan dan konfirmasi. Tunggu sampai catatan terkunci. Portal menggunakan task 1 dan mengirim lima foto serta lima keterangan teks maksimal 2.000 karakter per waktu makan. Keterangan memuat nama, jumlah, satuan, catatan dan subtotal. Riwayat lama tetap mengikuti isi server. Rincian yang memang tidak tersedia tidak dapat dipulihkan dari status selesai.

## Batas perhitungan

Katalog awal memuat 26 bahan dari R47D dengan acuan TKPI 2017 per 100 g. Estimasi hanya untuk energi dan protein bahan berkode yang ditimbang dalam gram. Porsi rumah tangga, input bebas, resep tanpa komposisi dan shake tanpa label tervalidasi tetap dicatat sebagai belum dihitung. Subtotal tidak mewakili seluruh asupan bila ada entri tersebut. Data tersimpan sebagai teks, belum sebagai baris bahan untuk analisis Admin.

## Uji penerimaan setelah pemasangan

- Di HP dan PC, buka akun uji baru dan lama. Periksa urutan Materi, Tracking, Meal Plan pada hari Tracking.
- Cek panduan sebelum dan sesudah Tracking. Unduh PDF 4, 5 dan 7 halaman dan cek ringkasannya pada akun yang sama.
- Cari Apel segar, isi 125 gram. Subtotal 72,5 kkal. Tambahkan Coto Makassar satu mangkuk. Subtotal tetap dan satu entri belum dihitung.
- Ganti foto dan pindah aktivitas. Periksa isian masih ada. Kosongkan jumlah atau satu foto. Tombol selesai harus nonaktif.
- Periksa pratinjau WA dan tutup tanpa mengirim. Lengkapi kelima catatan. Batalkan konfirmasi sekali, lalu selesaikan pada akun uji.
- Login ulang. Cek kelima foto, keterangan, porsi dan penguncian. Pastikan riwayat lama serta aktivitas lainnya masih bisa dibuka.
