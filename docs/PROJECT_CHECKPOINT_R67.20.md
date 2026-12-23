# Beratidealku & FIT Challenge | 23 Desember 2026 | R67.20
Tujuan tahap ini adalah memulihkan pembacaan dashboard setelah login, mempertahankan akses berbasis sesi, hak pengguna, materi, kuis dan sertifikat R67.19.

## Hasil pemeriksaan
Setelah tahap R67.19, tangkapan layar menunjukkan halaman formDashboard.html R67.16 dan pesan umum dari fitApi. Penyebab produksi belum terverifikasi. Kode yang diperiksa berasal dari beratideal_Versi_1.1.zip dengan Sertifikat6717.gs R67.19. Login dan pembacaan data merupakan dua operasi terpisah.

## Implementasi dan pemasangan
Cadangkan file lama di luar proyek. Di gsFITChallenge ganti seluruh isi tab sesuai nama file di ZIP. Buat tab hanya bila belum ada. Pastikan tidak ada salinan kedua fungsi yang sama di tab lain.
- Publikasi6716.gs merupakan salinan asli dari ZIP untuk memulihkan fungsi publikasi. Periksa bahwa isinya dimulai dengan komentar R67.16 dan fungsi state6716_. Jika sudah identik, biarkan.
- Quiz.gs R67.20 menjaga pembacaan soal bawaan saat variabel publikasi belum tersedia.
- Dashboard64.gs R67.20 menunjukkan tahap yang gagal dan lokasi progres rusak, tanpa melewati data rusak.
- Code.gs R67.20 memisahkan kegagalan metadata publikasi dari pemuatan dashboard. Jika metadata tidak terbaca, tombol publikasi tidak tersedia. Jangan menerbitkan materi sebelum status pulih.
Pertahankan Sertifikat6717.gs R67.19. Simpan dan perbarui deployment Web App lama melalui Deploy > Manage deployments > Edit > New version > Deploy. Tidak perlu mengunggah file privat ke GitHub. Jangan mengubah URL, menghapus properti atau mengosongkan tabel.

## Validasi dan tindak lanjut
Simulasi Node dengan sesi, akun, layanan dan tabel tiruan mereproduksi pesan lama tanpa Publikasi6716.gs. Sepuluh skenario Admin dan Member lulus. Tiga peserta tampil pada kondisi normal, file publikasi hilang dan LIVE6716 tidak valid. Progres rusak menunjukkan PROGRAM BB dan baris. Gangguan DAFTAR menunjukkan D05. Pengujian ini tidak menguji kata sandi, akses Google atau data asli.
Menunggu deployment dan UAT. Perlu editor Apps Script dengan izin sumber Drive dan Sheets. Uji login Admin dan Member lalu cek tiga peserta dan menu Materi & kuis. D01 berarti tahap sesi, D02 akun, D03 pemanggilan Dashboard64, D04 metadata publikasi di log eksekusi, D05 sumber yang disebutkan. Jika gagal, catat pesan dan waktu doPost tanpa token, sandi atau data pribadi. Jika berhasil lanjutkan uji peserta, kuis dan PDF. Belum ada perubahan server, GitHub atau database oleh asisten.
