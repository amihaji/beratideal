# Beratidealku & FIT Challenge | R67.14 | 23 Desember 2026
Tujuan revisi navigasi dan tindak lanjut UAT R67.13. Sumber amihaji/beratideal cocok dengan R64, blob HTML 1f6e6e702e2f5d9ca0ddcc243d16999b2d146630 dan JS 171a6a4bc5422cc31691e6aac6ee7fbb4c60ff79. Acuan backend Dashboard64.gs paket R64. Tidak mengubah Apps Script, data, login atau deployment.
## Implementasi lokal
- formDashboard.html dan js/dashboard64.js pada Beratidealku-R67.14.zip. Latar logo abu muda penuh, menu min 38 px dan jarak 6 px. Footer HP tetap. Preview-Menu-R67.14.html hanya untuk melihat sidebar.
- Daftar profil memakai User ID sponsor, status dari data aktual. Nama pemilik sebelumnya ditampilkan sebagai calon peserta.
- Catatan FIT Challenge dibaca dari people.notes yang sudah tersedia melalui aktivitas dan ditampilkan terpisah dari pemetaan manual. Tidak disalin ke backup master. Template Excel memakai Blob.
## Validasi
Sebelum revisi, pratinjau Admin tiga peserta memiliki href Herbalife yang sama dengan link Hesty. Aktivitas Amin hari pertama menampilkan 5 catatan. Tidak membuka pendaftaran eksternal.
Node dengan data simulasi menguji render Admin dan Member, filter AKTIF, catatan, hari, pencarian dan escape HTML. Template identik dengan R64/Template-Kuis.xlsx dan terbaca openpyxl. Chromium lokal tidak tersedia untuk validasi visual dan klik unduh baru.
## Sisa dan dependensi
Penerbitan master materi dan soal ke portal belum terverifikasi. Pertahankan pemisahan master internal hingga alur publikasi backend dipastikan. Belum memverifikasi tombol dari sesi peserta. UAT tulis memerlukan salinan terisolasi.
Setelah pasang dua file di repo lama, cek badge R67.14, logo dan jarak pada HP dan desktop, filter AKTIF, catatan hari 1 serta unduhan template. Lanjutkan audit publikasi materi dan soal dengan versi Apps Script aktif. Jangan melakukan transaksi atau penukaran hadiah.
