// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 09 / 15     Kebugaran.gs
 * Rumus yang dipakai untuk sembilan hasil evaluasi
 *
 *   hitungParameter
 *   calculateBBIdeal
 *   calculateIMT
 *   calculateLemakTubuh
 *   calculateLemakPerut
 *   calculateMassaOtot
 *   calculateBMR
 *   calculateKalori
 *   calculateProtein
 *   calculateSkor
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Menggabungkan hasil perhitungan tracking dalam urutan kolom yang digunakan portal.
 * Masukan: data berisi hasil pengukuran dan profil peserta.
 * Hasil: Berat ideal, IMT, lemak tubuh, lingkar perut, massa otot, BMR, kalori, protein dan
 *   skor.
 */
// Menghitung parameter.
function hitungParameter(data) {
  const bbIdeal = calculateBBIdeal(data.mTinggiBadan, data.mUmur);
  const imt = calculateIMT(data.mBeratBadan, data.mTinggiBadan);
  const lemakTubuh = calculateLemakTubuh(
    data.mBeratBadan,
    data.mTinggiBadan,
    data.mUmur,
    data.mJenisKelamin
  );
  const lemakPerut = calculateLemakPerut(data.mLingkarPerut);
  const massaOtot = calculateMassaOtot(data.mJenisKelamin, data.mBeratBadan);
  const bmr = calculateBMR(
    data.mBeratBadan,
    data.mTinggiBadan,
    data.mUmur,
    data.mJenisKelamin
  );
  const kalori = calculateKalori(bmr, data.mAktivitasFisik);
  const protein = calculateProtein(
    data.mBeratBadan,
    data.mJenisKelamin,
    data.mAktivitasFisik
  );
  const skor = calculateSkor(imt, lemakTubuh, lemakPerut, data.mJenisKelamin);
  return [bbIdeal, imt, lemakTubuh, lemakPerut, massaOtot, bmr, kalori, protein, skor];
}

/**
 * Menghitung berat ideal mengikuti rumus aplikasi.
 * Masukan: tinggi dalam cm dan umur dalam tahun.
 * Hasil: Berat dalam kg.
 */
// Menghitung bbideal.
function calculateBBIdeal(tinggi, umur) {
  if (umur >= 40) {
    return Number((tinggi - 100).toFixed(1));
  } else {
    return Number(((tinggi - 100) * 0.9).toFixed(1));
  }
}

/**
 * Mengubah tinggi ke meter sebelum menghitung IMT.
 * Masukan: berat dalam kg dan tinggi dalam cm.
 * Hasil: Teks IMT dengan satu desimal.
 */
// Menghitung indeks massa tubuh dari berat dan tinggi badan.
function calculateIMT(berat, tinggi) {
  const tinggiMeter = tinggi / 100;
  return (berat / (tinggiMeter * tinggiMeter)).toFixed(1);
}

/**
 * Menggunakan IMT dan umur untuk estimasi lemak tubuh.
 * Masukan: berat dalam kg, tinggi dalam cm, umur dan jenkel.
 * Hasil: Estimasi persentase sesuai rumus lama.
 */
// Menghitung lemak tubuh.
function calculateLemakTubuh(berat, tinggi, umur, jenkel) {
  const tinggiMeter = tinggi / 100;
  const imt = berat / (tinggiMeter * tinggiMeter);
  let lemakTubuh;
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  if (jenkel === 'Pria') {
    lemakTubuh = (1.2 * imt + 0.23 * umur - 10.8 - 5.4).toFixed(0);
  } else {
    // Asumsi Wanita jika bukan Pria
    lemakTubuh = (1.2 * imt + 0.23 * umur - 5.4 - 2).toFixed(0);
  }
  return lemakTubuh;
}

/**
 * Mengubah input lingkar perut menjadi angka.
 * Masukan: lingkarPerut dalam cm.
 * Hasil: Lingkar perut dalam cm, bukan persentase lemak.
 */
// Menghitung lemak perut.
function calculateLemakPerut(lingkarPerut) {
  return parseFloat(lingkarPerut);
}

/**
 * Menghitung estimasi massa otot sesuai rumus aplikasi.
 * Masukan: jenkel adalah jenis kelamin dan beratBadan dalam kg.
 * Hasil: Estimasi massa otot.
 */
// Menghitung massa otot.
function calculateMassaOtot(jenkel, beratBadan) {
  beratBadan = Number(beratBadan);
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  if (jenkel === 'Pria') {
    var massaOtot = (0.8 * beratBadan).toFixed(0);
  } else {
    // Asumsi Wanita jika bukan Pria
    var massaOtot = (0.7 * beratBadan).toFixed(0);
  }
  return massaOtot;
}

/**
 * Menghitung kebutuhan energi basal sesuai rumus yang sudah digunakan.
 * Masukan: berat dalam kg, tinggi dalam cm, umur dan jenkel.
 * Hasil: Nilai BMR.
 */
// Menghitung BMR.
function calculateBMR(berat, tinggi, umur, jenkel) {
  if (jenkel === 'Pria') {
    //return (88.362 + (13.397 * berat) + (4.799 * tinggi) - (5.677 * umur)).toFixed(0);
    var bmr = (88.362 + 13.397 * berat + 4.799 * tinggi - 5.677 * umur).toFixed(0);
  } else {
    //return (447.593 + (9.247 * berat) + (3.098 * tinggi) - (4.330 * umur)).toFixed(0);
    var bmr = (447.593 + 9.247 * berat + 3.098 * tinggi - 4.33 * umur).toFixed(0);
  }
  return bmr;
}

/**
 * Menyesuaikan energi basal dengan tingkat aktivitas.
 * Masukan: bmr dan aktivitas sesuai daftar LEVELS.
 * Hasil: Estimasi kalori harian.
 */
// Menghitung kalori.
function calculateKalori(bmr, aktivitas) {
  const faktor = {
    'Sedikit/Tidak Olahraga': 1.2,
    'Olahraga ringan 1-3 hari/minggu': 1.375,
    'Olahraga moderat 3-5 hari/minggu': 1.55,
    'Olahraga berat 6-7 hari per minggu': 1.725,
    'Olahraga sangat aktif + Kegiatan fisik': 1.9
  };
  var kalori = (bmr * (faktor[aktivitas] || 1.2)).toFixed(0);
  return kalori;
}

/**
 * Menentukan nilai protein sesuai faktor yang digunakan aplikasi.
 * Masukan: berat dalam kg, jenkel dan aktifitas.
 * Hasil: Estimasi protein harian.
 */
// Menghitung protein.
function calculateProtein(berat, jenkel, aktifitas) {
  const faktorProtein = {
    'Sedikit/Tidak Olahraga': jenkel === 'Pria' ? 1.0 : 0.8,
    'Olahraga ringan 1-3 hari/minggu': jenkel === 'Pria' ? 1.2 : 1.0,
    'Olahraga moderat 3-5 hari/minggu': jenkel === 'Pria' ? 1.4 : 1.2,
    'Olahraga berat 6-7 hari per minggu': jenkel === 'Pria' ? 1.6 : 1.4,
    'Olahraga sangat aktif + Kegiatan fisik': jenkel === 'Pria' ? 2.0 : 1.8
  };
  var protein = (berat * (faktorProtein[aktifitas] || 1.2)).toFixed(0);
  return protein;
}

/**
 * Menjumlahkan skor dari tiga parameter.
 * Masukan: imt, lemakTubuh, lemakPerut dan jenkel.
 * Hasil: Jumlah skor untuk hasil tracking.
 */
// Menghitung skor.
function calculateSkor(imt, lemakTubuh, lemakPerut, jenkel) {
  // Inisialisasi skor awal
  let skorIMT = 0;
  let skorLemakTubuh = 0;
  let skorLemakPerut = 0;

  // 1. Perhitungan skor IMT
  // Jika IMT = 18.5 sampai 24.9, maka skorIMT = 1, jika tidak skorIMT = 0
  if (imt >= 18.5 && imt <= 24.9) {
    skorIMT = 1;
  } else {
    skorIMT = 0;
  }

  // 2. Perhitungan skor lemak tubuh
  // Pastikan jenis kelamin dalam format yang konsisten
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  if (jenkel === 'Pria') {
    // Jika jenkel="pria" dan lemakTubuh = 10 sampai 20, maka skorLemakTubuh = 1
    if (lemakTubuh >= 10 && lemakTubuh <= 20) {
      skorLemakTubuh = 1;
    } else {
      skorLemakTubuh = 0;
    }
  } else if (jenkel === 'Wanita') {
    // Jika jenkel="wanita" dan lemakTubuh = 18 sampai 28, maka skorLemakTubuh = 1
    if (lemakTubuh >= 18 && lemakTubuh <= 28) {
      skorLemakTubuh = 1;
    } else {
      skorLemakTubuh = 0;
    }
  }

  // 3. Perhitungan skor lemak perut
  if (jenkel === 'Pria') {
    // Jika jenkel="pria" dan lemakPerut < 90, maka skorLemakPerut = 1
    if (lemakPerut < 90) {
      skorLemakPerut = 1;
    } else {
      skorLemakPerut = 0;
    }
  } else if (jenkel === 'Wanita') {
    // Jika jenkel="wanita" dan lemakPerut < 80, maka skorLemakPerut = 1
    if (lemakPerut < 80) {
      skorLemakPerut = 1;
    } else {
      skorLemakPerut = 0;
    }
  }

  // Rumus skor = skorIMT + skorLemakTubuh + skorLemakPerut
  const skor = skorIMT + skorLemakTubuh + skorLemakPerut;
  return skor;
}
