// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.37 | 23 Desember 2026 | Gunakan tab SERTIFIKAT di dbProgram tanpa akhiran versi.
// R67.36 | 23 Desember 2026 | Kapital awal nama peserta dan coach pada PDF.
// R67.35 | 23 Desember 2026 | Label penerima 18 pt.
// R67.34 | 23 Desember 2026 | Label penerima 16 pt.
// R67.33 | 23 Desember 2026 | Nomor 16 pt dan jarak label penerima diperbesar.
// R67.32 | 23 Desember 2026 | Jalur khusus Quiz.gs dan pemeriksaan arsip tanpa penerbitan.
/**
 * Sertifikat.gs | R67.31 | 23 Desember 2026
 * Tata letak R67.24. Penerbitan baru wajib ke folder SERTIFIKAT proyek.
 * Sesudah deploy versi baru, pemilik dapat menjalankan pindahkanSertifikatUji.
 * Hanya PDF uji yang terverifikasi akan dipindah. Isi dan ID tidak berubah.
 */
// Menentukan folder arsip sertifikat proyek.
function folderSertifikatProyek_() {
  const id = String(
    PropertiesService.getScriptProperties().getProperty('FOLDER_SERTIFIKAT') || ''
  ).trim();
  require_(id === '1oTHHZBjgqcC0zSGrMdwC90BuNmZ3qUJB', 'Periksa ID FOLDER_SERTIFIKAT.');
  const dir = DriveApp.getFolderById(id);
  require_(
    !dir.isTrashed() &&
      dir.getSharingAccess() === DriveApp.Access.PRIVATE &&
      !dir.getEditors().length &&
      !dir.getViewers().length,
    'Periksa izin folder SERTIFIKAT.'
  );
  return dir;
}

// Memindahkan sertifikat uji.
function pindahkanSertifikatUji() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const dir = folderSertifikatProyek_();
    const tab = tabelDashboard_('PROGRAM').getParent().getSheetByName('SERTIFIKAT');
    require_(tab && tab.getLastRow() > 1, 'Register kosong.');
    const rows = tab
      .getRange(2, 2, tab.getLastRow() - 1, 4)
      .getDisplayValues()
      .filter((r) => r[1] === 'ABD221226-128');
    require_(
      rows.length === 1 &&
        rows[0][0] === 'r32.amintest' &&
        rows[0][2] === 'ABDULHAJI-ABD221226-128.pdf' &&
        rows[0][3] === '1MI8ID8AI7aRBdPVEuQdd3LZgv33tNzSK',
      'Data uji tidak cocok.'
    );
    const file = DriveApp.getFileById(rows[0][3]);
    require_(
      !file.isTrashed() &&
        file.getName() === rows[0][2] &&
        file.getMimeType() === 'application/pdf',
      'Periksa PDF uji.'
    );
    const asal = file.getParents().next().getId();
    if (asal === dir.getId()) return console.log('PDF sudah di SERTIFIKAT.');
    require_(
      asal === folderDashboard_().getId() && !dir.getFilesByName(file.getName()).hasNext(),
      'Periksa sumber atau duplikat.'
    );
    file.moveTo(dir);
    require_(
      DriveApp.getFileById(rows[0][3]).getParents().next().getId() === dir.getId(),
      'Periksa hasil pemindahan.'
    );
    console.log('PDF uji di SERTIFIKAT. Nomor dan ID tetap.');
  } finally {
    lock.releaseLock();
  }
}

// R67.24 | Semua konstanta dan fungsi bantu hanya berlaku di dalam penerbit sertifikat.
// Menyiapkan PDF dan mencatat identitas arsip sertifikat peserta.
function terbitkanSertifikatPeserta_(result, id, name, bacaSaja = false) {
  // FIT Challenge R67.17. Semua fungsi di berkas ini hanya dipanggil di server.
  // Template PDF asli milik Beratidealku, satu halaman A4 lanskap.
  const idTemplatSertifikat_ = '1G-gGvqq0nlaOIsUi1Nk2zWaIS1l4KaUC';
  const hashTemplatSertifikat_ =
    'f439608492883de8d66138d79e6ed731a23260335e56d104eb5cfb550546e1e3';
  const lebarHurufPdf_ = [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333,
    278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584,
    556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722,
    778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
    333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556,
    556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400,
    584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611, 667, 667,
    667, 667, 667, 667, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722,
    778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556,
    556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 556, 556, 556, 556,
    556, 556, 556, 584, 611, 556, 556, 556, 556, 500, 556, 500
  ];
  // Menyiapkan nilai clean dari v.
  function bersihkanTeksSertifikat_(v) {
    return String(v || '')
      .normalize('NFC')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, '-');
  }

  // Gunakan kata terakhir untuk kode dan nama berkas. Nama pada halaman tetap lengkap.
  // Menyiapkan nama peserta untuk nama berkas sertifikat.
  function namaBerkasPeserta_(name) {
    const words = bersihkanTeksSertifikat_(name)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .split(' ')
      .map((s) => s.replace(/[^A-Z]/g, ''))
      .filter(Boolean);
    require_(
      words.length,
      'Nama peserta harus memiliki huruf Latin untuk nomor sertifikat.'
    );
    return words[words.length - 1];
  }
  // Menyusun nomor sertifikat dan memeriksa keunikannya.
  function nomorSertifikat_(slug, date, used) {
    const prefix = slug.slice(0, 3).padEnd(3, 'X') + date + '-';
    const start = Math.floor(Math.random() * 900);
    for (let i = 0; i < 900; i++) {
      const code = prefix + (100 + ((start + i) % 900));
      if (!used.has(code)) return code;
    }
    throw Error('Kapasitas nomor habis.');
  }

  // Tanggal berasal dari waktu penyimpanan terakhir Hari 10 yang telah dikunci.
  // Mengumpulkan nama peserta, tanggal selesai dan coach untuk dicetak.
  function dataSertifikat_(id, name) {
    const user = normalisasiIdPeserta_(id);
    const program = tabelDashboard_('PROGRAM');
    const hits = program
      .getRange(2, 1, Math.max(1, program.getLastRow() - 1), 5)
      .getValues()
      .filter((r) => normalisasiIdPeserta_(r[1]) === user && Number(r[2]) === 10);
    require_(
      hits.length === 1 && hits[0][0] instanceof Date && !isNaN(+hits[0][0]),
      'Periksa tanggal selesai Hari 10 di PROGRAM.'
    );
    const crm = barisDashboard_('DATAKONSUMEN').filter((r) => normalisasiIdPeserta_(r[12]) === user);
    require_(crm.length === 1, 'Periksa User ID peserta di DATAKONSUMEN.');
    const r = crm[0];
    // Menentukan usable melalui bersihkanTeksSertifikat_().
    const usable = (v) => !['', '-', '·'].includes(bersihkanTeksSertifikat_(v));
    let coach = [r[23], r[19]].find(usable);
    if (!coach && r[26]) {
      const refs = barisDashboard_('REFERRAL').filter((x) => norm_(x[2]) === norm_(r[26]));
      if (refs.length === 1) coach = refs[0][3];
    }
    require_(usable(coach), 'Nama coach atau sponsor belum tersedia.');
    const full = bersihkanTeksSertifikat_(name);
    const stamp = Utilities.formatDate(hits[0][0], 'Asia/Makassar', 'ddMMyyyy');
    const months =
      'Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split(
        ' '
      );
    return {
      name: full,
      coach: bersihkanTeksSertifikat_(coach),
      slug: namaBerkasPeserta_(full),
      date:
        stamp.slice(0, 2) + ' ' + months[+stamp.slice(2, 4) - 1] + ' ' + stamp.slice(4),
      short: stamp.slice(0, 4) + stamp.slice(-2)
    };
  }

  // Konten hanya berupa teks PDF heksadesimal. Ukuran menyusut mengikuti lebar isian.
  // Mengubah masukan menjadi teks.
  function teksPdfSertifikat_(value, x, y, size, max, align = 'center', color = '0 0 0') {
    const codes = Array.from(value, (c) => c.codePointAt(0));
    require_(
      codes.length &&
        codes.every((n) => n >= 32 && (n <= 126 || (n >= 160 && n <= 255))),
      'Nama memuat karakter yang belum didukung font sertifikat.'
    );
    const width = codes.reduce((a, n) => a + lebarHurufPdf_[n], 0) / 1000;
    const font = Math.min(size, max / width);
    require_(
      font >= 8,
      'Nama terlalu panjang untuk sertifikat. Periksa penulisan nama.'
    );
    const left = align === 'center' ? x - (width * font) / 2 : x;
    const hex = codes.map((n) => n.toString(16).padStart(2, '0')).join('');
    return (
      'BT /Cert ' +
      font.toFixed(3) +
      ' Tf ' +
      color +
      ' rg ' +
      left.toFixed(3) +
      ' ' +
      y +
      ' Td <' +
      hex +
      '> Tj ET\n'
    );
  }

  // Pembaruan inkremental mempertahankan gambar asli, logo, garis, dan ukuran halaman.
  // Tabel objek hanya berlaku untuk PDF yang sidik berkasnya cocok.
  // Format hanya untuk cetak, termasuk nama keluarga dan nama bersambung.
  // Menyesuaikan kapitalisasi nama pada sertifikat.
  function namaCetak_(nilai) {
    return bersihkanTeksSertifikat_(nilai)
      .toLowerCase()
      .replace(
        /(^|[\s.'-])([a-zà-öø-ÿ])/g,
        (_, pemisah, huruf) => pemisah + huruf.toUpperCase()
      );
  }

  // Menyusun isi PDF sertifikat dari templat dan data peserta.
  function buatPdfSertifikat_(original, f, code) {
    // Gunakan bagian kosong template untuk menutup baris lama.
    // Tulis label sebagai teks PDF agar ukuran huruf tepat 16 pt.
    // Menyiapkan nilai area dari box, dx, dy.
    const area = (box, dx, dy) =>
      'q ' +
      box +
      ' re W n 842.1053 0 0 595.3684 ' +
      dx +
      ' ' +
      dy +
      ' cm /Img1 Do Q\n';
    const layout =
      area('300 292 242 28', 220, 0) +
      teksPdfSertifikat_('Diserahkan kepada:', 421.05, 281, 18, 242) +
      area('105 92 172 26', 0, -31);
    const content =
      layout +
      'q\n' +
      teksPdfSertifikat_(namaCetak_(f.name), 421.05, 243, 33, 423) +
      teksPdfSertifikat_(f.date, 403, 139.6, 17, 205, 'left') +
      teksPdfSertifikat_('Hesty & Amin', 190.5, 96, 22, 164) +
      teksPdfSertifikat_(namaCetak_(f.coach), 643, 96, 22, 164) +
      teksPdfSertifikat_(
        'Nomor Sertifikat : ' + code,
        421.05,
        313,
        16,
        265,
        'center',
        '0.02 0.16 0.42'
      ) +
      'Q\n';
    let tail = '\n';
    const offsets = {};
    // Memperbarui tail saat memproses object.
    function object(id, body) {
      offsets[id] = original.length + tail.length;
      tail += id + ' 0 obj\n' + body + '\nendobj\n';
    }
    object(
      4,
      '<< /Type /Page /Parent 5 0 R /MediaBox [0 0 842.1053 595.3684] /Resources << /XObject << /Img1 7 0 R >> /Font << /Cert 14 0 R >> >> /Contents [8 0 R 15 0 R] >>'
    );
    object(
      14,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
    );
    object(
      15,
      '<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream'
    );
    const start = original.length + tail.length;
    // Menyiapkan nilai ref dari id.
    const ref = (id) => String(offsets[id]).padStart(10, '0') + ' 00000 n \n';
    tail +=
      'xref\n4 1\n' +
      ref(4) +
      '14 2\n' +
      ref(14) +
      ref(15) +
      'trailer\n<< /Size 16 /Root 1 0 R /Prev 286326 >>\nstartxref\n' +
      start +
      '\n%%EOF\n';
    return Array.from(original).concat(Array.from(tail, (c) => c.charCodeAt(0)));
  }

  // Dipanggil dari getCertificate_ setelah pengecekan kelulusan.
  // Gunakan kunci transaksi fitApi yang sama agar dua permintaan tidak mengambil nomor sama.

  require_(
    result && result.r[3] === 'OK' && result.r[4] && norm_(result.r[0]) === norm_(id),
    'Lulus kuis terlebih dahulu.'
  );
  // Isi FOLDER_SERTIFIKAT hanya bila memakai folder privat terpisah.
  const target = String(
    PropertiesService.getScriptProperties().getProperty('FOLDER_SERTIFIKAT') || ''
  ).trim();
  // Menentukan folder penyimpanan sertifikat.
  function tujuan_() {
    return folderSertifikatProyek_();
  }
  // Memeriksa kesesuaian berkas dengan data arsip.
  function arsipValid_(file) {
    const parent = file.getParents().next().getId();
    return target && parent === target
      ? tujuan_().getId() === parent
      : parent === folderDashboard_().getId();
  }
  const lock = LockService.getScriptLock();
  const own = !lock.hasLock();
  if (own) lock.waitLock(20000);
  try {
    const book = tabelDashboard_('PROGRAM').getParent();
    const headers = [
      'Kode hasil',
      'User ID',
      'No Sertifikat',
      'Nama File',
      'File ID',
      'Tgl Selesai',
      'Nama Peserta',
      'Coach',
      'Dibuat'
    ];
    let tab = book.getSheetByName('SERTIFIKAT');
    if (!tab) {
      require_(!bacaSaja, 'Register belum ada.');
      tab = book.insertSheet('SERTIFIKAT');
      tab.appendRow(headers);
      tab.setFrozenRows(1);
    }
    const [head, ...all] = tab.getDataRange().getDisplayValues();
    require_(
      headers.every((h, i) => head[i] === h),
      'Periksa kolom SERTIFIKAT.'
    );
    const key = String(result.r[4]);
    const matches = all.filter((r) => r[0] === key);
    require_(matches.length <= 1, 'Kode hasil ganda.');
    const old = matches[0];
    // Menyusun respons untuk pemanggil.
    const response = (file, code, filename) => ({
      url: file.getUrl(),
      pdf: Utilities.base64Encode(file.getBlob().getBytes()),
      code,
      filename
    });
    if (old) {
      require_(old[1] === id && old[2] && old[3], 'Periksa pemilik sertifikat.');
      if (old[4]) {
        const saved = DriveApp.getFileById(old[4]);
        if (!saved.isTrashed()) {
          require_(
            saved.getMimeType() === 'application/pdf' &&
              saved.getName() === old[3] &&
              arsipValid_(saved),
            'Periksa arsip sertifikat.'
          );
          return response(saved, old[2], old[3]);
        }
      }
    }
    require_(!bacaSaja, 'Arsip tidak ditemukan atau berada di sampah.');
    const f = old ? { date: old[5], name: old[6], coach: old[7] } : dataSertifikat_(id, name);
    const code = old
      ? old[2]
      : nomorSertifikat_(f.slug, f.short, new Set(all.map((r) => r[2])));
    const filename = old ? old[3] : f.slug + '-' + code + '.pdf';
    const bytes = DriveApp.getFileById(idTemplatSertifikat_).getBlob().getBytes();
    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes)
      .map((v) => (v & 255).toString(16).padStart(2, '0'))
      .join('');
    require_(digest === hashTemplatSertifikat_, 'Template sertifikat berubah. Periksa file asli.');
    const blob = Utilities.newBlob(
      buatPdfSertifikat_(bytes, f, code),
      'application/pdf',
      filename
    );
    const folder = tujuan_();
    const row = old ? all.indexOf(old) + 2 : all.length + 2;
    if (!old) {
      // Menyiapkan nilai safe dari v.
      const safe = (v) => (/^[=+@-]/.test(v) ? "'" + v : v);
      tab
        .getRange(row, 1, 1, 8)
        .setNumberFormat('@')
        .setValues([
          [key, id, code, filename, '', f.date, safe(f.name), safe(f.coach)]
        ]);
      tab.getRange(row, 9).setValue(new Date());
      SpreadsheetApp.flush();
    }
    const file = folder.createFile(blob);
    tab.getRange(row, 5).setValue(file.getId());
    SpreadsheetApp.flush();
    return response(file, code, filename);
  } finally {
    if (own) lock.releaseLock();
  }
}

// Jalankan dari editor. Fungsi ini tidak mengubah file maupun data.
// Memeriksa nomor dan lokasi sertifikat uji tanpa mengubah data.
function periksaArsipSertifikat() {
  const id = 'r32.amintest';
  const rows = sheet_('HASIL_QUIZ').getDataRange().getValues().slice(1);
  const r = rows.find((row) => norm_(row[0]) === id && row[3] === 'OK');
  require_(r && r[4], 'Hasil lulus amintest tidak ditemukan.');
  const dir = folderSertifikatProyek_();
  const data = bacaArsipKuis_({ r }, id);
  require_(
    data.code === 'ABD221226-128' && data.pdf.startsWith('JVBER'),
    'Periksa nomor dan PDF.'
  );
  const files = dir.getFilesByName(data.filename);
  require_(
    files.hasNext() && files.next().getUrl() === data.url && !files.hasNext(),
    'Lokasi atau jumlah file tidak sesuai.'
  );
  console.log('Arsip OK. Satu PDF di SERTIFIKAT, nomor ' + data.code);
}
