// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 07 / 15     Aktivitas.gs
 * Validasi aktivitas, penyimpanan foto dan penguncian
 *
 *   applyActivity_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Memeriksa tugas harian, menangani foto serta memperbarui status selesai.
 * Masukan: task adalah nomor tugas, track menandai hari tracking, value adalah input,
 *   progress objek hari ini, request memuat foto dan finish.
 * Hasil: Mengubah progress di memori. Penulisan spreadsheet dilakukan di Database.gs.
 */
// Menerapkan aktivitas.
function applyActivity_(task, track, value, progress, request) {
  // Tugas 7 menutup hari. Tracking hanya wajib pada hari 1, 5 dan 10.
  if (task === 7) {
    require_(
      progress.done.slice(0, 7).every((a, i) => a || (i === 5 && !track)),
      'Aktivitas belum lengkap.'
    );
  }

  // Meal Plan memerlukan lima catatan makanan.
  if (task === 1) {
    require_(
      Array.isArray(value) &&
        value.length === 5 &&
        value.every((n) => typeof n === 'string' && n.trim() && n.length <= 2000)
    );
  }

  // Workout menerima kardio, resistance, atau keduanya.
  if (task === 2) {
    require_(
      ['', 'Lari', 'Sepeda', 'Renang', 'Aerobic', 'Zumba', 'Jalan Cepat'].includes(
        value.type
      ) &&
        Array.isArray(value.moves) &&
        value.moves.length <= 25 &&
        (value.type || value.moves.length)
    );
    require_(
      [value.start, value.stop].every((t) => !t || /^([01]\d|2[0-3]):[0-5]\d$/.test(t))
    );
    require_(
      value.moves.every(
        (m) =>
          /^[A-Za-z ]{1,45}$/.test(m.name) &&
          Array.isArray(m.val) &&
          m.val.length === 3 &&
          m.val.every((n) => /^\d{0,5}$/.test(n))
      )
    );
  }
  // Water memakai kode 0 sampai 3 sesuai urutan pilihan di portal.
  if (task === 3) {
    require_([0, 1, 2, 3].includes(value));
  }

  // Istirahat menyimpan jam mulai dan kategori durasi.
  if (task === 4) {
    require_(
      /^([01]\d|2[0-3]):[0-5]\d$/.test(value.hour + ':' + value.minute) &&
        [0, 1, 2].includes(value.index)
    );
  }
  if (task === 5) {
    evaluateTracking_(track, value, progress);
  }

  // Tanya Coach menyimpan isi pertanyaan.
  if (task === 6) {
    require_(typeof value === 'string' && value.trim() && value.length < 4000);
  }
  // Foto Meal Plan mengisi slot 0 sampai 4. Foto Workout memakai slot 5.
  if (task === 1 || (task === 2 && request.photo)) {
    const imgs = task === 1 ? request.photos : [request.photo];
    require_(
      Array.isArray(imgs) &&
        imgs.length === (task === 1 ? 5 : 1) &&
        imgs.every(
          (b) => typeof b === 'string' && b.startsWith('/9j/') && b.length < 900000
        )
    );
    const folder = DriveApp.getFolderById(
      PropertiesService.getScriptProperties().getProperty('FILES32')
    );
    imgs.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (img, j) => {
      const slot = task === 1 ? j : 5;
      while (progress.files.length < slot) progress.files.push(null);
      progress.files[slot] = folder
        .createFile(
          Utilities.newBlob(
            Utilities.base64Decode(img),
            'image/jpeg',
            Utilities.getUuid() + '.jpg'
          )
        )
        .getId();
    });
  }
  if (task > 0 && task < 7) {
    progress[task] = value;
  }
  progress.done[task] = [0, 1, 6, 7].includes(task) || request.finish === true;
}
