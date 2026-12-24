# Beratidealku FIT Challenge | Audit dashboard R67.45
24 Desember 2026

## Pemasangan
1. Cadangkan kode aktif. Bandingkan Dashboard.gs di editor dengan basis R67.42 bila ada modifikasi lokal. Timpa isi Dashboard.gs di gsFITChallenge dengan AppsScript/Dashboard.gs. Simpan dan perbarui deployment yang digunakan sekarang dengan versi baru agar URL tetap.
2. Di GitHub amihaji/beratideal timpa hanya formDashboard.html dan js/jsDashboard.js. Folder AppsScript dan Audit tidak perlu diunggah ke website.
3. Muat ulang browser. Jangan jalankan tambahRelasi_ atau pasangDashboard64_ dari editor. Penyimpanan berjalan melalui tombol Simpan.
4. Bila perlu membatalkan pembaruan, kembalikan dua file web dan versi deployment terdahulu. Perubahan kode tidak membatalkan data yang telah disimpan.

## Temuan dan cakupan
Kedua file frontend GitHub cocok dengan basis R67.44 sebelum perubahan. Backend dievaluasi dari paket terakhir. Kode deployment aktif belum dibandingkan langsung. Pemeriksaan spreadsheet aktif hanya membaca header. Tidak ada perubahan data atau kolom.

| Menu | Sumber dan hasil audit |
|---|---|
| Fit Tracker, Program, Analytics | Membaca PROGRAM dan DATAKONSUMEN. Uji simulasi jalur awal dan pembatasan sponsor. Belum verifikasi seluruh grafik dan Excel. |
| Peserta, Aktivitas | Tambah membuat akun TabelUser. Peserta tampil sesudah pengaitan di CRM atau ada aktivitas. Aktivitas membaca PROGRAM. Akun baru dan alur 10 hari perlu uji terpisah. |
| Pendaftaran | Form sebelumnya mengirim daftar yang ditolak server. Kini Admin dapat menambahkan satu baris DAFTAR. Status bayar dicatat manual. Tidak membuat peserta, mengirim pesan atau mengonfirmasi transfer. |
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
