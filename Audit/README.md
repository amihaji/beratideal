# Beratidealku FIT Challenge | Audit dashboard R67.46
24 Desember 2026

## Pemasangan
1. Cadangkan kode aktif. Bandingkan Dashboard.gs di editor dengan basis R67.45 bila ada modifikasi lokal. Timpa isi Dashboard.gs di gsFITChallenge dengan AppsScript/Dashboard.gs. Simpan dan perbarui deployment yang digunakan sekarang dengan versi baru agar URL tetap.
2. Di GitHub amihaji/beratideal timpa hanya formDashboard.html dan js/jsDashboard.js. Folder AppsScript dan Audit tidak perlu diunggah ke website.
3. Muat ulang browser. Jangan jalankan tambahRelasi_ atau pasangDashboard64_ dari editor. Penyimpanan berjalan melalui tombol Simpan.
4. Bila perlu membatalkan pembaruan, kembalikan dua file web dan versi deployment terdahulu. Perubahan kode tidak membatalkan data yang telah disimpan.

## Tahap 2 | Pendaftaran hingga aktivasi
Form publik yang sudah ada menggunakan layanan pendaftaran terpisah. Alur baru dimulai dari baris DAFTAR yang sudah tersimpan. Tidak perlu mengubah form publik, struktur spreadsheet atau URL deployment. Belum ada pengujian layanan publik secara langsung.

1. Admin membuka Pendaftaran, memilih ikon perisai Verifikasi pada nomor pesanan. Alternatifnya gunakan Hubungkan Akun pada baris CRM terkait. Member tidak dapat menyetujui pembayaran.
2. Periksa pesanan, rekening tujuan dan dana masuk pada mutasi bank. Tautan bukti Drive hanya pendukung. Status OK pada data lama tidak mengaktifkan peserta dengan sendirinya.
3. Cocokkan sponsor. Sponsor harus aktif dengan profil Referral dan format link Herbalife valid. SponsorID64 yang terisi tidak dapat diganti lewat proses ini. Jika kosong, admin wajib memastikan pilihan yang benar.
4. Pilih akun peserta yang sesuai atau buat akun baru. Untuk akun baru, alamat email dan nomor telepon harus valid. Kata sandi awal minimal 12 karakter, maksimal 72 byte. Sampaikan secara pribadi. Aplikasi tidak mengirim kata sandi atau memaksa pergantian pada login pertama.
5. Masukkan jumlah aktual dalam rupiah tanpa pemisah. Nominal transfer menjadi acuan termasuk kode unik. Bila kosong atau tanda hubung, acuan adalah harga. Centang konfirmasi setelah dana benar-benar diterima lalu tekan Verifikasi & Aktifkan.
6. Sistem mengisi atau mengaitkan DATAKONSUMEN, mencatat Lunas di DAFTAR dan mengisi tanggal bayar jika kosong dengan waktu verifikasi. Bukti transfer dan tanggal yang sudah ada dipertahankan. Login akun baru dibuka setelah baca ulang data. Tidak memulai modul, meluluskan kuis, menerbitkan sertifikat, atau mengubah status penerimaan produk.
7. Jika gagal, muat ulang dahulu. Jika akun baru sudah terbentuk, pilih akun itu pada percobaan berikutnya. Jangan buat akun pengganti. Akun lama yang dinonaktifkan atau terkunci memerlukan pemeriksaan terpisah. Akun yang terikat pada pesanan lain tidak dipakai untuk pesanan baru. Pembelian ulang belum termasuk alur ini.

## Uji dan batas tahap 2
Jalankan node Audit/uji.cjs dari folder ekstraksi. Data sintetis dan tiruan autentikasi menguji alur tombol, nominal, akses admin, konflik identitas, percobaan ulang, penyimpanan bukti dan pemulihan setelah interupsi. Kode produksi memakai bcrypt proyek yang sudah ada. Akun peserta baru yang dibuat dari menu Peserta juga menunggu verifikasi. Akun lama yang sudah aktif tidak dinonaktifkan. Penanda akun baru disimpan di Script Properties hingga aktivasi. Jika penanda hilang, jangan aktifkan otomatis. Periksa akun dari editor.
Data lintas spreadsheet tidak bersifat atomik. Penguncian hanya berlaku di proyek Apps Script yang sama. Sebelum produksi, uji satu pesanan dummy pada salinan database dan deployment uji, mulai dari referral, unggah bukti, verifikasi, login peserta, akses sponsor dan progres. Jangan memakai pesanan asli untuk mencoba tombol verifikasi.

## Temuan dan cakupan
Kedua file frontend GitHub cocok dengan basis R67.45 sebelum perubahan. Backend dievaluasi dari paket terakhir. Kode deployment aktif belum dibandingkan langsung. Pemeriksaan spreadsheet aktif hanya membaca header. Tidak ada perubahan data atau kolom.

| Menu | Sumber dan hasil audit |
|---|---|
| Fit Tracker, Program, Analytics | Membaca PROGRAM dan DATAKONSUMEN. Uji simulasi jalur awal dan pembatasan sponsor. Belum verifikasi seluruh grafik dan Excel. |
| Peserta, Aktivitas | Tambah membuat akun peserta dengan Login N hingga verifikasi. Peserta tampil sesudah pengaitan di CRM atau ada aktivitas. Aktivitas membaca PROGRAM. Akun baru dan alur 10 hari perlu uji terpisah. |
| Pendaftaran | Form sebelumnya mengirim daftar yang ditolak server. Kini Admin dapat menambahkan satu baris DAFTAR. Admin memeriksa dana masuk. Verifikasi mengaitkan CRM dan mengaktifkan peserta. Tidak ada koneksi langsung ke bank atau pengiriman pesan. |
| FollowUp CRM | Tambah satu baris DATAKONSUMEN. Gunakan nomor sama persis dengan DAFTAR, nama, program dan sponsor yang cocok. Hubungkan Akun mengisi ID peserta dan sponsor. ID peserta tidak diketik bebas. FEEDBACK dibaca bila ada. |
| FollowUp WE | Tambah satu prospek DataWE. Hasil survei lengkap tetap berasal dari WETools. Jadwal tindak lanjut tersimpan di master. |
| Referral | Tambah dan ubah profil sendiri di REFERRAL. Kode duplikat ditolak. |
| Nutrisi dan Meal Plan | Bahan, satuan, resep, produk, panduan dan pemetaan manual tersimpan di master JSON Drive. Catatan aktivitas peserta hanya dibaca. |
| Materi dan kuis | Master media dan kuis tersimpan sebagai draf di Drive. Publikasi, impor Excel dan unggahan asli belum diuji. |
| User dan hak akses | TabelUser. Edit izin dan status, tanpa mengubah identitas. Simulasi akun dinonaktifkan lulus. |
| Log notifikasi | LogNotif hanya dibaca. Kolom sandi tidak ditampilkan. |
| Backup dan restore | Cadangan JSON hanya sembilan kelompok master. Tidak mencakup akun, transaksi atau file media. Pemulihan produksi tidak dijalankan. |
| Uji integrasi | Ringkasan data sesi. Tidak membuktikan perubahan tersimpan setelah login ulang. |

## Aturan dan keterbatasan
- Penambahan manual khusus admin. Tanggal, nama, telepon dan sponsor aktif wajib diisi. Untuk DAFTAR dan DATAKONSUMEN, isi nomor pesanan, program dan harga rupiah utuh. Nomor unik di setiap tabel. Prospek WE dicek berdasarkan tanggal yang diinput, telepon dan sponsor.
- Tidak ada kolom tersendiri untuk catatan dan status tindak lanjut CRM maupun status tindak lanjut WE. Form tambah tidak meminta data tersebut. Kontak sponsor diambil dari TabelUser. Pengaitan akun tetap melalui tombol Hubungkan Akun.
- Tambah, detail dan pengaitan mengikuti kewenangan menu yang tersedia. Tidak menambah hak edit atau hapus transaksi. Penghapusan melalui editor dibatasi ke master. Penulisan ke dua spreadsheet pada pengaitan akun belum atomik.
- Data uji memakai nama sintetis. Jalankan node Audit/uji.cjs dari folder hasil ekstrak untuk simulasi lokal. Skrip memakai tiruan DOM, Drive dan Sheets. Tidak memakai akun aktif. Uji sembilan master mencakup penyimpanan koleksi dan konflik versi dengan data sederhana, bukan setiap variasi formulir.
- UAT yang tersisa di salinan pengujian adalah logout dan login ulang, verifikasi format tanggal dan nominal, hak akses deployment, upload, publikasi, backup dan alur pembayaran sampai aktivasi. Jangan gunakan transaksi asli untuk simulasi.
