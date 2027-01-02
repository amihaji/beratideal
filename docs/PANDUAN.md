# Foto Makanan | FIT Challenge
R67.63, 2 Januari 2027

## Pemasangan
1. Salin isi Website ke folder beratideal sesuai struktur aslinya. Tambahkan foto.html di samping prog10hari.html. Timpa prog10hari.html dan js/jsDashboard.js. Gunakan images/LogoFITChallenge.png jika belum ada. Pertahankan js/jsLoadUrlPublic.js yang sudah aktif.
2. Push GitHub dan tunggu sampai /foto.html bisa dibuka. Tanpa kode akan muncul “Tautan foto tidak lengkap.” Ini normal.
3. Di gsFITChallenge timpa isi Code.gs dan Program.gs dari AppsScript. Simpan, lalu Deploy > Manage deployments > Edit > New version > Deploy pada deployment yang sama. Tidak perlu setup, mengganti ID, mengubah izin Drive atau menghapus data.
4. Muat ulang website dan dashboard agar tidak menggunakan cache lama.

## Akses
Tautan baru memberikan akses ke nama, catatan dan satu foto bagi siapa pun yang memiliki tautan, tanpa login atau batas waktu. Jangan bagikan ke grup. Gunakan foto makanan saja. Tautan WhatsApp terdahulu tetap privat. Penggantian kiriman pada peserta, hari dan waktu makan yang sama mengganti tautan aktif. Foto yang dihapus atau dipindah ke sampah tidak tampil.
Untuk mencabut hanya tautan baru, pemilik dapat menghapus properti BagikanMeal: diikuti 32 karakter pertama sesudah #foto= pada tautan tersebut. Cocokkan seluruh nama properti sebelum menghapus. Ini juga menghapus penanda duplikasi dan referensi draf WA pada dashboard. Foto final PROGRAM tetap ada. Jangan menghapus properti lain.
Data tautan memakai Script Properties. Pantau kapasitas saat jumlah peserta naik. Jangan memublikasikan folder Drive.

## Uji setelah pemasangan
- Kirim satu foto uji baru. Buka tautannya di jendela privat tanpa login. Periksa nama, hari, menu, foto dan pembesaran. Pratinjau WhatsApp bisa bergantung pada cache aplikasi.
- Dashboard > Nutrisi & Meal Plan > Catatan peserta > ikon Lihat Foto. Admin melihat semua. Member aktif dengan izin Peserta dan Aktivitas hanya melihat binaan berdasarkan SponsorID atau kecocokan unik nama dan WA Coach. Master nutrisi tetap khusus Admin.
- Foto final dari PROGRAM diutamakan. Draf dari pengiriman baru yang diterima Fonnte tersedia sebelum penyelesaian Meal Plan.
- Uji akun Member lain tanpa memberikan tautan WA kepadanya. Peserta tersebut tidak boleh muncul di dashboard akun pembanding.

## Validasi lokal
Simulasi Node menguji akses foto, penolakan pengguna lain, pergantian Coach, draf, pengiriman ganda, pemisahan tautan lama dan pencabutan. Chromium menggunakan respons simulasi pada layar 375 dan 1200 piksel. Belum diuji pada deployment aktif. Tidak ada kiriman WhatsApp nyata dari revisi ini.
