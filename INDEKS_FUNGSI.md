# Indeks fungsi

Cari nama fungsi dengan Ctrl + F. Buka file di editor dan gunakan Ctrl + G untuk menuju barisnya. Nomor baris berlaku untuk salinan ini.

## [../Uji/AppsScript/Dashboard.gs](../Uji/AppsScript/Dashboard.gs)

Baris | Fungsi | Kegunaan
---:|---|---
30 | `table64_` | Mencari sheet yang digunakan oleh modul dashboard
40 | `rows64_` | Mengambil baris data yang akan diproses
46 | `pasangDashboard64_` | Memasang dashboard
74 | `folder64_` | Mengambil folder penyimpanan dashboard
85 | `fields64_` | Menentukan kolom yang tersedia pada tabel
93 | `link64_` | Memproses tautan dengan memanggil k.split()
115 | `id64_` | Menentukan id melalui norm_()
119 | `sponsor64_` | Mencari sponsor yang terkait dengan peserta
131 | `buy64_` | Menentukan tujuan pembelian berdasarkan sponsor
138 | `product64_` | Memproses product dengan memanggil id64_()
146 | `profileSave64_` | Menyimpan profil referral
189 | `rights64_` | Menentukan hak akses pengguna
195 | `userSave64_` | Menyimpan perubahan akun pengguna
231 | `config64_` | Membaca konfigurasi yang digunakan dashboard
237 | `store64_` | Memperbarui x.asset saat memproses store
288 | `participants64_` | Menyusun daftar peserta sesuai hak akses
291 | `person` | Menyiapkan identitas pengguna dari data akun
368 | `manage64_` | Memperbarui tahap saat memproses manage
384 | `can` | Memeriksa izin untuk tindakan yang diminta
386 | `allowed` | Memeriksa apakah tindakan diizinkan untuk pengguna
530 | `direct` | Menentukan direct melalui parents.has()
635 | `col` | Menentukan col melalui norm_()
683 | `amountOrder_` | Membaca nominal pesanan untuk pemeriksaan pembayaran
694 | `verifyOrder_` | Memeriksa pembayaran sebelum menghubungkan pesanan dengan akun peserta
732 | `match` | Menguji kondisi norm_(r[1]) === norm_(order)
743 | `mobile` | Menyiapkan nilai mobile dari v
748 | `same` | Menguji kondisi norm_(a) === norm_(b)
816 | `compatible` | Menentukan compatible melalui same()
953 | `createUser64_` | Membuat akun pengguna setelah memeriksa data yang diperlukan
1013 | `tambahRelasi_` | Menambahkan satu baris pada tabel relasi
1045 | `text` | Mengubah masukan menjadi teks
1093 | `check` | Memeriksa data sesuai masukan fungsi
1105 | `digits` | Menyisakan angka dari nilai masukan

## [Audit/uji.cjs](Audit/uji.cjs)

Baris | Fungsi | Kegunaan
---:|---|---
8 | `user` | Menyiapkan nilai pengguna dari id, role
33 | `sheet_` | Mengakses sheet berdasarkan nama
38 | `getLastRow` | Mengambil terakhir baris
40 | `getDataRange` | Mengambil data range
42 | `getDisplayValues` | Mengambil display values
44 | `getValues` | Meniru perilaku getValues untuk pengujian lokal
47 | `getRange` | Meniru perilaku getRange untuk pengujian lokal
48 | `getValue` | Meniru perilaku getValue untuk pengujian lokal
51 | `getDisplayValues` | Mengambil display values
53 | `isBlank` | Memeriksa kondisi blank
55 | `setNumberFormat` | Mengatur nomor format
59 | `setValue` | Meniru perilaku setValue untuk pengujian lokal
63 | `setValues` | Meniru perilaku setValues untuk pengujian lokal
78 | `norm_` | Menyeragamkan nilai sebelum dibandingkan
83 | `require_` | Menghentikan proses dengan pesan bila syarat tidak terpenuhi
88 | `flush` | Meniru perilaku flush untuk pengujian lokal
91 | `getScriptProperties` | Mengambil script properties
93 | `getProperty` | Mengambil property
95 | `deleteProperty` | Menghapus property
97 | `setProperty` | Mengatur property
100 | `getScriptLock` | Mengambil script lock
100 | `releaseLock` | Meniru perilaku releaseLock untuk pengujian lokal
100 | `waitLock` | Meniru perilaku waitLock untuk pengujian lokal
102 | `bank_` | Menyiapkan kumpulan soal kuis
107 | `getFolderById` | Mengambil folder berdasarkan id
109 | `getSharingAccess` | Mengambil sharing akses
111 | `createFile` | Membuat berkas
114 | `getId` | Mengambil id
118 | `getBlob` | Mengambil blob
118 | `getDataAsString` | Mengambil data as string
118 | `getFileById` | Mengambil berkas berdasarkan id
123 | `run` | Menentukan run melalui c.manage64_()
140 | `add` | Menambahkan data sesuai masukan fungsi
167 | `snapshot` | Menyiapkan nilai snapshot dari r
170 | `check` | Memeriksa data sesuai masukan fungsi
228 | `addEventListener` | Menambahkan event listener
230 | `scrollTo` | Meniru perilaku scrollTo untuk pengujian lokal
231 | `remove` | Menghapus data sesuai masukan fungsi
231 | `toggle` | Mengubah tampilan data sesuai masukan fungsi
233 | `close` | Menutup data sesuai masukan fungsi
235 | `showModal` | Menampilkan dialog
239 | `replaceChildren` | Meniru perilaku replaceChildren untuk pengujian lokal
241 | `setAttribute` | Mengatur attribute
243 | `querySelector` | Menyusun objek berisi innerHTML
247 | `querySelectorAll` | Meniru perilaku querySelectorAll untuk pengujian lokal
251 | `matchMedia` | Meniru perilaku matchMedia untuk pengujian lokal
255 | `getElementById` | Mengambil element berdasarkan id
269 | `setTimeout` | Mengatur timeout
272 | `send` | Mengirim data sesuai masukan fungsi
275 | `ui` | Menentukan ui melalui vm.runInContext()
290 | `preventDefault` | Meniru perilaku preventDefault untuk pengujian lokal
304 | `getBytes` | Mengambil bytes
304 | `newBlob` | Menyusun objek berisi getBytes
306 | `getUuid` | Mengambil uuid
308 | `encodeBase64` | Menyiapkan nilai encode base
308 | `hashSync` | Meniru perilaku hashSync untuk pengujian lokal
310 | `verify30_` | Menyiapkan nilai verify
336 | `flush` | Meniru perilaku flush untuk pengujian lokal
364 | `preventDefault` | Meniru perilaku preventDefault untuk pengujian lokal

## [apps-script/code-EstihTools.gs](apps-script/code-EstihTools.gs)

Baris | Fungsi | Kegunaan
---:|---|---
32 | `doGet` | Menangani permintaan HTTP GET yang masuk ke aplikasi web
119 | `buildDoGetResponse` | Menyusun do get respons
133 | `doPost` | Memproses data yang dikirim melalui HTTP POST
235 | `processKirimData` | Memproses kirim data
285 | `getDiscounts` | Mengambil discounts
299 | `getProducts` | Mengambil products
305 | `normalizeNoStok_` | Menyeragamkan no stok
324 | `getProductDetails` | Mengambil product rincian
329 | `normalizeNoStok_` | Menyeragamkan no stok
367 | `getShippingOptions` | Mengambil shipping pilihan
378 | `getVoucherByPoint` | Mengambil voucher berdasarkan point
412 | `parseIntLoose` | Menguraikan int loose
471 | `getPaketProdukByKategori` | Mengambil paket produk berdasarkan kategori
537 | `normalizeCompact_` | Menyeragamkan compact
539 | `normalizeLabel_` | Menyeragamkan label
600 | `getPrefixByKey` | Mengambil prefix berdasarkan kunci
687 | `getBankBySponsor` | Mengambil bank berdasarkan sponsor
700 | `normalizeText_` | Menyeragamkan teks
756 | `saveOrder` | Menyimpan pesanan
777 | `safeNumber_` | Mengubah masukan menjadi angka dengan nilai pengganti bila gagal
866 | `updatePesananPdfLink_` | Memperbarui pesanan pdf tautan
892 | `formatNumber` | Memformat nomor
904 | `normalizeNumber` | Menyeragamkan nomor
927 | `updateItemNumbersInSheet` | Memperbarui barang numbers in sheet
956 | `formatCurrency` | Memformat mata uang
977 | `sendEmail` | Mengirim email
1043 | `getOrCreatePdfInvoiceProduk_` | Mengambil or create pdf invoice produk
1117 | `generatePdfInvoiceProduk_` | Membuat pdf invoice produk
1125 | `kirimDataKonsumen` | Mengirim data konsumen
1154 | `kirimWA` | Mengirim WA
1228 | `handleGetTabelProduk` | Menangani get tabel produk
1237 | `jsonpResponse` | Mengemas respons untuk pemanggil JSONP
1247 | `handleAddProduk` | Menangani add produk
1287 | `handleEditProduk` | Menangani edit produk
1341 | `handleDeleteProduk` | Menangani delete produk
1371 | `handleGetDropdownKategori` | Menangani get daftar pilihan kategori
1396 | `handleImportExcelBatch` | Menangani import excel batch
1475 | `formatNoStok` | Memformat no stok
1498 | `formatSheetColumns` | Memformat sheet columns
1523 | `handleExportTabelHargaDirectXLSX` | Menangani export tabel harga direct XLSX
1574 | `createExcelFileProper` | Membuat excel berkas proper
1624 | `formatDataForXLSXExport` | Memformat data untuk xlsxexport
1657 | `formatNoStokForExport` | Memformat no stok untuk export
1682 | `formatXLSXSheet` | Memformat xlsxsheet
1728 | `handleGetTabelByKirim` | Menangani get tabel berdasarkan kirim
1740 | `handleAddByKirim` | Menangani add berdasarkan kirim
1764 | `handleEditByKirim` | Menangani edit berdasarkan kirim
1804 | `handleDeleteByKirim` | Menangani delete berdasarkan kirim
1840 | `handleGetKategori` | Menangani get kategori
1865 | `handleAddKategori` | Menangani add kategori
1914 | `handleEditKategori` | Menangani edit kategori
1977 | `handleDeleteKategori` | Menangani delete kategori
2017 | `jsonpResponse` | Mengemas respons untuk pemanggil JSONP
2028 | `getDataPesananByInvoice` | Mengambil data pesanan berdasarkan invoice
2127 | `getTukarPointStatusByUserId_` | Mengambil tukar point status berdasarkan pengguna id
2187 | `cleanPhoneNumber_` | Membersihkan format nomor telepon
2201 | `uploadBuktiTransferToDrive_` | Mengunggah bukti transfer ke drive
2233 | `updateDataPesananKolomBayar_` | Memperbarui data pesanan kolom bayar
2297 | `uploadBuktiProdukToDrive_` | Mengunggah bukti produk ke drive
2332 | `updateDataPesananKolomTerima_` | Memperbarui data pesanan kolom terima
2379 | `handleTandaTerimaProduk` | Menangani tanda terima produk
2549 | `kirimWAPesananProdukKonsumen_` | Mengirim wapesanan produk konsumen
2671 | `kirimWAPesananProdukSponsor_` | Mengirim wapesanan produk sponsor
2794 | `kirimEmailPesananProdukKonsumen_` | Mengirim email pesanan produk konsumen
2880 | `kirimEmailPesananProdukSponsor_` | Mengirim email pesanan produk sponsor
2977 | `handleKonfirmasiBayarProduk` | Menangani konfirmasi bayar produk
3004 | `safeNum` | Menyiapkan nilai safe num dari v
3066 | `_enc` | Menentukan enc melalui encodeURIComponent()

## [apps-script/code-dbDaftarBeratideal.gs](apps-script/code-dbDaftarBeratideal.gs)

Baris | Fungsi | Kegunaan
---:|---|---
19 | `doGet` | Menangani permintaan HTTP GET yang masuk ke aplikasi web
62 | `normalizeDateText_` | Menyeragamkan tanggal teks
90 | `doPost` | Memproses data yang dikirim melalui HTTP POST
307 | `kirimKonfirmasiAdmin` | Mengirim konfirmasi admin
376 | `kirimWA` | Mengirim WA
455 | `kirimEmail` | Mengirim email
511 | `getLinkFormKonfirmasiBayar` | Mengambil tautan formulir konfirmasi bayar
516 | `getLinkFormTandaTerima` | Mengambil tautan formulir tanda terima
521 | `normalizeWhatsAppNumber` | Menyeragamkan format nomor WhatsApp
539 | `uploadToDrive` | Mengunggah ke drive
549 | `kirimKonfirmasiTandaTerima` | Mengirim konfirmasi tanda terima
618 | `kirimLinkTandaTerimaKePeserta` | Mengirim tautan tanda terima ke peserta

## [apps-script/code-dbProgram.gs](apps-script/code-dbProgram.gs)

Baris | Fungsi | Kegunaan
---:|---|---
40 | `doGet` | Menangani permintaan HTTP GET yang masuk ke aplikasi web
208 | `doPost` | Memproses data yang dikirim melalui HTTP POST
239 | `checkLogin` | Memeriksa identitas pengguna yang mencoba masuk
290 | `getUserProgress` | Mengambil kemajuan belajar pengguna
328 | `getLastProgress` | Mengambil terakhir progres
402 | `updatePerkenalan` | Memperbarui perkenalan
471 | `updateMateri` | Memperbarui materi
618 | `uploadMealPlan` | Mengunggah dokumentasi makan peserta
752 | `updateMealItem` | Memperbarui makan barang
798 | `updateMealPlan` | Memperbarui catatan makan peserta
833 | `updateWorkout` | Memperbarui latihan
920 | `completeWorkout` | Menandai selesai untuk latihan
951 | `updateIstirahat` | Memperbarui istirahat
976 | `completeIstirahat` | Menandai selesai untuk istirahat
998 | `updateWater` | Memperbarui konsumsi air
1021 | `completeWater` | Menandai selesai untuk konsumsi air
1043 | `updateDataTracking` | Memperbarui data pemantauan
1079 | `completeDataTracking` | Menandai selesai untuk data pemantauan
1166 | `completeTanyaCoach` | Menandai selesai untuk tanya coach
1190 | `completeModul` | Menandai selesai untuk modul
1236 | `kirimWaCoach` | Mengirim wa coach
1291 | `getUserCompleteProgress` | Mengambil pengguna lengkap progres
1402 | `getDashboardData` | Mengambil data untuk menyusun dashboard
1633 | `BACKUP_getDashboardData` | Menentukan backup get dashboard data melalui createJSONPResponse()
1871 | `findOrCreateProgramRow` | Mencari or create program baris
1952 | `responseSuccess` | Menyusun respons saat operasi berhasil
1965 | `responseError` | Menyusun pesan untuk operasi yang gagal
1978 | `capitalizeFirst` | Mengubah huruf pertama menjadi huruf besar
1986 | `parsePostPayload_` | Menguraikan post payload
2003 | `getDataKonsumenFieldNames_` | Mengambil data konsumen field names
2034 | `normalizeDataKonsumenKeyword_` | Menyeragamkan data konsumen keyword
2039 | `normalizeWhatsAppNumber_` | Menyeragamkan format nomor WhatsApp
2047 | `formatDataKonsumenValue_` | Memformat data konsumen nilai
2055 | `buildDataKonsumenRecord_` | Menyusun data konsumen record
2072 | `getDataKonsumen` | Mengambil data konsumen
2107 | `getSingleDataKonsumen` | Mengambil single data konsumen
2130 | `getDataKonsumenByUserId` | Mengambil data konsumen berdasarkan pengguna id
2161 | `editDataKonsumen` | Mengubah data konsumen
2188 | `deleteDataKonsumen` | Menghapus data konsumen
2212 | `getAdminDashboardData` | Mengambil admin dashboard data
2507 | `createAdminParticipantFromKonsumen_` | Membuat admin peserta dari konsumen
2542 | `createAdminParticipantFromProgram_` | Membuat admin peserta dari program
2576 | `normalizeAdminUserId_` | Menyeragamkan admin pengguna id
2581 | `getAdminStringValue_` | Mengambil admin string nilai
2586 | `parseAdminNumberValue_` | Menguraikan admin nomor nilai
2605 | `parseAdminDateValue_` | Menguraikan admin tanggal nilai
2619 | `formatAdminDateValue_` | Memformat admin tanggal nilai
2629 | `isAdminParticipantActive_` | Memeriksa kondisi admin peserta aktif
2640 | `getCompletedModulesCount_` | Mengambil completed modul jumlah
2651 | `getLastCompletedModule_` | Mengambil terakhir completed modul
2662 | `calculateAdminPerformanceScore_` | Menghitung admin performance skor
2688 | `getAdminProgramDescription_` | Mengambil admin program deskripsi
2705 | `buildRecentMonthBuckets_` | Menyusun recent bulan buckets
2726 | `getAdminMonthKey_` | Mengambil admin bulan kunci
2739 | `sendFollowUpWACRM` | Mengirim pesan tindak lanjut CRM melalui WhatsApp
2781 | `createJSONPResponse` | Membuat jsonpresponse
2799 | `responseJSON` | Menentukan respons json melalui JSON.stringify()
2813 | `getNamaBulanIndo` | Mengambil nama bulan indo
2833 | `formatTanggalLahirFile` | Memformat tanggal lahir berkas
2869 | `formatNamaFileUser` | Memformat nama berkas pengguna
2883 | `findKonsumenRowByUserId` | Mencari konsumen baris berdasarkan pengguna id
2901 | `fallbackUserDataFromDb` | Menyusun objek berisi namaUser, jenisKelamin, tglLahir
2960 | `getQuizQuestions` | Mengambil kuis pertanyaan
3124 | `getUserForSertifikat` | Mengambil pengguna untuk sertifikat
3193 | `prosesDownloadSertifikat` | Memproses download sertifikat
3349 | `getHariName` | Mengambil hari nama
3366 | `hitungParameter` | Menghitung parameter
3385 | `calculateBBIdeal` | Menghitung bbideal
3397 | `calculateIMT` | Menghitung indeks massa tubuh dari berat dan tinggi badan
3406 | `calculateLemakTubuh` | Menghitung lemak tubuh
3423 | `calculateLemakPerut` | Menghitung lemak perut
3431 | `calculateMassaOtot` | Menghitung massa otot
3446 | `calculateBMR` | Menghitung BMR
3461 | `calculateKalori` | Menghitung kalori
3477 | `calculateProtein` | Menghitung protein
3493 | `calculateSkor` | Menghitung skor
3561 | `getStatusTestimoni` | Mengambil status testimoni
3600 | `simpanTestimoniFeedback` | Menyimpan testimoni feedback
3711 | `getPesananContextByUserId` | Mengambil pesanan context berdasarkan pengguna id

## [apps-script/code-dbReferral.gs](apps-script/code-dbReferral.gs)

Baris | Fungsi | Kegunaan
---:|---|---
4 | `doGet` | Menangani permintaan HTTP GET yang masuk ke aplikasi web

## [apps-script/code-dbUser.gs](apps-script/code-dbUser.gs)

Baris | Fungsi | Kegunaan
---:|---|---
32 | `doGet` | Menangani permintaan HTTP GET yang masuk ke aplikasi web
74 | `doPost` | Memproses data yang dikirim melalui HTTP POST
120 | `handleCheckLogin` | Menangani check login
246 | `handleLogoutUser` | Menangani logout pengguna
255 | `handleGetTabelUser` | Menangani get tabel pengguna
267 | `handleAddUser` | Menangani add pengguna
324 | `handleEditUser` | Menangani edit pengguna
443 | `handleDeleteUser` | Menangani delete pengguna
472 | `handleUnlockUser` | Menangani unlock pengguna
492 | `handleGetUserAccess` | Menangani get pengguna akses
543 | `buildUserAccess` | Menyusun pengguna akses
611 | `getLogNotif` | Mengambil catatan notif
619 | `deleteAllLogNotif` | Menghapus semua catatan notif
645 | `deleteLogNotifByStatus` | Menghapus catatan notif berdasarkan status
704 | `normalizeWhatsAppNumber` | Menyeragamkan format nomor WhatsApp
715 | `sendWhatsAppFonnte` | Mengirim pesan WhatsApp melalui Fonnte
786 | `buildNotifResponse` | Menyusun notif respons
821 | `appendNotifLog` | Mencatat hasil pengiriman notifikasi
849 | `handleAktifasiUser` | Menangani aktifasi pengguna
920 | `handleSendNotifUser` | Menangani send notif pengguna
988 | `kirimNotifAdminLock` | Mengirim notif admin lock
1037 | `BACKUP_jsonResponse` | Menentukan backup json respons melalui JSON.stringify()
1047 | `jsonpResponse` | Mengemas respons untuk pemanggil JSONP

## [apps-script/code-weTools.gs](apps-script/code-weTools.gs)

Baris | Fungsi | Kegunaan
---:|---|---
50 | `doGet` | Menangani permintaan HTTP GET yang masuk ke aplikasi web
62 | `doPost` | Memproses data yang dikirim melalui HTTP POST
83 | `handleLogoutUser` | Menangani logout pengguna
90 | `handleGetDataWE` | Menangani get data WE
121 | `handleGetSingleRecord` | Menangani get single record
206 | `handleSendFollowUpWA` | Menangani send follow up WA
234 | `handleEditData` | Menangani edit data
256 | `handleDeleteData` | Menangani delete data
267 | `handleSurvey` | Menangani survey
280 | `handleKirimHasilSurvey` | Menangani kirim hasil survey
314 | `isTokenValid` | Memeriksa kondisi token valid
319 | `isUserAdmin` | Memeriksa kondisi pengguna admin
327 | `jsonResponse` | Mengemas hasil menjadi respons JSON
334 | `jsonpResponse` | Mengemas respons untuk pemanggil JSONP
341 | `normalizeWhatsAppNumber` | Menyeragamkan format nomor WhatsApp
351 | `sendWhatsAppFonnte` | Mengirim pesan WhatsApp melalui Fonnte
423 | `prosesSurvey` | Memproses survey
536 | `hitungParameter` | Menghitung parameter
565 | `calculateBBIdeal` | Menghitung bbideal
575 | `calculateIMT` | Menghitung indeks massa tubuh dari berat dan tinggi badan
582 | `calculateLemakTubuh` | Menghitung lemak tubuh
598 | `calculateLemakPerut` | Menghitung lemak perut
604 | `calculateMassaOtot` | Menghitung massa otot
618 | `calculateBMR` | Menghitung BMR
631 | `calculateKalori` | Menghitung kalori
646 | `calculateProtein` | Menghitung protein
661 | `calculateSkor` | Menghitung skor
695 | `getFungsionalList` | Mengambil fungsional daftar
743 | `getEvaluasiBBIdeal` | Mengambil evaluasi bbideal
762 | `getEvaluasiIMT` | Mengambil evaluasi IMT
780 | `getEvaluasiLemakPerut` | Mengambil evaluasi lemak perut
794 | `getEvaluasiLemakTubuh` | Mengambil evaluasi lemak tubuh
832 | `getEvaluasiMassaOtot` | Mengambil evaluasi massa otot
927 | `getEvaluasiBMR` | Mengambil evaluasi BMR
947 | `getEvaluasiKalori` | Mengambil evaluasi kalori
963 | `getEvaluasiProtein` | Mengambil evaluasi protein
973 | `getEvaluasiList` | Mengambil evaluasi daftar
1067 | `getKesimpulan` | Mengambil kesimpulan
1077 | `getRekomendasi` | Mengambil rekomendasi
1216 | `buatPDF` | Membuat PDF
1268 | `kirimEmail` | Mengirim email
1314 | `kirimWA` | Mengirim WA

## [apps-script/code_FITChallange_Aktivitas.gs](apps-script/code_FITChallange_Aktivitas.gs)

Baris | Fungsi | Kegunaan
---:|---|---
18 | `applyActivity_` | Menerapkan aktivitas

## [apps-script/code_FITChallange_Authentication.gs](apps-script/code_FITChallange_Authentication.gs)

Baris | Fungsi | Kegunaan
---:|---|---
19 | `account30_` | Menentukan akun melalui sheet_()
86 | `verify30_` | Menguji kondisi saved === pass
110 | `login30_` | Memeriksa data masuk pengguna

## [apps-script/code_FITChallange_Code.gs](apps-script/code_FITChallange_Code.gs)

Baris | Fungsi | Kegunaan
---:|---|---
10 | `periksaPortal` | Memeriksa kesiapan templat portal dan dependensi sebelum penerapan
23 | `web36_` | Menangani permintaan web portal
55 | `doPost` | Memproses data yang dikirim melalui HTTP POST
97 | `doGet` | Menangani permintaan HTTP GET yang masuk ke aplikasi web
124 | `siapkan_` | Membaca dan memeriksa berkas HTML portal peserta
197 | `fitApi` | Meneruskan permintaan portal ke operasi yang sesuai

## [apps-script/code_FITChallange_Dashboard.gs](apps-script/code_FITChallange_Dashboard.gs)

Baris | Fungsi | Kegunaan
---:|---|---
29 | `table64_` | Mencari sheet yang digunakan oleh modul dashboard
39 | `rows64_` | Mengambil baris data yang akan diproses
45 | `pasangDashboard64_` | Memasang dashboard
73 | `folder64_` | Mengambil folder penyimpanan dashboard
84 | `fields64_` | Menentukan kolom yang tersedia pada tabel
92 | `link64_` | Memproses tautan dengan memanggil k.split()
114 | `id64_` | Menentukan id melalui norm_()
118 | `sponsor64_` | Mencari sponsor yang terkait dengan peserta
130 | `buy64_` | Menentukan tujuan pembelian berdasarkan sponsor
137 | `product64_` | Memproses product dengan memanggil id64_()
145 | `profileSave64_` | Menyimpan profil referral
188 | `rights64_` | Menentukan hak akses pengguna
194 | `userSave64_` | Menyimpan perubahan akun pengguna
230 | `config64_` | Membaca konfigurasi yang digunakan dashboard
236 | `store64_` | Memperbarui x.asset saat memproses store
287 | `participants64_` | Menyusun daftar peserta sesuai hak akses
290 | `person` | Menyiapkan identitas pengguna dari data akun
367 | `manage64_` | Memperbarui tahap saat memproses manage
383 | `can` | Memeriksa izin untuk tindakan yang diminta
385 | `allowed` | Memeriksa apakah tindakan diizinkan untuk pengguna
529 | `direct` | Menentukan direct melalui parents.has()
626 | `col` | Menentukan col melalui norm_()
671 | `bind64_` | Menautkan akun dengan data peserta
726 | `createUser64_` | Membuat akun pengguna setelah memeriksa data yang diperlukan
784 | `tambahRelasi_` | Menambahkan satu baris pada tabel relasi
816 | `text` | Mengubah masukan menjadi teks
867 | `check` | Memeriksa data sesuai masukan fungsi
879 | `digits` | Menyisakan angka dari nilai masukan

## [apps-script/code_FITChallange_Database.gs](apps-script/code_FITChallange_Database.gs)

Baris | Fungsi | Kegunaan
---:|---|---
19 | `sheet_` | Mengakses sheet berdasarkan nama
29 | `read27_` | Membaca nilai yang dibutuhkan proses
59 | `saveProgramRow_` | Menyimpan data pada baris program peserta

## [apps-script/code_FITChallange_Feedback.gs](apps-script/code_FITChallange_Feedback.gs)

Baris | Fungsi | Kegunaan
---:|---|---
18 | `saveFeedback_` | Menyimpan feedback

## [apps-script/code_FITChallange_Kebugaran.gs](apps-script/code_FITChallange_Kebugaran.gs)

Baris | Fungsi | Kegunaan
---:|---|---
27 | `hitungParameter` | Menghitung parameter
60 | `calculateBBIdeal` | Menghitung bbideal
74 | `calculateIMT` | Menghitung indeks massa tubuh dari berat dan tinggi badan
85 | `calculateLemakTubuh` | Menghitung lemak tubuh
105 | `calculateLemakPerut` | Menghitung lemak perut
115 | `calculateMassaOtot` | Menghitung massa otot
133 | `calculateBMR` | Menghitung BMR
150 | `calculateKalori` | Menghitung kalori
168 | `calculateProtein` | Menghitung protein
186 | `calculateSkor` | Menghitung skor

## [apps-script/code_FITChallange_Legacy.gs](apps-script/code_FITChallange_Legacy.gs)

Baris | Fungsi | Kegunaan
---:|---|---
18 | `legacyProfile27_` | Menyusun objek berisi used, cert
37 | `image27_` | Memperbarui folder saat memproses gambar

## [apps-script/code_FITChallange_Penyimpanan.gs](apps-script/code_FITChallange_Penyimpanan.gs)

Baris | Fungsi | Kegunaan
---:|---|---
10 | `periksaPenyimpanan` | Memeriksa lokasi folder proyek dan konfigurasi arsip
17 | `periksaPenyimpanan6725_` | Memeriksa lokasi folder proyek dan konfigurasi arsip

## [apps-script/code_FITChallange_Program.gs](apps-script/code_FITChallange_Program.gs)

Baris | Fungsi | Kegunaan
---:|---|---
17 | `execute_` | Menjalankan operasi sesuai jenis permintaan
22 | `rows` | Mengambil baris data yang akan diproses
47 | `own` | Menentukan own melalui rows()
79 | `points` | Menghitung poin aktivitas peserta
83 | `safe` | Menyiapkan nilai safe dari t

## [apps-script/code_FITChallange_Publikasi.gs](apps-script/code_FITChallange_Publikasi.gs)

Baris | Fungsi | Kegunaan
---:|---|---
5 | `state6716_` | Menyiapkan status publikasi
11 | `summary6716_` | Menyusun ringkasan data
21 | `selected6716_` | Menentukan terpilih melalui Array.isArray()
32 | `questions6716_` | Menyiapkan daftar pertanyaan kuis
53 | `asset6716_` | Mengambil sumber berkas yang dibutuhkan
76 | `publish6716_` | Memperbarui state.version saat memproses publish
126 | `execute6716_` | Menjalankan operasi sesuai jenis permintaan

## [apps-script/code_FITChallange_Quiz.gs](apps-script/code_FITChallange_Quiz.gs)

Baris | Fungsi | Kegunaan
---:|---|---
10 | `bank_` | Menyiapkan kumpulan soal kuis
35 | `gradeQuiz_` | Mencocokkan jawaban peserta dengan kunci kuis
60 | `getCertificate_` | Mengambil sertifikat setelah memeriksa hasil kuis
66 | `bacaArsipKuis_` | Membaca arsip kuis

## [apps-script/code_FITChallange_Sertifikat.gs](apps-script/code_FITChallange_Sertifikat.gs)

Baris | Fungsi | Kegunaan
---:|---|---
15 | `folderSertifikatProyek_` | Menentukan folder arsip sertifikat proyek
32 | `pindahkanSertifikatUji` | Memindahkan sertifikat uji
76 | `terbitkanSertifikatPeserta_` | Menyiapkan PDF dan mencatat identitas arsip sertifikat peserta
99 | `clean17_` | Menyiapkan nilai clean dari v
112 | `slug17_` | Menyiapkan nama peserta untuk nama berkas sertifikat
127 | `number17_` | Menyusun nomor sertifikat dan memeriksa keunikannya
139 | `facts17_` | Mengumpulkan nama peserta, tanggal selesai dan coach untuk dicetak
154 | `usable` | Menentukan usable melalui clean17_()
179 | `text17_` | Mengubah masukan menjadi teks
213 | `namaCetak_` | Menyesuaikan kapitalisasi nama pada sertifikat
223 | `build17_` | Menyusun isi PDF sertifikat dari templat dan data peserta
227 | `area` | Menyiapkan nilai area dari box, dx, dy
259 | `object` | Memperbarui tail saat memproses object
277 | `ref` | Menyiapkan nilai ref dari id
302 | `tujuan_` | Menentukan folder penyimpanan sertifikat
306 | `arsipValid_` | Memeriksa kesesuaian berkas dengan data arsip
345 | `response` | Menyusun respons untuk pemanggil
386 | `safe` | Menyiapkan nilai safe dari v
407 | `periksaArsipSertifikat` | Memeriksa nomor dan lokasi sertifikat uji tanpa mengubah data

## [apps-script/code_FITChallange_Session.gs](apps-script/code_FITChallange_Session.gs)

Baris | Fungsi | Kegunaan
---:|---|---
18 | `readSession_` | Membaca sesi untuk mengenali pengguna aktif

## [apps-script/code_FITChallange_Setup.gs](apps-script/code_FITChallange_Setup.gs)

Baris | Fungsi | Kegunaan
---:|---|---
19 | `aktifkanProduksi_` | Memperbarui rejected saat memproses aktifkan produksi
61 | `periksaMigrasiR48_` | Memeriksa migrasi R

## [apps-script/code_FITChallange_Tracking.gs](apps-script/code_FITChallange_Tracking.gs)

Baris | Fungsi | Kegunaan
---:|---|---
18 | `evaluateTracking_` | Mengolah hasil pemantauan peserta

## [apps-script/code_FITChallange_Utilities.gs](apps-script/code_FITChallange_Utilities.gs)

Baris | Fungsi | Kegunaan
---:|---|---
14 | `norm_` | Menyeragamkan nilai sebelum dibandingkan
25 | `require_` | Menghentikan proses dengan pesan bila syarat tidak terpenuhi

## [formDaftar.html](formDaftar.html)

Baris | Fungsi | Kegunaan
---:|---|---
922 | `el` | Mencari elemen pada halaman
925 | `tulis` | Menyiapkan nilai tulis dari id, teks
929 | `ringkasan` | Memperbarui nomor.textContent saat memproses ringkasan
950 | `pilih` | Memilih data sesuai masukan fungsi
965 | `tahap` | Memperbarui item.firstChild.textContent saat memproses tahap

## [formDaftar1.html](formDaftar1.html)

Baris | Fungsi | Kegunaan
---:|---|---
224 | `nextStep` | Melanjutkan formulir ke langkah berikutnya
241 | `prevStep` | Kembali ke langkah sebelumnya
252 | `updateProgressBar` | Menyesuaikan indikator kemajuan dengan langkah formulir saat ini
263 | `validateStep` | Memeriksa kelengkapan langkah
324 | `updatePembayaran` | Memperbarui pembayaran
408 | `downloadQRIS` | Mengunduh QRIS
444 | `getHargaProgram` | Mengambil harga program
457 | `submitForm` | Mengirim isian formulir untuk diproses
520 | `generateNoPesanan` | Menyusun nomor pesanan baru

## [formDaftar2.html](formDaftar2.html)

Baris | Fungsi | Kegunaan
---:|---|---
225 | `nextStep` | Melanjutkan formulir ke langkah berikutnya
242 | `prevStep` | Kembali ke langkah sebelumnya
253 | `updateProgressBar` | Menyesuaikan indikator kemajuan dengan langkah formulir saat ini
264 | `validateStep` | Memeriksa kelengkapan langkah
325 | `updatePembayaran` | Memperbarui pembayaran
409 | `downloadQRIS` | Mengunduh QRIS
445 | `getHargaProgram` | Mengambil harga program
458 | `submitForm` | Mengirim isian formulir untuk diproses
518 | `generateNoPesanan` | Menyusun nomor pesanan baru

## [frmProduk.html](frmProduk.html)

Baris | Fungsi | Kegunaan
---:|---|---
838 | `pesanProduk` | Memperbarui window.location.href saat memproses pesan produk
854 | `tampilkanPdfProduk` | Menampilkan pdf produk
870 | `tutupPdfProduk` | Menutup pdf produk
894 | `renderPdfProduk` | Menampilkan pdf produk
1068 | `renderPage` | Menampilkan halaman PDF yang dipilih
1102 | `queueRenderPage` | Memperbarui pageNumPending saat memproses queue render halaman

## [frmTukarPoint.html](frmTukarPoint.html)

Baris | Fungsi | Kegunaan
---:|---|---
887 | `pesanProduk` | Memperbarui window.location.href saat memproses pesan produk
908 | `tampilkanPdfProduk` | Menampilkan pdf produk
924 | `tutupPdfProduk` | Menutup pdf produk
948 | `renderPdfProduk` | Menampilkan pdf produk
1122 | `renderPage` | Menampilkan halaman PDF yang dipilih
1156 | `queueRenderPage` | Memperbarui pageNumPending saat memproses queue render halaman

## [index.html](index.html)

Baris | Fungsi | Kegunaan
---:|---|---
2510 | `tambahParamReferral` | Menambahkan kode referral pada URL tujuan
2527 | `tampilkanKonfirmasi` | Menampilkan konfirmasi
2541 | `jawabanKonfirmasi` | Memperbarui pesan.style.display saat memproses jawaban konfirmasi
2563 | `tutupModal` | Menutup dialog
2579 | `posisiTombol` | Memproses posisi tombol dengan memanggil document.getElementById()
2590 | `tandaiBagian` | Memperbarui aktif saat memproses tandai bagian

## [js/jsDashboard.js](js/jsDashboard.js)

Baris | Fungsi | Kegunaan
---:|---|---
157 | `$` | Mencari elemen pada halaman
159 | `esc` | Mengamankan teks untuk disisipkan ke HTML
183 | `icon` | Menyiapkan ikon yang diminta
185 | `btn` | Membentuk tombol untuk tindakan pengguna
202 | `pill` | Membentuk label status ringkas
204 | `track` | Menyiapkan nilai track dari n
262 | `activity` | Menyaring aktivitas peserta dari daftar tugas
273 | `me` | Mencari profil akun yang sedang masuk
275 | `admin` | Menguji kondisi me()?.role === 'Admin'
277 | `can` | Memeriksa izin untuk tindakan yang diminta
284 | `visible` | Menentukan apakah data boleh ditampilkan untuk akun aktif
286 | `owner` | Mencari pengguna pemilik data
288 | `count` | Menghitung aktivitas yang sesuai
291 | `fmt` | Menyesuaikan format nilai untuk ditampilkan
296 | `toast` | Menampilkan pesan singkat pada layar
302 | `drawer` | Mengatur panel navigasi samping
306 | `closeBox` | Menutup dialog yang sedang terbuka
315 | `box` | Menampilkan dialog beserta isinya
322 | `options` | Menyusun pilihan untuk kolom daftar
340 | `go` | Berpindah ke menu yang dipilih
373 | `navigation62` | Mengatur menu dan navigasi sesuai ukuran layar
397 | `inMenu` | Memeriksa ketersediaan menu bagi pengguna
430 | `resize62` | Menyesuaikan tata letak dengan ukuran layar
441 | `controls6716` | Menyiapkan kontrol untuk mengelola publikasi
470 | `ask6716` | Meminta konfirmasi sebelum melanjutkan tindakan
525 | `sync` | Menyelaraskan data dengan kondisi terbaru
535 | `commit6716` | Menyimpan perubahan publikasi setelah konfirmasi
566 | `draw` | Menyusun ulang tampilan sesuai kondisi saat ini
606 | `overview` | Menampilkan ringkasan dashboard
689 | `call` | Menentukan call melalui JSON.stringify()
692 | `donut` | Menggambar grafik donat
720 | `detail` | Menampilkan rincian data dari baris terpilih
741 | `table` | Membentuk tabel dari kolom dan baris yang diberikan
856 | `choices` | Menyusun opsi bahan makanan untuk dipilih
914 | `list` | Menampilkan daftar data dan kontrol tabel
969 | `nutrition` | Menampilkan bagian nutrisi dan rencana makan
971 | `foodBy` | Mencari bahan makanan berdasarkan identitasnya
976 | `describe` | Merangkum informasi gizi dalam bentuk teks
983 | `sum` | Menjumlahkan nilai yang diberikan
993 | `participantMeals` | Menampilkan catatan makan peserta
1020 | `rows60` | Mengambil baris data yang akan diproses
1033 | `cell` | Menentukan isi sel tabel
1088 | `followWE` | Menyusun tampilan tindak lanjut WE
1108 | `readRow` | Membaca nilai dari baris terpilih
1133 | `edit` | Membuka data terpilih untuk diubah
1263 | `change` | Menangani perubahan masukan
1276 | `onchange` | Memproses perubahan pilihan atau nilai
1283 | `onchange` | Memproses perubahan pilihan atau nilai
1285 | `onchange` | Memproses perubahan pilihan atau nilai
1287 | `change` | Menangani perubahan masukan
1292 | `onsubmit` | Menangani pengiriman formulir
1331 | `onload` | Menangani selesainya pemuatan
1333 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1355 | `removeRow` | Memproses penghapusan baris terpilih
1375 | `onclick` | Menangani klik pada elemen ini
1381 | `monitor` | Menampilkan pemantauan aktivitas peserta
1443 | `daily` | Menyajikan aktivitas untuk hari yang dipilih
1465 | `downloadQuizTemplate` | Mengunduh kuis template
1474 | `download` | Mengunduh berkas yang dipilih
1486 | `insights62` | Menyusun ringkasan hasil pemantauan
1489 | `active` | Menyiapkan nilai aktif dari p
1512 | `card` | Menyusun kartu ringkasan berisi judul, nilai dan keterangan
1526 | `moduleCard` | Membentuk kartu ringkasan modul
1581 | `followList62` | Menampilkan daftar tindak lanjut
1599 | `zip62` | Mengemas berkas menjadi arsip ZIP untuk ekspor
1604 | `pack` | Menentukan pack melalui Array.from()
1655 | `export62` | Mengekspor data sesuai masukan fungsi
1726 | `excel` | Membaca struktur berkas Excel untuk memuat soal kuis
1731 | `u` | Membaca bilangan 16 bit dari data ZIP
1733 | `n` | Membaca bilangan 32 bit dari data ZIP
1735 | `decode` | Menyiapkan nilai decode dari b
1776 | `parseQuiz` | Membaca soal dan pilihan jawaban dari data impor
1778 | `xml` | Menyiapkan nilai xml dari k
1781 | `get` | Mengambil data sesuai masukan fungsi
1783 | `txt` | Menentukan txt melalui get()
1833 | `pickExcel` | Memilih berkas Excel untuk diimpor
1839 | `onchange` | Memproses perubahan pilihan atau nilai
1854 | `onclick` | Menangani klik pada elemen ini
1864 | `playQuiz` | Membuka simulasi kuis
1896 | `onsubmit` | Menangani pengiriman formulir
1926 | `actionify` | Menyiapkan kontrol tindakan pada tabel
1948 | `tip` | Mengatur visibilitas petunjuk pada layar
1979 | `score61` | Menghitung skor berdasarkan data masukan
1992 | `pct` | Memformat nilai sebagai persentase
1995 | `programs61` | Menampilkan ringkasan program
2048 | `analytics61` | Menampilkan hasil analisis peserta
2231 | `directory61` | Menampilkan daftar data sesuai menu relasi
2272 | `directoryRows` | Mengisi tabel relasi dengan baris yang sudah dipilih
2313 | `select61` | Memilih data sesuai masukan fungsi
2320 | `chosen61` | Mengambil baris yang dipilih pada tabel
2322 | `export61` | Mengekspor data sesuai masukan fungsi
2347 | `normalizePesertaWhatsAppNumber` | Menyeragamkan peserta whats app nomor
2358 | `compose61` | Memproses compose dengan memanggil chosen61()
2374 | `preview` | Menampilkan pratinjau sebelum melanjutkan
2393 | `onclick` | Menangani klik pada elemen ini
2439 | `referral61` | Menampilkan daftar referral sesuai hak akses pengguna
2468 | `oninput` | Merespons perubahan isi kolom
2575 | `oninput` | Merespons perubahan isi kolom
2578 | `oninput` | Merespons perubahan isi kolom
2580 | `onsubmit` | Menangani pengiriman formulir
2593 | `refDetail` | Menampilkan rincian referral yang dipilih
2622 | `make61` | Menyusun tautan referral dari kode pengguna
2641 | `copy61` | Menyalin teks untuk digunakan kembali
2656 | `valid63` | Memeriksa apakah masukan memenuhi syarat
2675 | `linkStatus` | Menentukan status format tautan Herbalife
2680 | `sponsorInfo` | Menyiapkan informasi sponsor peserta
2696 | `discount63` | Menampilkan tautan Herbalife sponsor untuk diperiksa
2729 | `api64` | Mengirim permintaan ke layanan aplikasi
2763 | `logout` | Mengakhiri sesi pengguna
2772 | `load64` | Memuat data yang dibutuhkan tampilan
2814 | `reload64` | Memuat ulang data yang sedang ditampilkan
2833 | `save` | Menyimpan perubahan data
2884 | `preview` | Menampilkan pratinjau sebelum melanjutkan
2905 | `backup` | Menyiapkan cadangan data
2911 | `onchange` | Memproses perubahan pilihan atau nilai
2923 | `onclick` | Menangani klik pada elemen ini
2930 | `download64` | Mengunduh berkas yang dipilih
2942 | `tests` | Menampilkan pemeriksaan integrasi
2968 | `bindAccount64` | Menghubungkan data peserta ke akun yang dipilih
2975 | `paymentForm` | Membuka formulir verifikasi pembayaran
3039 | `onchange` | Memproses perubahan pilihan atau nilai
3046 | `onsubmit` | Menangani pengiriman formulir
3077 | `newAccount64` | Menyiapkan pembuatan akun peserta
3093 | `onsubmit` | Menangani pengiriman formulir

## [js/jsEmojiPicker.js](js/jsEmojiPicker.js)

Baris | Fungsi | Kegunaan
---:|---|---
38 | `escapeHtml` | Mengubah karakter khusus agar teks aman ditampilkan dalam HTML
48 | `renderEmojiGroups` | Menampilkan emoji groups
68 | `insertEmojiAtCursor` | Menyisipkan emoji pada posisi kursor
78 | `openEmojiPickerForTextarea` | Membuka emoji picker untuk textarea
115 | `closeEmojiPicker` | Menutup emoji picker
127 | `handleTriggerClick` | Menangani trigger klik
176 | `openEmojiPickerForTextarea` | Membuka emoji picker untuk textarea

## [js/jsEstihTools.js](js/jsEstihTools.js)

Baris | Fungsi | Kegunaan
---:|---|---
22 | `_initBeliProdukFlag` | Menyiapkan beli produk flag
116 | `refreshPaketByKategoriFromSheet_` | Menyegarkan paket berdasarkan kategori dari sheet
229 | `fetchJsonpEstihtools` | Meminta jsonp estihtools
235 | `onerror` | Menangani kegagalan pemuatan atau permintaan
240 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
253 | `callAPI` | Mengirim permintaan ke layanan aplikasi
277 | `cleanupJsonp` | Membersihkan callback dan elemen skrip JSONP setelah permintaan
285 | `fetchJsonpProgram` | Meminta jsonp program
292 | `onerror` | Menangani kegagalan pemuatan atau permintaan
298 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
309 | `normalizePhoneForInput` | Menyeragamkan telepon untuk masukan
318 | `prefillDataKonsumen` | Memperbarui namaKonsumenEl.value saat memproses prefill data konsumen
532 | `addItem` | Menambahkan barang
641 | `deleteItem` | Menghapus barang
667 | `showSpinner` | Menampilkan indikator pemuatan
679 | `hideSpinner` | Menyembunyikan indikator pemuatan
693 | `updateTotals` | Memperbarui totals
777 | `validateForm` | Memeriksa kelengkapan formulir
868 | `resetForm` | Mengatur ulang formulir
928 | `disableFields` | Menonaktifkan kolom
940 | `enableFields` | Mengaktifkan kolom
956 | `loadOptions` | Memuat pilihan
967 | `doneOne` | Memproses done one dengan memanggil resolve()
1157 | `autoFillProdukByKategori` | Memperbarui kategoriTarget saat memproses auto fill produk berdasarkan kategori
1164 | `normalizeKategori_` | Menyeragamkan kategori
1172 | `normalizeKategoriCompact_` | Menyeragamkan kategori compact
1177 | `getPaketLengkapByKey_` | Mengambil paket lengkap berdasarkan kunci
1211 | `normalizeText_` | Menyeragamkan teks
1309 | `voucherUsedKey_` | Menyiapkan nilai voucher used kunci
1314 | `isVoucherUsedLocked_` | Memeriksa kondisi voucher used locked
1322 | `lockVoucherUsed_` | Mengunci voucher used
1329 | `applyVoucherBasedOnLevel` | Menerapkan voucher based saat level
1464 | `initPesananContext` | Menyiapkan pesanan context
1537 | `updateItemNumbers` | Memperbarui barang numbers
1559 | `collectOrderData` | Menyusun objek berisi mDate, mInvoice, mDistributorName, mDistributorPhone
1702 | `parseCurrency` | Menguraikan mata uang
1711 | `saveOrderToSheet` | Menyimpan pesanan ke sheet
1734 | `submitForm` | Mengirim isian formulir untuk diproses
1768 | `simpanData` | Menyimpan data
1853 | `formatCurrency` | Memformat mata uang
1877 | `formatDate` | Memformat tanggal
1889 | `showNotification` | Menampilkan pemberitahuan
1920 | `showNotifValidasi` | Menampilkan notif validasi
1951 | `showKetentuanModal` | Menampilkan ketentuan dialog
1987 | `hideKetentuanModal` | Menyembunyikan ketentuan dialog
1996 | `showAbout` | Menampilkan about
2004 | `hideAbout` | Menyembunyikan about

## [js/jsFitTracker.js](js/jsFitTracker.js)

Baris | Fungsi | Kegunaan
---:|---|---
22 | `loadPesertaFromSheets` | Memuat peserta dari sheets
48 | `loadProgramsFromSheets` | Memuat program dari sheets
73 | `loadAnalyticsFromSheets` | Memuat analytics dari sheets
98 | `addPesertaToSheets` | Menambahkan peserta ke sheets
132 | `updatePesertaInSheets` | Memperbarui peserta in sheets
167 | `addProgressEntry` | Menambahkan progres entry
202 | `getPesertaProgress` | Mengambil peserta progres
229 | `deletePesertaFromSheets` | Menghapus peserta dari sheets
263 | `batchUpdatePeserta` | Memproses batch update peserta dengan memanggil JSON.stringify()
297 | `exportDataFromSheets` | Mengekspor data dari sheets
322 | `testGoogleSheetsConnection` | Menguji google sheets connection
349 | `validateGoogleSheetsUrl` | Memeriksa kelengkapan google sheets url

## [js/jsFollowCrm.js](js/jsFollowCrm.js)

Baris | Fungsi | Kegunaan
---:|---|---
110 | `normalizeKeyword` | Menyeragamkan keyword
118 | `escapeHtml` | Mengubah karakter khusus agar teks aman ditampilkan dalam HTML
128 | `escapeAttr` | Mengamankan teks untuk nilai atribut HTML
133 | `formatTanggal` | Memformat tanggal
145 | `cleanupJsonp` | Membersihkan callback dan elemen skrip JSONP setelah permintaan
153 | `fetchJsonp` | Meminta jsonp
160 | `onerror` | Menangani kegagalan pemuatan atau permintaan
166 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
177 | `showLoading` | Menampilkan loading
183 | `showPesan` | Menampilkan pesan
208 | `showPesanEdit` | Menampilkan pesan edit
234 | `resetWaProgress` | Mengatur ulang wa progres
243 | `setFollowUpMode` | Mengatur follow up mode
277 | `renderCrmTableRows` | Menampilkan crm tabel baris
340 | `loadCrmTableData` | Memuat crm tabel data
382 | `buildViewTableRow` | Menyusun view tabel baris
387 | `renderLinkIfUrl` | Menampilkan tautan if url
397 | `openViewModal` | Membuka view dialog
463 | `openEditModal` | Membuka edit dialog
482 | `saveChanges` | Menyimpan perubahan
516 | `deleteRow` | Menghapus baris
546 | `sendWaMassal` | Mengirim wa massal
640 | `exportToCsv` | Mengekspor ke csv
670 | `handleTableAction` | Menangani tabel action
690 | `initFollowCrmUI` | Menyiapkan follow crm UI
773 | `loadCrmTableData` | Memuat crm tabel data

## [js/jsFollowWe.js](js/jsFollowWe.js)

Baris | Fungsi | Kegunaan
---:|---|---
96 | `resetWaProgress` | Mengatur ulang wa progres
105 | `setFollowUpMode` | Mengatur follow up mode
168 | `showLoading` | Menampilkan loading
175 | `normalizeFollowUpWEKeyword` | Menyeragamkan follow up wekeyword
183 | `filterFollowUpWERecordsByName` | Menyaring follow up werecords berdasarkan nama
195 | `renderFollowUpWETableRows` | Menampilkan follow up wetable baris
250 | `cleanupFollowUpWEJsonp` | Memproses cleanup follow up wejsonp dengan memanggil document.body.contains()
258 | `sendFollowUpWARequest` | Mengirim follow up warequest
265 | `onerror` | Menangani kegagalan pemuatan atau permintaan
271 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
287 | `loadWeTableData` | Memuat we tabel data
299 | `onerror` | Menangani kegagalan pemuatan atau permintaan
306 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
428 | `openEditModal` | Membuka edit dialog
442 | `saveChanges` | Menyimpan perubahan
472 | `deleteRow` | Menghapus baris
499 | `setupViewModalHorizontalScrollHelper` | Memperbarui helper.style.display saat memproses setup view dialog horizontal scroll helper
548 | `viewRecord` | Memperbarui script.src saat memproses view record
555 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
661 | `exportToExcel` | Mengekspor ke excel
690 | `formatTanggal` | Memformat tanggal
708 | `initFollowWeUI` | Menyiapkan follow we UI
762 | `showPesan` | Menampilkan pesan
797 | `showPesanEdit` | Menampilkan pesan edit

## [js/jsFrmBayar.js](js/jsFrmBayar.js)

Baris | Fungsi | Kegunaan
---:|---|---
75 | `onload` | Menangani selesainya pemuatan
94 | `onload` | Menangani selesainya pemuatan
148 | `tampilPesan` | Memperbarui msg.innerHTML saat memproses tampil pesan

## [js/jsFrmDaftar.js](js/jsFrmDaftar.js)

Baris | Fungsi | Kegunaan
---:|---|---
7 | `normalizeReferralSlug` | Menyeragamkan referral slug
17 | `extractSlugFromReferralValue` | Mengambil kode referral dari nilai atau tautan masukan
29 | `getReferralSlugFromLocation` | Mengambil referral slug dari location
39 | `fetchReferralBySlug` | Meminta referral berdasarkan slug
52 | `cleanup` | Membersihkan sumber daya setelah proses selesai
59 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
69 | `onerror` | Menangani kegagalan pemuatan atau permintaan
81 | `applySponsorToForm` | Menerapkan sponsor ke formulir
166 | `nextStep` | Melanjutkan formulir ke langkah berikutnya
182 | `prevStep` | Kembali ke langkah sebelumnya
193 | `updateProgressBar` | Menyesuaikan indikator kemajuan dengan langkah formulir saat ini
204 | `validateStep` | Memeriksa kelengkapan langkah
263 | `updatePembayaran` | Memperbarui pembayaran
347 | `downloadQRIS` | Mengunduh QRIS
383 | `getHargaProgram` | Mengambil harga program
396 | `submitForm` | Mengirim isian formulir untuk diproses
464 | `generateNoPesanan` | Menyusun nomor pesanan baru

## [js/jsFrmKonfirmasi.js](js/jsFrmKonfirmasi.js)

Baris | Fungsi | Kegunaan
---:|---|---
73 | `onload` | Menangani selesainya pemuatan
116 | `onload` | Menangani selesainya pemuatan
243 | `prefillFromBackupOrBackend` | Menentukan prefill dari backup or backend melalui localStorage.getItem()
285 | `cbName` | Menangani respons JSONP dari layanan yang dipanggil
318 | `onerror` | Menangani kegagalan pemuatan atau permintaan
337 | `applyOrderDataToForm` | Menerapkan pesanan data ke formulir
373 | `loadBankData` | Memuat bank data
397 | `cbName` | Menangani respons JSONP dari layanan yang dipanggil
418 | `onerror` | Menangani kegagalan pemuatan atau permintaan
434 | `defaultBankAdmin` | Menyusun objek berisi banks, namaBank, namaPenerima, acPenerima
448 | `applyBankInfo` | Menerapkan bank info
481 | `applySelectedBank` | Menerapkan terpilih bank
528 | `bindSystemBayarToggle` | Menghubungkan system bayar toggle
534 | `apply` | Menerapkan data sesuai masukan fungsi
561 | `safeSetText` | Memperbarui el.textContent saat memproses safe set teks
567 | `formatRupiah` | Menampilkan angka dalam format rupiah
573 | `tampilPesan` | Memperbarui msg.innerHTML saat memproses tampil pesan

## [js/jsFrmTT.js](js/jsFrmTT.js)

Baris | Fungsi | Kegunaan
---:|---|---
89 | `onload` | Menangani selesainya pemuatan
118 | `onload` | Menangani selesainya pemuatan
179 | `prefillFromQueryParams` | Menentukan prefill dari query params melalui params.get()
256 | `loadPaketMapFromTabelHarga_` | Memuat paket map dari tabel harga
275 | `cbName` | Menangani respons JSONP dari layanan yang dipanggil
294 | `onerror` | Menangani kegagalan pemuatan atau permintaan
316 | `prefillOrderData` | Menentukan prefill pesanan data melalui localStorage.getItem()
349 | `cbName` | Menangani respons JSONP dari layanan yang dipanggil
381 | `onerror` | Menangani kegagalan pemuatan atau permintaan
401 | `applyOrderData` | Menerapkan pesanan data
418 | `getItemName` | Mengambil barang nama
437 | `getItemKategori` | Mengambil barang kategori
450 | `getItemQty` | Mengambil barang qty
529 | `normalizeKat_` | Menyeragamkan kat
650 | `tampilPesan` | Memperbarui msg.innerHTML saat memproses tampil pesan

## [js/jsFrmTandaTerima.js](js/jsFrmTandaTerima.js)

Baris | Fungsi | Kegunaan
---:|---|---
52 | `onload` | Menangani selesainya pemuatan
82 | `onload` | Menangani selesainya pemuatan
136 | `tampilPesan` | Memperbarui msg.innerHTML saat memproses tampil pesan

## [js/jsLoadUrlPublic.js](js/jsLoadUrlPublic.js)

Baris | Fungsi | Kegunaan
---:|---|---
58 | `initModalTooltips` | Menyiapkan dialog tooltips
85 | `applyManagedModalFieldTooltips` | Menerapkan managed dialog field tooltips
119 | `prepareManagedModalFieldTooltips` | Menyiapkan managed dialog field tooltips
125 | `destroyModalTooltips` | Memproses destroy dialog tooltips dengan memanggil modalElement.querySelectorAll()
167 | `isBeratidealkuScriptUrl` | Memeriksa kondisi beratidealku script url

## [js/jsPendaftaran.js](js/jsPendaftaran.js)

Baris | Fungsi | Kegunaan
---:|---|---
125 | `normalizeKeyword` | Menyeragamkan keyword
133 | `escapeHtml` | Mengubah karakter khusus agar teks aman ditampilkan dalam HTML
143 | `escapeAttr` | Mengamankan teks untuk nilai atribut HTML
148 | `formatTanggal` | Memformat tanggal
160 | `cleanupJsonp` | Membersihkan callback dan elemen skrip JSONP setelah permintaan
168 | `fetchJsonp` | Meminta jsonp
175 | `onerror` | Menangani kegagalan pemuatan atau permintaan
181 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
194 | `showLoading` | Menampilkan loading
200 | `showPesan` | Menampilkan pesan
225 | `showPesanEdit` | Menampilkan pesan edit
251 | `resetWaProgress` | Mengatur ulang wa progres
260 | `disposeEditTooltips` | Memperbarui editModalTooltipInstances saat memproses dispose edit tooltips
266 | `applyEditFieldTooltips` | Menerapkan edit field tooltips
306 | `applyLockedEditFields` | Menerapkan locked edit kolom
321 | `initEditTooltips` | Menyiapkan edit tooltips
340 | `setFollowUpMode` | Mengatur follow up mode
376 | `renderTableRows` | Menampilkan tabel baris
438 | `loadPendaftaranTableData` | Memuat pendaftaran tabel data
480 | `buildViewTableRow` | Menyusun view tabel baris
485 | `buildViewDetailItem` | Menyusun view rincian barang
495 | `renderLinkIfUrl` | Menampilkan tautan if url
505 | `normalizeImageUrl` | Menyeragamkan gambar url
523 | `getImagePreviewSources` | Mengambil gambar pratinjau sources
539 | `openImageZoomModal` | Membuka gambar zoom dialog
550 | `bindProofPreviewInteractions` | Menghubungkan proof pratinjau interactions
554 | `handleImageError` | Menangani gambar kesalahan
591 | `renderImagePreview` | Menampilkan gambar pratinjau
619 | `openViewModal` | Membuka view dialog
695 | `openEditModal` | Membuka edit dialog
715 | `saveChanges` | Menyimpan perubahan
749 | `deleteRow` | Menghapus baris
779 | `sendWaMassal` | Mengirim wa massal
876 | `exportToCsv` | Mengekspor ke csv
906 | `handleTableAction` | Menangani tabel action
926 | `initPendaftaranUI` | Menyiapkan pendaftaran UI

## [js/jsPesanProduk.js](js/jsPesanProduk.js)

Baris | Fungsi | Kegunaan
---:|---|---
22 | `_initBeliProdukFlag` | Menyiapkan beli produk flag
116 | `refreshPaketByKategoriFromSheet_` | Menyegarkan paket berdasarkan kategori dari sheet
229 | `fetchJsonpEstihtools` | Meminta jsonp estihtools
235 | `onerror` | Menangani kegagalan pemuatan atau permintaan
240 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
253 | `callAPI` | Mengirim permintaan ke layanan aplikasi
277 | `cleanupJsonp` | Membersihkan callback dan elemen skrip JSONP setelah permintaan
285 | `fetchJsonpProgram` | Meminta jsonp program
292 | `onerror` | Menangani kegagalan pemuatan atau permintaan
298 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
309 | `normalizePhoneForInput` | Menyeragamkan telepon untuk masukan
318 | `prefillDataKonsumen` | Memperbarui namaKonsumenEl.value saat memproses prefill data konsumen
532 | `addItem` | Menambahkan barang
641 | `deleteItem` | Menghapus barang
667 | `showSpinner` | Menampilkan indikator pemuatan
679 | `hideSpinner` | Menyembunyikan indikator pemuatan
693 | `updateTotals` | Memperbarui totals
777 | `validateForm` | Memeriksa kelengkapan formulir
868 | `resetForm` | Mengatur ulang formulir
930 | `disableFields` | Menonaktifkan kolom
942 | `enableFields` | Mengaktifkan kolom
958 | `loadOptions` | Memuat pilihan
969 | `doneOne` | Memproses done one dengan memanggil resolve()
1219 | `autoFillProdukByKategori` | Memperbarui kategoriTarget saat memproses auto fill produk berdasarkan kategori
1226 | `normalizeKategori_` | Menyeragamkan kategori
1234 | `normalizeKategoriCompact_` | Menyeragamkan kategori compact
1239 | `getPaketLengkapByKey_` | Mengambil paket lengkap berdasarkan kunci
1273 | `normalizeText_` | Menyeragamkan teks
1371 | `voucherUsedKey_` | Menyiapkan nilai voucher used kunci
1376 | `isVoucherUsedLocked_` | Memeriksa kondisi voucher used locked
1384 | `lockVoucherUsed_` | Mengunci voucher used
1391 | `applyVoucherBasedOnLevel` | Menerapkan voucher based saat level
1526 | `initPesananContext` | Menyiapkan pesanan context
1599 | `updateItemNumbers` | Memperbarui barang numbers
1621 | `collectOrderData` | Menyusun objek berisi mDate, mInvoice, mDistributorName, mDistributorPhone
1764 | `parseCurrency` | Menguraikan mata uang
1773 | `saveOrderToSheet` | Menyimpan pesanan ke sheet
1796 | `submitForm` | Mengirim isian formulir untuk diproses
1832 | `simpanData` | Menyimpan data
1917 | `formatCurrency` | Memformat mata uang
1941 | `formatDate` | Memformat tanggal
1953 | `showNotification` | Menampilkan pemberitahuan
1984 | `showNotifValidasi` | Menampilkan notif validasi
2015 | `showKetentuanModal` | Menampilkan ketentuan dialog
2051 | `hideKetentuanModal` | Menyembunyikan ketentuan dialog
2060 | `showAbout` | Menampilkan about
2068 | `hideAbout` | Menyembunyikan about

## [js/jsProg10hari.js](js/jsProg10hari.js)

Baris | Fungsi | Kegunaan
---:|---|---
94 | `showAbout` | Menampilkan about
102 | `hideAbout` | Menyembunyikan about
110 | `logout` | Mengakhiri sesi pengguna
148 | `generateModulFromTemplate` | Membuat modul dari template
304 | `MASTER_generateModulFromTemplate` | Memperbarui clone saat memproses master generate modul dari template
414 | `tandaiSubmenuSelesai` | Memperbarui icon.className saat memproses tandai submenu selesai
446 | `getSubmenuContainer` | Mengambil submenu container
455 | `setSubmenuDisabled` | Mengatur submenu disabled
471 | `disableCentangDiSection` | Menonaktifkan centang di section
486 | `saveCompletionStatus` | Menyimpan completion status
539 | `checkCompletionStatus` | Memeriksa completion status
572 | `setupAccordionToggle` | Memperbarui targetContent.style.display saat memproses setup accordion toggle
626 | `applyLockSystem` | Menerapkan lock system
668 | `applyExistingUserProgress` | Menerapkan existing pengguna progres
681 | `applyUIWhenReady` | Menerapkan uiwhen ready
768 | `disableButtonFully` | Menonaktifkan tombol fully
787 | `lockmealplanUI` | Memperbarui input.readOnly saat memproses lockmealplan ui
821 | `lockModul` | Mengunci modul
844 | `applyUnlockModul` | Menerapkan unlock modul
876 | `unlockModul` | Memperbarui modulHeader.style.pointerEvents saat memproses unlock modul
912 | `applyLockForNewUser` | Menerapkan lock untuk baru pengguna
934 | `updatePerkenalanUI` | Memperbarui perkenalan UI
957 | `setupAllComponentsInternal` | Memperbarui progress saat memproses setup semua components internal
1010 | `onclick` | Menangani klik pada elemen ini
1047 | `updateNavbarForLoggedInUser` | Memperbarui navbar untuk logged in pengguna
1078 | `createSubmenuHTML` | Membuat submenu HTML
1143 | `loadProgressFromStorage` | Memuat progres dari storage
1169 | `loadCompleteProgressFromServer` | Memuat lengkap progres dari server
1181 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
1237 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1251 | `applyCompleteProgressToUI` | Menerapkan lengkap progres ke UI
1278 | `loadWorkoutSavedData` | Memuat latihan saved data
1302 | `extractFileNameFromDriveUrl` | Memperbarui fileId saat memproses extract berkas nama dari drive url
1337 | `saveDriveFileInfo` | Menyimpan drive berkas info
1348 | `addResistanceExerciseFromSaved` | Menambahkan resistance exercise dari saved
1411 | `disableButtonsAfterCompletion` | Menonaktifkan buttons after completion
1472 | `updateSubmenuLinkUI` | Memperbarui submenu tautan UI
1530 | `showSubmenuReadOnly` | Menampilkan submenu read only
1592 | `applyReadOnlyModeToSubmenu` | Menerapkan read only mode ke submenu
1662 | `setupAllComponents` | Memperbarui salam saat memproses setup semua components
1752 | `checkProgressFallback` | Memeriksa progres fallback
1770 | `fetchProgressFromServer` | Meminta progres dari server
1777 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
1800 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1812 | `applyProgressToUI` | Menerapkan progres ke UI
1884 | `checkMateriStatus` | Memeriksa materi status
1920 | `updateMateriCompletionUI` | Memperbarui materi completion UI
1945 | `setupMateriCompletion` | Memproses setup materi completion dengan memanggil updateMateriCompletionUI()
1955 | `setupCekDisiniButtons` | Memproses setup cek disini buttons dengan memanggil console.log()
2008 | `handleCekDisiniClick` | Menangani cek disini klik
2038 | `initializeAllVideoPlayers` | Menyiapkan semua video players
2062 | `setupAllLinks` | Memperbarui content.style.display saat memproses setup semua links
2118 | `loadVideo` | Memuat video
2191 | `playVideo` | Memperbarui videoPlaceholder.style.display saat memproses play video
2231 | `loadYouTubeVideo` | Memuat you tube video
2260 | `loadLocalVideo` | Memuat local video
2273 | `onerror` | Menangani kegagalan pemuatan atau permintaan
2287 | `extractYouTubeId` | Menentukan extract you tube id melalui console.log()
2339 | `closeVideo` | Menutup video
2372 | `closeAllVideos` | Menutup semua videos
2409 | `validateYouTubeUrl` | Memeriksa kelengkapan you tube url
2425 | `loadPlaylistData` | Memuat playlist data
2449 | `getProvenVideos` | Mengambil proven videos
2473 | `setupPlaylistTriggers` | Memproses setup playlist triggers dengan memanggil document.querySelectorAll()
2488 | `showPlaylistInSection` | Menampilkan playlist in section
2541 | `renderPlaylist` | Menampilkan playlist
2587 | `onclick` | Menangani klik pada elemen ini
2613 | `hidePlaylist` | Menyembunyikan playlist
2634 | `playVideoFromPlaylist` | Memperbarui playlistContainer.style.display saat memproses play video dari playlist
2684 | `setupPDFLinks` | Memproses setup pdflinks dengan memanggil console.log()
2710 | `loadPDF` | Memuat PDF
2756 | `renderPDFWithPDFJS` | Menampilkan pdfwith PDFJS
2859 | `onclick` | Menangani klik pada elemen ini
2983 | `renderPage` | Menampilkan halaman PDF yang dipilih
3021 | `queueRenderPage` | Memperbarui pageNumPending saat memproses queue render halaman
3104 | `setupPanduanPDFLinks` | Memperbarui panduanPDFLink.href saat memproses setup panduan pdflinks
3124 | `fallbackToIframe` | Memperbarui pdfContainer.innerHTML saat memproses fallback ke iframe
3137 | `openPDFInNewTab` | Membuka pdfin baru tab
3147 | `closePDF` | Menutup PDF
3175 | `closeAllPDFs` | Menutup semua pdfs
3193 | `showSubmenu` | Menampilkan submenu
3271 | `hideSubmenu` | Menyembunyikan submenu
3299 | `checkAndApplyButtonStatus` | Memeriksa dan apply tombol status
3358 | `showSubmenuOnly` | Menampilkan submenu only
3407 | `setupMateriCompletion` | Memperbarui videoWrapper.style.position saat memproses setup materi completion
3426 | `onclick` | Menangani klik pada elemen ini
3498 | `setupNonModulVideoButtons` | Memperbarui buttonBar saat memproses setup non modul video buttons
3526 | `setupPerkenalanCompletion` | Memproses setup perkenalan completion dengan memanggil document.querySelectorAll()
3542 | `simpanMateri` | Menyimpan materi
3584 | `selesaikanPerkenalan` | Memproses selesaikan perkenalan dengan memanggil localStorage.getItem()
3615 | `lockMateriVideo` | Mengunci materi video
3638 | `unlockMateriVideo` | Memperbarui container.style.opacity saat memproses unlock materi video
3658 | `disableSelesaiPerkenalanButton` | Menonaktifkan selesai perkenalan tombol
3676 | `disableActionButtons` | Menonaktifkan action buttons
3698 | `checkPerkenalanStatus` | Memeriksa perkenalan status
3723 | `disableCheckButton` | Menonaktifkan check tombol
3737 | `selesaiMateri` | Memproses selesai materi dengan memanggil console.log()
3751 | `saveMateriStatus` | Menyimpan materi status
3763 | `checkAndUnlockModulesForUser` | Memeriksa dan unlock modul untuk pengguna
3851 | `selesaiModul` | Memperbarui btnSelesai.disabled saat memproses selesai modul
3909 | `fetchUserProgressFromServer` | Meminta pengguna progres dari server
3918 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
3926 | `onerror` | Menangani kegagalan pemuatan atau permintaan
3941 | `checkProgressFromLocalStorage` | Memeriksa progres dari local storage
3987 | `fileToBase64` | Menentukan berkas ke base melalui reader.readAsDataURL()
3992 | `onload` | Menangani selesainya pemuatan
3997 | `onerror` | Menangani kegagalan pemuatan atau permintaan
4005 | `getHariKeFromSection` | Mengambil hari ke dari section
4025 | `capitalizeFirst` | Mengubah huruf pertama menjadi huruf besar
4033 | `updateMateriStatusUI` | Memperbarui materi status UI
4048 | `simpanDataTracking` | Menyimpan data pemantauan
4100 | `selesaiDataTracking` | Memproses selesai data pemantauan dengan memanggil console.log()
4132 | `uploadMealplan` | Mengunggah mealplan
4144 | `showMealplanUploadForm` | Menampilkan mealplan upload formulir
4167 | `handleMealUploadResponse` | Menangani makan upload respons
4186 | `uploadMealItem` | Mengunggah makan barang
4193 | `onchange` | Memproses perubahan pilihan atau nilai
4199 | `onload` | Menangani selesainya pemuatan
4239 | `uploadToServer` | Mengunggah ke server
4307 | `updateMealInputField` | Memperbarui makan masukan field
4325 | `getMealTypeName` | Mengambil makan type nama
4340 | `selesaiMealplan` | Memproses selesai mealplan dengan memanggil console.log()
4383 | `restoreMealplanState` | Memproses restore mealplan kondisi dengan memanggil localStorage.getItem()
4410 | `checkAllMealsUploaded` | Memeriksa semua meals uploaded
4427 | `saveMealplanStatus` | Menyimpan mealplan status
4439 | `updateMealplanCompletionUI` | Memperbarui mealplan completion UI
4467 | `checkMealplanStatus` | Memeriksa mealplan status
4478 | `generateMealplanForms` | Membuat mealplan forms
4493 | `loadMealplanProgress` | Memuat mealplan progres
4510 | `createMealplanFormHTML` | Membuat mealplan formulir HTML
4569 | `selesaiWorkout` | Memperbarui window.userProgress saat memproses selesai latihan
4620 | `showWorkoutForm` | Menampilkan latihan formulir
4653 | `setupWorkoutEventListeners` | Memperbarui btnSelesai.disabled saat memproses setup latihan event listeners
4691 | `uploadKardioFile` | Mengunggah kardio berkas
4700 | `onchange` | Memproses perubahan pilihan atau nilai
4706 | `onload` | Menangani selesainya pemuatan
4730 | `getKardioCode` | Mengambil kardio kode
4747 | `setStartTimeKardio` | Mengatur start waktu kardio
4765 | `setStopTimeKardio` | Mengatur stop waktu kardio
4781 | `simpanWorkoutData` | Menyimpan latihan data
4874 | `ambilDataWorkoutHari` | Mengambil data latihan hari
4915 | `disableWorkoutUI` | Menonaktifkan latihan UI
4936 | `tandaiWorkoutSelesai` | Memperbarui icon.className saat memproses tandai latihan selesai
4955 | `saveWorkoutStatus` | Menyimpan latihan status
4984 | `updateProgressIcon` | Memperbarui progres icon
5005 | `cekStatusWaterReminder` | Memperbarui waterItem.innerHTML saat memproses cek status konsumsi air reminder
5039 | `selesaiIstirahat` | Memperbarui istirahatItem.innerHTML saat memproses selesai istirahat
5062 | `showSubmenuWithStatus` | Menampilkan submenu dengan status
5084 | `updateWorkoutCompletionUI` | Memperbarui latihan completion UI
5107 | `loadSavedWorkoutData` | Memuat saved latihan data
5149 | `setupWorkoutForDay` | Memperbarui btnSimpan.disabled saat memproses setup latihan untuk hari
5159 | `onclick` | Menangani klik pada elemen ini
5172 | `onclick` | Menangani klik pada elemen ini
5186 | `initializeAllWorkoutDays` | Menyiapkan semua latihan days
5210 | `createWorkoutFormHTML` | Membuat latihan formulir HTML
5296 | `generateWorkoutForms` | Membuat latihan forms
5333 | `showResistanceModal` | Menampilkan resistance dialog
5382 | `addSelectedExercise` | Menambahkan terpilih exercise
5413 | `setupResistanceExercises` | Memproses setup resistance exercises dengan memanggil console.log()
5427 | `isWorkoutCompleted` | Memeriksa kondisi latihan completed
5441 | `applyWorkoutReadOnlyMode` | Menerapkan latihan read only mode
5457 | `disableWorkoutUI` | Menonaktifkan latihan UI
5519 | `addResistanceExercise` | Menambahkan resistance exercise
5623 | `removeResistanceExercise` | Menghapus resistance exercise
5640 | `saveResistanceData` | Menyimpan resistance data
5665 | `loadSavedResistanceData` | Memuat saved resistance data
5712 | `getResistanceDataForServer` | Mengambil resistance data untuk server
5746 | `generateWaterReminderForm` | Membuat konsumsi air reminder formulir
5844 | `setupWaterButtons` | Memperbarui btnSimpan.onclick saat memproses setup konsumsi air buttons
5849 | `onclick` | Menangani klik pada elemen ini
5853 | `onclick` | Menangani klik pada elemen ini
5862 | `loadWaterReminderStatus` | Memuat konsumsi air reminder status
5936 | `waterReminder` | Memperbarui container.style.display saat memproses konsumsi air reminder
5980 | `generateWaterRadioButtons` | Membuat konsumsi air radio buttons
6021 | `getWaterHari` | Mengambil konsumsi air hari
6032 | `setWaterComponentsDisabled` | Mengatur konsumsi air components disabled
6060 | `simpanWaterReminder` | Menyimpan konsumsi air reminder
6107 | `selesaiWaterReminder` | Memperbarui window.userProgress saat memproses selesai konsumsi air reminder
6141 | `disableWaterAfterCompletion` | Menonaktifkan konsumsi air after completion
6161 | `cleanUpScript` | Memproses clean up script dengan memanggil script.parentNode.removeChild()
6181 | `tandaiSubmenuSelesai` | Memperbarui icon.className saat memproses tandai submenu selesai
6229 | `getSubmenuContainer` | Mengambil submenu container
6243 | `setSubmenuDisabled` | Mengatur submenu disabled
6261 | `setupWaterRadioButtons` | Memperbarui btnSimpan.disabled saat memproses setup konsumsi air radio buttons
6267 | `onchange` | Memproses perubahan pilihan atau nilai
6287 | `checkWaterStatus` | Memeriksa konsumsi air status
6303 | `loadWaterReminderData` | Memuat konsumsi air reminder data
6386 | `lockWaterReminderUI` | Mengunci konsumsi air reminder UI
6405 | `updateWaterMenuIcon` | Memperbarui konsumsi air menu icon
6433 | `updateProgressCounter` | Memperbarui progres counter
6449 | `getHariAktif` | Mengambil hari aktif
6476 | `updateModulProgress` | Memperbarui modul progres
6511 | `updateModulProgressUI` | Memperbarui modul progres UI
6541 | `loadSavedWaterDataModul` | Memuat saved konsumsi air data modul
6631 | `updateWaterMenuIconModul` | Memperbarui konsumsi air menu icon modul
6672 | `checkWaterStatusModul` | Memeriksa konsumsi air status modul
6695 | `resetWaterReminderModul` | Mengatur ulang konsumsi air reminder modul
6760 | `loadSavedWaterReminderData` | Memuat saved konsumsi air reminder data
6813 | `updateWaterSaveUI` | Memperbarui konsumsi air save UI
6830 | `disableWaterRadioButtons` | Menonaktifkan konsumsi air radio buttons
6844 | `disableAllWaterButtons` | Menonaktifkan semua konsumsi air buttons
6856 | `initializeAllWaterReminderForms` | Menyiapkan semua konsumsi air reminder forms
6880 | `addWaterReminderStyles` | Menambahkan konsumsi air reminder styles
6959 | `showWaterReminderForm` | Menampilkan konsumsi air reminder formulir
7000 | `initializeIstirahatForms` | Menyiapkan istirahat forms
7122 | `initializeTrackingForms` | Menyiapkan pemantauan forms
7318 | `selesaiTanyaCoach` | Memperbarui textarea.disabled saat memproses selesai tanya coach
7365 | `isiPesanDefaultCoach` | Memperbarui namaUser saat memproses isi pesan bawaan coach
7469 | `kirimPesanCoach` | Mengirim pesan coach
7524 | `kirimKeServer` | Mengirim ke server
7544 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
7556 | `onerror` | Menangani kegagalan pemuatan atau permintaan
7574 | `parseJSONP` | Menguraikan JSONP
7620 | `getDayName` | Mengambil hari nama
7644 | `showMessage` | Menampilkan pesan
7804 | `loadDashboardData` | Memuat dashboard data
7842 | `fetchDashboardDataFromServer` | Meminta dashboard data dari server
7850 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
7887 | `onerror` | Menangani kegagalan pemuatan atau permintaan
7933 | `konversiDataServer` | Menyusun objek berisi profile, trackingData, evaluasi, totalPoint
8003 | `tampilkanDashboardSederhana` | Menampilkan dashboard sederhana
8441 | `_asyncCekTukarPointUsed` | Memperbarui cleaned saat memproses async cek tukar point used
8454 | `_cleanup` | Membersihkan sumber daya setelah proses selesai
8473 | `cbName` | Menangani respons JSONP dari layanan yang dipanggil
8509 | `onerror` | Menangani kegagalan pemuatan atau permintaan
8548 | `tukarPoint` | Memperbarui redirectPage saat memproses tukar point
8617 | `_tfBukaModal` | Memproses tf buka dialog dengan memanggil document.getElementById()
8631 | `_tfTutupModal` | Memproses tf tutup dialog dengan memanggil document.getElementById()
8638 | `_tfResetForm` | Memperbarui el.checked saat memproses tf reset formulir
8661 | `_tfUpdateCounter` | Memperbarui c1.textContent saat memproses tf update counter
8671 | `_tfShowBox` | Memperbarui s.style.display saat memproses tf show box
8694 | `_tfShowMessage` | Memperbarui text.textContent saat memproses tf show pesan
8726 | `_tfHideMessage` | Memperbarui box.style.display saat memproses tf hide pesan
8737 | `_tfTombolKirimLoading` | Memperbarui btn.disabled saat memproses tf tombol kirim loading
8755 | `_tfKirimDanTukar` | Memperbarui feedbackFinal saat memproses tf kirim dan tukar
8885 | `buatGrafik` | Membuat grafik
9033 | `label` | Menyiapkan nilai label dari context
9134 | `label` | Menyiapkan nilai label dari context
9172 | `BACKUP_buatGrafik` | Memperbarui window.beratChartInstance saat memproses backup buat grafik
9287 | `label` | Menyiapkan nilai label dari context
9367 | `label` | Menyiapkan nilai label dari context
9434 | `getIMTKeterangan` | Mengambil imtketerangan
9447 | `getLemakKeterangan` | Mengambil lemak keterangan
9465 | `getLemakPerutKeterangan` | Mengambil lemak perut keterangan
9539 | `showEmoji` | Menampilkan emoji
9561 | `insertEmoji` | Memperbarui textarea.value saat memproses insert emoji
9575 | `saveRecentEmoji` | Menyimpan recent emoji
9610 | `autoClearBrowserCache` | Memproses auto clear browser cache dengan memanggil console.log()
9674 | `autoRefreshProgressFromServer` | Memperbarui script.src saat memproses auto refresh progres dari server
9691 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
9708 | `onerror` | Menangani kegagalan pemuatan atau permintaan
9722 | `onUserLogin` | Memproses saat pengguna login dengan memanggil console.log()
9754 | `_quizShuffleArray` | Menentukan kuis shuffle array melalui arr.slice()
9764 | `_quizNormalize` | Menyiapkan nilai kuis normalize dari s
9769 | `_quizIsJawabanBenar` | Menentukan kuis is jawaban benar melalui _quizNormalize()
9833 | `_quizGetTeksJawabanBenar` | Menentukan kuis get teks jawaban benar melalui _quizNormalize()
9856 | `_quizInitModal` | Memperbarui _quizState.initialized saat memproses kuis init dialog
9893 | `_quizShowBox` | Memperbarui el.style.display saat memproses kuis show box
9913 | `_quizSetStatusMessage` | Memperbarui msgBox.textContent saat memproses kuis set status pesan
9922 | `_quizTutupModal` | Memproses kuis tutup dialog dengan memanggil _quizState.modal.hide()
9931 | `_quizBukaModal` | Memproses kuis buka dialog dengan memanggil _quizInitModal()
9942 | `bukaModalQuizSertifikat` | Membuka dialog kuis sertifikat
10002 | `_quizResetFooterButtons` | Memperbarui submit.style.display saat memproses kuis reset footer buttons
10017 | `_quizLoadSoal` | Memperbarui _quizState.questions saat memproses kuis load soal
10058 | `_quizRenderSoal` | Memperbarui html saat memproses kuis render soal
10124 | `_quizUpdateTerjawab` | Memperbarui el.textContent saat memproses kuis update terjawab
10132 | `_quizShowInlineAlert` | Memperbarui txt.textContent saat memproses kuis show inline alert
10152 | `_quizHideInlineAlert` | Memperbarui _quizState._inlineTimer saat memproses kuis hide inline alert
10163 | `_quizSubmitJawaban` | Memperbarui pertanyaanText saat memproses kuis pengiriman jawaban
10233 | `_quizTampilkanHasil` | Memperbarui html saat memproses kuis tampilkan hasil
10327 | `_quizUlangi` | Memperbarui submit.style.display saat memproses kuis ulangi
10342 | `_quizLanjutDownload` | Memperbarui lanjutBtn.disabled saat memproses kuis lanjut download

## [js/jsReferral.js](js/jsReferral.js)

Baris | Fungsi | Kegunaan
---:|---|---
24 | `cacheElements` | Memperbarui elements.page saat memproses cache elements
67 | `init` | Menyiapkan data sesuai masukan fungsi
79 | `bindEvents` | Menghubungkan events
104 | `clearInlineSlugStatus` | Mengosongkan inline slug status
116 | `setInlineSlugStatus` | Mengatur inline slug status
156 | `bindInlineSlugSuggestionClicks_` | Menghubungkan inline slug suggestion clicks
198 | `initReferralTooltips` | Menyiapkan referral tooltips
215 | `getUserContext` | Mengambil pengguna context
224 | `referralFetchJsonp` | Menentukan referral fetch jsonp melalui resolve()
238 | `cleanup` | Membersihkan sumber daya setelah proses selesai
248 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
254 | `onerror` | Menangani kegagalan pemuatan atau permintaan
265 | `referralSaveJsonp` | Menentukan referral save jsonp melalui reject()
283 | `cleanup` | Membersihkan sumber daya setelah proses selesai
294 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
302 | `onerror` | Menangani kegagalan pemuatan atau permintaan
313 | `normalizeText` | Menyeragamkan teks
318 | `normalizeDateValue` | Menyeragamkan tanggal nilai
338 | `formatReferralDateTime` | Memformat referral tanggal waktu
358 | `slugifyReferral` | Menyiapkan nilai slugify referral dari value
372 | `isValidReferralSlug` | Memeriksa kondisi valid referral slug
377 | `buildReferralUrl` | Menyusun referral url
383 | `updateLinkPreview` | Memperbarui tautan pratinjau
393 | `setEditableState` | Mengatur editable kondisi
410 | `resolveReferralOwnerId` | Menentukan resolve referral owner id melalui normalizeText()
424 | `evaluateReferralPermission` | Menentukan evaluate referral permission melalui getUserContext()
436 | `ensureReferralPermission` | Menentukan ensure referral permission melalui evaluateReferralPermission()
447 | `updateButtonState` | Memperbarui tombol kondisi
470 | `setMode` | Mengatur mode
486 | `pesanStatus` | Memperbarui referralStatusTimeout saat memproses pesan status
533 | `fillProfileFields` | Mengisi profile kolom
549 | `fillEditableFields` | Mengisi editable kolom
569 | `buildEditableDefaults` | Menyusun editable defaults
589 | `loadProfileData` | Memuat profile data
617 | `normalizeMetaSpreadsheetUrl_` | Menyeragamkan meta spreadsheet url
629 | `loadSavedReferral` | Memuat saved referral
648 | `loadPage` | Memuat halaman
722 | `openReferralPdfModal` | Membuka referral pdf dialog
810 | `referralPdfRenderPage` | Memperbarui container.innerHTML saat memproses referral pdf render halaman
905 | `referralPdfPrevPage` | Memproses referral pdf prev halaman dengan memanggil referralPdfRenderPage()
915 | `referralPdfNextPage` | Memproses referral pdf next halaman dengan memanggil referralPdfRenderPage()
941 | `handleInputMode` | Menangani masukan mode
952 | `handleEditMode` | Menangani edit mode
968 | `escapeHtmlForStatus` | Menyiapkan nilai escape html untuk status dari value
982 | `buildSlugSuggestionMessage` | Menyusun slug suggestion pesan
1003 | `bindSlugSuggestionClickHandlers_` | Menghubungkan slug suggestion klik handlers
1048 | `checkReferralSlugAvailability` | Memeriksa referral slug availability
1124 | `handleCreateLink` | Menangani create tautan
1194 | `collectFormData` | Menentukan collect formulir data melalui slugifyReferral()
1226 | `verifySavedReferral` | Menentukan verify saved referral melalui loadSavedReferral()
1265 | `handleSave` | Menangani save
1363 | `reload` | Memuat ulang data yang sedang ditampilkan

## [js/jsSetupUser.js](js/jsSetupUser.js)

Baris | Fungsi | Kegunaan
---:|---|---
32 | `showConfirm` | Menampilkan confirm
66 | `showLoading` | Menampilkan loading
111 | `normalizeSetupUserKeyword` | Menyeragamkan setup pengguna keyword
119 | `renderUserTableRows` | Menampilkan pengguna tabel baris
237 | `applySetupUserFilter` | Menerapkan setup pengguna filter
298 | `loadUserTable` | Memuat pengguna tabel
306 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
337 | `onerror` | Menangani kegagalan pemuatan atau permintaan
352 | `kembaliKeSetupUser` | Memproses kembali ke setup pengguna dengan memanggil document.querySelector()
362 | `loadLogNotifTable` | Memuat catatan notif tabel
369 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
408 | `onerror` | Menangani kegagalan pemuatan atau permintaan
422 | `showLogNotifForm` | Menampilkan catatan notif formulir
433 | `addUser` | Menambahkan pengguna
490 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
503 | `onerror` | Menangani kegagalan pemuatan atau permintaan
544 | `editUser` | Mengubah pengguna
614 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
630 | `onerror` | Menangani kegagalan pemuatan atau permintaan
697 | `deleteUser` | Menghapus pengguna
706 | `callback` | Memproses fungsi lanjutan dengan memanggil showPesanSetupUser()
723 | `unlockUser` | Memperbarui script.src saat memproses unlock pengguna
731 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
757 | `normalizeWhatsAppNumber` | Menyeragamkan format nomor WhatsApp
768 | `sendNotif` | Mengirim notif
796 | `callback` | Memproses fungsi lanjutan dengan memanggil console.log()
813 | `onerror` | Menangani kegagalan pemuatan atau permintaan
826 | `aktifasiNotif` | Memperbarui script.src saat memproses aktifasi notif
854 | `callback` | Memproses fungsi lanjutan dengan memanggil console.log()
871 | `onerror` | Menangani kegagalan pemuatan atau permintaan
884 | `updateRowIcons` | Memperbarui baris icons
907 | `deleteAllLogNotif` | Menghapus semua catatan notif
912 | `deleteLogNotif` | Menghapus catatan notif
942 | `callback` | Memperbarui finished saat memproses fungsi lanjutan
961 | `onerror` | Menangani kegagalan pemuatan atau permintaan
977 | `showPesanSetupUser` | Menampilkan pesan setup pengguna
1028 | `showLogNotifPesan` | Menampilkan catatan notif pesan
1064 | `showPesanModal` | Menampilkan pesan dialog
1099 | `handleUserModalSuccess` | Menangani pengguna dialog berhasil
1116 | `showEditModal` | Menampilkan formulir perubahan untuk data terpilih
1178 | `validateUserForm` | Memeriksa kelengkapan pengguna formulir
1230 | `filterLogNotif` | Menyaring catatan notif
1282 | `initSetupUserFilter` | Menyiapkan setup pengguna filter
1284 | `initFilter` | Menyiapkan filter
1346 | `initLogNotifFilter` | Menyiapkan catatan notif filter
1348 | `initFilter` | Menyiapkan filter

## [js/script.js](js/script.js)

Baris | Fungsi | Kegunaan
---:|---|---
46 | `isScrolledIntoView` | Memeriksa kondisi scrolled into view
64 | `conditions` | Menyiapkan nilai conditions dari event, link
69 | `onTransitionStart` | Memproses saat transition start dengan memanggil plugins.preloader.removeClass()
75 | `onReady` | Memperbarui windowReady saat memproses saat ready
88 | `initCount` | Menyiapkan jumlah
116 | `initOwlCarousel` | Menyiapkan owl carousel
202 | `attachFormValidator` | Memperbarui results saat memproses attach formulir validator
208 | `validator` | Menyiapkan nilai validator
278 | `isValidated` | Memeriksa kondisi validated
314 | `validateReCaptcha` | Memeriksa kelengkapan re captcha
352 | `onloadCaptchaCallback` | Memproses onload captcha fungsi lanjutan dengan memanggil $capthcaItem.attr()
364 | `callback` | Menyiapkan nilai fungsi lanjutan dari e
379 | `initLightGallery` | Menyiapkan light gallery
399 | `initLightGalleryItem` | Menyiapkan light gallery barang
508 | `onStuck` | Memproses saat stuck dengan memanggil this.$element.find()
516 | `onDropdownOver` | Menyiapkan nilai saat daftar pilihan over
520 | `onUnstuck` | Memproses saat unstuck dengan memanggil this.$clone.find()
589 | `beforeSubmit` | Memperbarui formHasCaptcha saat memproses before pengiriman
659 | `error` | Memproses kesalahan dengan memanggil output.text()
675 | `success` | Memperbarui result saat memproses berhasil

## [loginBeratideal.html](loginBeratideal.html)

Baris | Fungsi | Kegunaan
---:|---|---
262 | `install39` | Memasang perilaku antarmuka portal
269 | `api21` | Mengirim permintaan ke layanan aplikasi
282 | `render6716` | Menampilkan data sesuai masukan fungsi
324 | `onclick` | Menangani klik pada elemen ini
398 | `tangkapE` | Memperbarui pemicuE saat memproses tangkap e
426 | `mulaiE` | Menentukan mulai e melalui b.setAttribute()
441 | `tanyaE` | Memperbarui dlg.id saat memproses tanya e
455 | `onclick` | Menangani klik pada elemen ini
457 | `onclose` | Menangani penutupan dialog
459 | `onclick` | Menangani klik pada elemen ini
474 | `run21` | Memproses run dengan memanggil mulaiE()
502 | `wa21` | Menyiapkan komunikasi melalui WhatsApp
504 | `lanjut` | Memproses lanjut dengan memanggil encodeURIComponent()
534 | `asset47` | Mengambil sumber berkas yang dibutuhkan
537 | `period47` | Menentukan rentang waktu laporan
541 | `summary47` | Menyusun ringkasan data
543 | `read` | Membaca nilai yang dibutuhkan proses
548 | `fmt` | Menyesuaikan format nilai untuk ditampilkan
560 | `trend47` | Menampilkan tren perubahan hasil
562 | `value` | Menyiapkan nilai nilai dari d, i
565 | `delta` | Menghitung perubahan antara dua nilai
575 | `format` | Menyesuaikan tampilan nilai
585 | `fill47` | Mengisi data sesuai masukan fungsi
623 | `generate47` | Menyusun laporan perkembangan peserta
648 | `write21` | Menulis data sesuai masukan fungsi
817 | `formatE` | Memformat E
820 | `hitungE` | Menghitung E
834 | `ringkasE` | Menentukan ringkas e melalui hitungE()
843 | `teksE` | Menentukan teks e melalui m.items.some()
858 | `pesertaE` | Memperbarui css.id saat memproses peserta e
897 | `node` | Membuat elemen antarmuka
904 | `button` | Membuat tombol dan mengaitkan tindakannya
911 | `input` | Menyiapkan kolom masukan
925 | `units` | Menentukan units melalui node()
945 | `refresh` | Memperbarui tampilan dari data terkini
1012 | `sync` | Menyelaraskan data dengan kondisi terbaru
1043 | `oninput` | Merespons perubahan isi kolom
1048 | `drawRows` | Memperbarui t.qty saat memproses draw baris
1057 | `update` | Memperbarui data sesuai masukan fungsi
1083 | `add` | Menambahkan data sesuai masukan fungsi
1102 | `choose` | Memilih data sesuai masukan fungsi
1135 | `oninput` | Merespons perubahan isi kolom
1185 | `onclick` | Menangani klik pada elemen ini
1200 | `mealView` | Memperbarui b.type saat memproses makan view
1209 | `button` | Membuat tombol dan mengaitkan tindakannya
1243 | `show` | Menampilkan data sesuai masukan fungsi
1287 | `load` | Memuat data yang dibutuhkan tampilan
1302 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1320 | `pickTask` | Memperbarui guide saat memproses pick task
1358 | `runVideo` | Memperbarui button.disabled saat memproses run video
1366 | `retry` | Mengulangi proses yang belum berhasil
1400 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1425 | `takeSession36` | Memperbarui session36 saat memproses take sesi
1431 | `resetLogin` | Mengatur ulang login
1440 | `clearTip` | Mengosongkan tip
1449 | `showTip` | Menampilkan tip
1466 | `onsubmit` | Menangani pengiriman formulir
1533 | `portalReady37` | Memproses portal ready dengan memanggil clearTimeout()
1619 | `logout21` | Mengakhiri sesi pengguna
1622 | `home` | Mengarahkan pengguna ke halaman utama

## [pesanProduk.html](pesanProduk.html)

Baris | Fungsi | Kegunaan
---:|---|---
1181 | `_fmtIDR` | Menampilkan nilai dalam format rupiah
1189 | `_parseIDR` | Menguraikan IDR
1202 | `_fmtTanggalMMDDYYYY` | Menyiapkan nilai fmt tanggal mmddyyyy dari dateInputElValue
1295 | `_copyVisibleToHidden_` | Menyalin visible ke hidden
1310 | `_copyHiddenToVisible_` | Menyalin hidden ke visible
1325 | `_attachUiDataPersonalListeners_` | Memproses attach ui data personal listeners dengan memanggil u.addEventListener()
1345 | `_clearOrderTableBody_` | Mengosongkan pesanan tabel isi
1358 | `_isReadyForRecalc_` | Memeriksa kondisi ready untuk recalc
1374 | `_normKey_` | Menyiapkan nilai norm kunci dari s
1382 | `_cacheSetProduk_` | Memproses cache set produk dengan memanggil _normKey_()
1406 | `_cacheGetProduk_` | Memproses cache get produk dengan memanggil _normKey_()
1414 | `_cacheIsiDariLoadOptionsIfAny_` | Memproses cache isi dari load pilihan if any dengan memanggil document.getElementById()
1428 | `_interceptAddItemCache_` | Memperbarui window._original_addItem saat memproses intercept add barang cache
1438 | `addItem` | Menambahkan barang
1452 | `fetchJsonpEstihtools` | Meminta jsonp estihtools
1496 | `_priceAfterDiscount_` | Menghitung harga sesudah potongan
1514 | `_formatRupiah_` | Menampilkan angka dalam format rupiah
1521 | `_recalcLokalInstan_` | Memperbarui qty saat memproses recalc lokal instan
1674 | `_recalcTotalViaExistingFormula_` | Memproses recalc total via existing formula dengan memanggil _isReadyForRecalc_()
1706 | `_recalcDebounced_` | Memperbarui _recalcDebounceTimer saat memproses recalc debounced
1715 | `_recalcSegera_` | Memproses recalc segera dengan memanggil _cacheIsiDariLoadOptionsIfAny_()
1728 | `_getLs_` | Mengambil ls
1737 | `_sToUpperMinLen_` | Menentukan s ke upper min len melalui r.substring()
1747 | `_sDigitOnlyMinLen_` | Menentukan s digit only min len melalui r.substring()
1756 | `_ensureValidasiDataPersonalTetapLolos_` | Memperbarui dfNamaSponsor saat memproses ensure validasi data personal tetap lolos
1828 | `syncDariFieldLamaKeUI` | Menyelaraskan dari field lama ke UI
1920 | `syncOptionProduk` | Menyelaraskan option produk
1962 | `_syncOpt` | Menyelaraskan opt
2087 | `_polling` | Memperbarui _lastReadyForRecalc saat memproses polling
2218 | `_hideOld` | Menyembunyikan lama

## [setupBykirim.html](setupBykirim.html)

Baris | Fungsi | Kegunaan
---:|---|---
434 | `showLoading` | Menampilkan loading
445 | `escapeHtml` | Mengubah karakter khusus agar teks aman ditampilkan dalam HTML
459 | `showPesan` | Menampilkan pesan
489 | `showPesanModal` | Menampilkan pesan dialog
520 | `formatAngka` | Memformat angka
546 | `unformatNumber` | Menghapus pemisah tampilan agar angka bisa dihitung
559 | `formatInputCurrency` | Memformat masukan mata uang
576 | `loadByKirimTable` | Memuat tabel biaya pengiriman
583 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
664 | `onerror` | Menangani kegagalan pemuatan atau permintaan
679 | `openAddModal` | Membuka formulir penambahan data
693 | `showEditModal` | Menampilkan formulir perubahan untuk data terpilih
712 | `validateByKirimForm` | Memeriksa kelengkapan berdasarkan kirim formulir
737 | `addByKirim` | Menambahkan berdasarkan kirim
751 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
789 | `editByKirim` | Mengubah berdasarkan kirim
804 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
847 | `showDeleteConfirmation` | Meminta konfirmasi sebelum data dihapus
864 | `onclick` | Menangani klik pada elemen ini
881 | `deleteByKirim` | Menghapus berdasarkan kirim
889 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
961 | `cleanup` | Membersihkan sumber daya setelah proses selesai

## [setupEstih.html](setupEstih.html)

Baris | Fungsi | Kegunaan
---:|---|---
436 | `showLoading` | Menampilkan loading
449 | `escapeHtml` | Mengubah karakter khusus agar teks aman ditampilkan dalam HTML
463 | `kembaliKeSetupProduk` | Memproses kembali ke setup produk dengan memanggil document.querySelector()
473 | `updateRowIcons` | Memperbarui baris icons
490 | `showPesan` | Menampilkan pesan
520 | `showPesanModal` | Menampilkan pesan dialog
551 | `showEditModal` | Menampilkan formulir perubahan untuk data terpilih
588 | `validateProdukForm` | Memeriksa kelengkapan produk formulir
659 | `formatAngka` | Memformat angka
691 | `unformatNumber` | Menghapus pemisah tampilan agar angka bisa dihitung
710 | `formatInputCurrency` | Memformat masukan mata uang
727 | `loadKategoriDropdownWithCallback` | Mengisi pilihan kategori lalu menjalankan fungsi lanjutan
731 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
761 | `cleanup` | Membersihkan sumber daya setelah proses selesai
773 | `loadKategoriFilterDropdown` | Memuat kategori filter daftar pilihan
800 | `loadProdukTable` | Memuat daftar produk ke tabel
807 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
886 | `onerror` | Menangani kegagalan pemuatan atau permintaan
893 | `cleanup` | Membersihkan sumber daya setelah proses selesai
907 | `addProduk` | Menambahkan produk
945 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
987 | `cleanup` | Membersihkan sumber daya setelah proses selesai
999 | `editProduk` | Mengubah produk
1027 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
1070 | `cleanup` | Membersihkan sumber daya setelah proses selesai
1100 | `deleteProduk` | Menghapus produk
1105 | `callback` | Memproses fungsi lanjutan dengan memanggil showPesan()
1122 | `capitalizeWords` | Mengubah huruf awal setiap kata menjadi huruf besar
1249 | `onload` | Menangani selesainya pemuatan
1386 | `formatExcelValue` | Memformat excel nilai
1395 | `formatExcelNumber` | Memformat excel nomor
1417 | `formatNoStokValue` | Memformat no stok nilai
1444 | `sendExcelBatch` | Mengirim excel batch
1450 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
1476 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1490 | `cleanup` | Membersihkan sumber daya setelah proses selesai
1504 | `exportToExcel` | Mengekspor ke excel
1511 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
1556 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1566 | `cleanup` | Membersihkan sumber daya setelah proses selesai

## [setupKategori.html](setupKategori.html)

Baris | Fungsi | Kegunaan
---:|---|---
423 | `showLoading` | Menampilkan loading
432 | `escapeHtml` | Mengubah karakter khusus agar teks aman ditampilkan dalam HTML
446 | `showPesan` | Menampilkan pesan
476 | `showPesanModal` | Menampilkan pesan dialog
507 | `loadKategoriTable` | Memuat kategori tabel
514 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
595 | `onerror` | Menangani kegagalan pemuatan atau permintaan
610 | `showEditModal` | Menampilkan formulir perubahan untuk data terpilih
625 | `validateKategoriForm` | Memeriksa kelengkapan kategori formulir
646 | `addKategori` | Menambahkan kategori
657 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
695 | `editKategori` | Mengubah kategori
707 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
750 | `showDeleteConfirmation` | Meminta konfirmasi sebelum data dihapus
767 | `onclick` | Menangani klik pada elemen ini
784 | `deleteKategori` | Menghapus kategori
792 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
821 | `cleanup` | Membersihkan sumber daya setelah proses selesai

## [wetoolsBeratideal.html](wetoolsBeratideal.html)

Baris | Fungsi | Kegunaan
---:|---|---
916 | `showAbout` | Menampilkan about
924 | `hideAbout` | Menyembunyikan about
934 | `normalizeReferralSlug` | Menyeragamkan referral slug
947 | `extractSlugFromReferralValue` | Mengambil kode referral dari nilai atau tautan masukan
960 | `getReferralSlugFromLocation` | Mengambil referral slug dari location
971 | `fetchReferralBySlug` | Meminta referral berdasarkan slug
981 | `cleanup` | Membersihkan sumber daya setelah proses selesai
988 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
995 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1005 | `applySponsorToForm` | Menerapkan sponsor ke formulir
1030 | `buildReferralQuery` | Menyusun referral query
1040 | `initReferralSponsorAutoFill` | Menyiapkan referral sponsor auto fill
1088 | `navigate` | Memperbarui prevNotif.style.display saat memproses navigate
1107 | `updateProgressBar` | Menyesuaikan indikator kemajuan dengan langkah formulir saat ini
1116 | `validatePage1` | Memeriksa kelengkapan halaman
1168 | `validatePage2` | Memeriksa kelengkapan halaman
1208 | `submitForm` | Mengirim isian formulir untuk diproses
1254 | `onerror` | Menangani kegagalan pemuatan atau permintaan
1264 | `callbackName` | Menangani respons JSONP dari layanan yang dipanggil
1303 | `tampilkanHasilEvaluasi` | Menampilkan hasil evaluasi
1394 | `handleKirimSurvey` | Menangani kirim survey
1450 | `resetForm` | Mengatur ulang formulir
1469 | `showPesan` | Menampilkan pesan
1518 | `tampilkanTahap` | Menampilkan tahap
1531 | `hitungJawaban` | Menghitung jawaban

