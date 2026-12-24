// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*******************************************************
/*               DEKLARASI GLOBAL                      *
/*******************************************************/
const DB_PROGRAM = '12PzCrNdv_0Xxa4a8RBBv4d005hXmYFY5DjqxGl3QbE8';
const ssProgram = SpreadsheetApp.openById(DB_PROGRAM);
const shProgram = ssProgram.getSheetByName('PROGRAM');
const shDataKonsumen = ssProgram.getSheetByName('DATAKONSUMEN');

const DB_USER = '1oNOSh0L9HkXDpEXGMAZOVRMw7crMGWbuOKUu7f4sSqY';
const ssUser = SpreadsheetApp.openById(DB_USER);
const shTabelUser = ssUser.getSheetByName('TabelUser');

const folderDATAIMAGE = DriveApp.getFolderById("1luBfilKzCmyUBeOD14qcfqpDmPvnMcV_");

/*  KONSTANTA UNTUK FITUR QUIZ & SERTIFIKAT */
const DB_QUIZ = '1xUWdAJVuJnoRQ07k_Ch4zapZruhM4Q3B7ZBCP-Bi2Mw';
let ssQuiz = null,
  shQuiz = null;
try {
  ssQuiz = SpreadsheetApp.openById(DB_QUIZ);
  shQuiz = ssQuiz.getSheetByName('QUIZ');
} catch (e) {
  ssQuiz = null;
  shQuiz = null;
}

const FOLDER_SERTIFIKAT_ID = '1oTHHZBjgqcC0zSGrMdwC90BuNmZ3qUJB';
let folderSERTIFIKAT = null;
try {
  folderSERTIFIKAT = DriveApp.getFolderById(FOLDER_SERTIFIKAT_ID);
} catch (e) {
  folderSERTIFIKAT = null;
}

/****************************************
/* Fungsi untuk mengambil data di sheet *
/****************************************/
// Menangani permintaan HTTP GET yang masuk ke aplikasi web.
function doGet(e) {
  const action = e.parameter.action;
  const callback = e.parameter.callback;

  if (action === "test") {
    return createJSONPResponse(callback, {
      status: "success",
      message: "Service is working!"
    });
  }

  if (action === "checkLogin") {
    return checkLogin(e.parameter);
  }

  if (action === "getUserProgress") {
    return getUserProgress(e.parameter);
  }

  if (action === "getLastProgress") {
    return getLastProgress(e.parameter);
  }

  if (action === "getUserCompleteProgress") {
    return getUserCompleteProgress(e.parameter);
  }

  if (action === "getDashboardData") {
    return getDashboardData(e.parameter);
  }

  if (action === "getAdminDashboardData") {
    return getAdminDashboardData(e.parameter);
  }

  // PERKENALAN 
  if (action === 'updatePerkenalan') {
    return updatePerkenalan(e.parameter);
  }

  // MATERI 
  if (action === 'updateMateri') {
    return updateMateri(e.parameter);
  }

  // MEAL PLAN UPLOAD IMAGE 
  if (action === 'uploadMealPlan') {
    return uploadMealPlan(e.parameter);
  }

  // MEAL PLAN SIMPAN PER ITEM 
  if (action === 'updateMealItem') {
    return updateMealItem(e.parameter);
  }

  // MEAL PLAN SELESAI 
  if (action === 'updateMealPlan') {
    return updateMealPlan(e.parameter);
  }

  // WORKOUT SIMPAN DATA 
  if (action === 'updateWorkout') {
    return updateWorkout(e.parameter);
  }

  // WORKOUT SELESAI 
  if (action === 'completeWorkout') {
    return completeWorkout(e.parameter);
  }

  // WATER SIMPAN DATA 
  if (action === 'updateWater') {
    return updateWater(e.parameter);
  }

  // WATER SELESAI 
  if (action === 'completeWater') {
    return completeWater(e.parameter);
  }

  // ISTIRAHAT SIMPAN DATA 
  if (action === 'updateIstirahat') {
    return updateIstirahat(e.parameter);
  }

  // ISTIRAHAT SELESAI 
  if (action === 'completeIstirahat') {
    return completeIstirahat(e.parameter);
  }

  // TRACKING SIMPAN DATA 
  if (action === 'updateDataTracking') {
    return updateDataTracking(e.parameter);
  }

  // TRACKING SELESAI (HITUNG + SIMPAN HASIL) 
  if (action === 'completeDataTracking') {
    return completeDataTracking(e.parameter);
  }

  // KIRIM WA COACH 
  if (action === 'kirimWaCoach') {
    return kirimWaCoach(e.parameter);
  }

  // FOLLOW UP CRM
  if (action === 'getDataKonsumen') {
    return getDataKonsumen(e.parameter);
  }

  if (action === 'getSingleDataKonsumen') {
    return getSingleDataKonsumen(e.parameter);
  }

  if (action === 'getDataKonsumenByUserId') {
    return getDataKonsumenByUserId(e.parameter);
  }

  if (action === 'sendFollowUpWACRM') {
    return sendFollowUpWACRM(e.parameter);
  }

  // TANYA COACH SELESAI 
  if (action === 'completeTanyaCoach') {
    return completeTanyaCoach(e.parameter);
  }

  // SELESAI MODUL HARI 
  if (action === 'completeModul') {
    return completeModul(e.parameter);
  }

  // FITUR QUIZ DAN DOWNLOAD SERTIFIKAT
  if (action === 'getQuizQuestions') {
    return getQuizQuestions(e.parameter);
  }
  if (action === 'getUserForSertifikat') {
    return getUserForSertifikat(e.parameter);
  }
  if (action === 'prosesDownloadSertifikat') {
    return prosesDownloadSertifikat(e.parameter);
  }

  // FITUR TESTIMONI & FEEDBACK (TUKAR POINT)
  if (action === 'simpanTestimoniFeedback') {
    return simpanTestimoniFeedback(e.parameter);
  }
  if (action === 'getStatusTestimoni') {
    return getStatusTestimoni(e.parameter);
  }

  // FITUR PEMESANAN PRODUK BERATIDEAL (estihtoolsBeratideal.html)
  // Ambil level user (peserta/member), totalPoint (sum PROGRAM AZ), namaSponsor/hpSponsor
  // Kembalikan via JSONP (digunakan frontend jsEstihTools.js -> initPesananContext)
  if (action === 'getPesananContextByUserId') {
    return getPesananContextByUserId(e.parameter);
  }

  return createJSONPResponse(callback, {
    status: "error",
    message: "Action tidak dikenali"
  });
}

/*****************************************************
/* Fungsi untuk simpan data baru di sheet dan update *
/*****************************************************/
// Memproses data yang dikirim melalui HTTP POST.
function doPost(e) {
  try {
    const payload = parsePostPayload_(e);

    if (payload && payload.action) {
      if (payload.action === 'editDataKonsumen') {
        return editDataKonsumen(payload);
      }

      if (payload.action === 'deleteDataKonsumen') {
        return deleteDataKonsumen(payload);
      }

      return doGet({
        parameter: payload
      });
    }

    return doGet(e);
  } catch (error) {
    return responseJSON({
      status: 'error',
      message: error.toString()
    });
  }
}

/**********************************
/* Fungsi Login dan Get User Data *
/*********************************/
// Memeriksa identitas pengguna yang mencoba masuk.
function checkLogin(data) {
  const callback = data.callback;

  try {
    const userId = data.userId;
    const userPass = data.userPass;

    const values = shTabelUser.getDataRange().getValues();

    for (let i = 1; i < values.length; i++) {
      const sheetUserId = values[i][0]; // A: User ID
      const sheetuserName = values[i][1]; // B: Nama User
      const sheetuserHP = values[i][3]; // D: Telp User
      const sheetPass = values[i][4]; // E: Password
      const sheetLevel = values[i][5]; // F: Level

      if (
        sheetUserId &&
        sheetUserId.toString().toLowerCase() === userId.toLowerCase() &&
        sheetPass === userPass
      ) {
        // ✅ INI KUNCI UTAMA
        return createJSONPResponse(callback, {
          status: 'success',
          loggedIn: true,
          userId: sheetUserId,
          userName: sheetuserName, // 🔥 WAJIB ADA
          userHP: sheetuserHP,
          token: Utilities.getUuid(),
          level: sheetLevel || 'user'
        });
      }
    }

    return createJSONPResponse(callback, {
      status: 'error',
      message: 'User ID atau Password salah'
    });

  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

/************************************
 * Fungsi Untuk mengambil nilai data *
 ************************************/
// Mengambil kemajuan belajar pengguna.
function getUserProgress(data) {
  const callback = data.callback;
  try {
    const userId = data.userId;
    const hariKe = parseInt(data.hariKe) || 1;
    const values = shProgram.getDataRange().getValues();

    for (let i = 1; i < values.length; i++) {
      if (values[i][1] === userId && values[i][2] == hariKe) {
        return createJSONPResponse(callback, {
          materi: values[i][5] || '',
          sarapan: values[i][6] || '',
          linkSarapan: values[i][7] || '',
          cemilanPagi: values[i][8] || '',
          linkCemilanPagi: values[i][9] || '',
          makanSiang: values[i][10] || '',
          linkMakanSiang: values[i][11] || '',
          cemilanSore: values[i][12] || '',
          linkCemilanSore: values[i][13] || '',
          makanMalam: values[i][14] || '',
          linkMakanMalam: values[i][15] || '',
          mealPlan: values[i][16] || ''
        });
      }
    }
    return createJSONPResponse(callback, {});

  } catch (error) {
    return createJSONPResponse(callback, {
      error: error.toString()
    });
  }
}

/***************************
 * Fungsi Get Last Progress *
 ****************************/
// Mengambil terakhir progres.
function getLastProgress(data) {
  const callback = data.callback;

  try {
    const userId = data.userId;
    console.log('🔍 Cek progress untuk:', userId);
    const values = shProgram.getDataRange().getValues();

    let hasil = {
      success: true,
      perkenalan: false
    };

    // Inisialisasi semua field untuk hari 1-10
    for (let h = 1; h <= 10; h++) {
      hasil[`materiHari${h}`] = false;
      hasil[`mealplanHari${h}`] = false;
      hasil[`workoutHari${h}`] = false;
      hasil[`waterHari${h}`] = false;
      hasil[`istirahatHari${h}`] = false;
      hasil[`trackingHari${h}`] = false;
      hasil[`tanyaHari${h}`] = false;
      hasil[`selesaimodulHari${h}`] = false;
    }

    for (let i = 1; i < values.length; i++) {
      const rowUserId = values[i][1]; // Kolom B
      const hariKe = values[i][2]; // Kolom C
      const materi = values[i][5]; // Kolom F
      const mealplan = values[i][16]; // Kolom Q
      const workout = values[i][25]; // Kolom Z
      const water = values[i][27]; // Kolom AB
      const istirahat = values[i][30]; // Kolom AE
      const tracking = values[i][48]; // Kolom AW
      const tanya = values[i][49]; // Kolom AX
      const selesaimodul = values[i][50]; // Kolom AY

      if (rowUserId && rowUserId.toString().toLowerCase() === userId.toLowerCase()) {

        // PERKENALAN (hari 0)
        if (hariKe === 0 && materi === "OK") {
          hasil.perkenalan = true;
        }

        // Untuk hari 1-10
        if (hariKe >= 1 && hariKe <= 10) {
          if (materi === "OK") hasil[`materiHari${hariKe}`] = true;
          if (mealplan === "OK") hasil[`mealplanHari${hariKe}`] = true;
          if (workout === "OK") hasil[`workoutHari${hariKe}`] = true;
          if (water === "OK") hasil[`waterHari${hariKe}`] = true;
          if (istirahat === "OK") hasil[`istirahatHari${hariKe}`] = true;
          if (tracking === "OK") hasil[`trackingHari${hariKe}`] = true;
          if (tanya === "OK") hasil[`tanyaHari${hariKe}`] = true;
          if (selesaimodul === "OK") hasil[`selesaimodulHari${hariKe}`] = true;
        }
      }
    }

    console.log('📊 Hasil progress:', hasil);
    return createJSONPResponse(callback, hasil);

  } catch (error) {
    console.error('❌ Error:', error);
    return createJSONPResponse(callback, {
      success: false,
      error: error.toString()
    });
  }
}

/****************************************
 * Fungsi Perkenalan - Buka Kunci Modul *
 ****************************************/
// Memperbarui perkenalan.
function updatePerkenalan(data) {
  const callback = data.callback;

  try {
    const userId = data.userId;
    const userName = data.userName;

    // Cari row untuk user di hari 0 (perkenalan)
    const values = shProgram.getDataRange().getValues();
    let rowIndex = -1;

    for (let i = 1; i < values.length; i++) {
      if (values[i][1] === userId && values[i][2] == 0) {
        rowIndex = i + 1;
        break;
      }
    }

    const now = new Date();
    if (rowIndex !== -1) {
      // Update existing row
      shProgram.getRange(rowIndex, 1).setValue(now); // Kolom A: Tgl Aktifitas
      shProgram.getRange(rowIndex, 6).setValue("OK"); // Kolom F: Materi (perkenalan)

    } else {
      // Buat row baru untuk perkenalan (hari 0)
      const newRow = [
        now, // A : (1): Tgl Aktifitas
        userId, // B : (2): User ID
        0, // C : (3): Hari ke
        '', // D : (4): Target Program
        userName, // E : (5): Nama Konsumen
        "OK", // F : (6): Materi
        '', // G	 : (7): Sarapan
        '', // H	 : (8): Link Sarapan
        '', // I : (9): Cemilan Pagi
        '', // J	 : (10): Link CemilanPagi
        '', // K : (11): Makan Siang
        '', // L : (12): Link MakanSiang
        '', // M : (13): Cemilan Sore
        '', // N : (14): Link CemilanSore
        '', // O : (15): Makan Malam
        '', // P	 : (16): Link MakanMalam
        '', // Q : (17): Meal Plan              
        '', // R : (18): Kardio
        '', // S : (19): Link Kardio
        '', // T : (20): Durasi Start
        '', // U : (21): Durasi Stop
        '', // V : (22): Resisten
        '', // W : (23): Jumlah Set
        '', // X : (24): Jumlah Repetisi
        '', // Y : (25): Durasi Menit
        '', // Z : (26): Workout
        '', // AA : (27): Asupan Air
        '' // AB : (28): Water
      ];
      shProgram.appendRow(newRow);
    }

    return createJSONPResponse(callback, "OK");
  } catch (error) {
    return createJSONPResponse(callback, error.toString());
  }
}

/*******************************
 * Materi Video - Update Status *
 ********************************/
// Memperbarui materi.
function updateMateri(data) {
  const callback = data.callback;

  try {
    const userId = data.userId;
    const hariKe = parseInt(data.hariKe);

    if (!userId || !hariKe) {
      return createJSONPResponse(callback, {
        success: false,
        message: "Data tidak lengkap"
      });
    }

    // Ambil Nama User dari sheet "TabelUser" (KOLOM B)
    let namaKonsumen = "";
    const userData = shTabelUser.getDataRange().getValues();

    for (let i = 1; i < userData.length; i++) {
      if (userData[i][0] && userData[i][0].toString().trim().toLowerCase() === userId
        .toLowerCase()) {
        namaKonsumen = userData[i][1] || ""; // Kolom B (index 1) = Nama User
        console.log("✅ Nama ditemukan di TabelUser: " + namaKonsumen);
        break;
      }
    }

    // Ambil nama konsumen dari sheet "DATAKONSUMEN" berdasarkan nama
    let targetProgram = "";
    if (namaKonsumen) {
      const konsumenData = shDataKonsumen.getDataRange().getValues();
      let found = false;

      for (let i = 1; i < konsumenData.length; i++) {
        const namaDiSheet = konsumenData[i][4] || ""; // Kolom E (index 4) = Nama konsumen

        // Cek dengan case-insensitive dan trim whitespace
        if (namaDiSheet && namaDiSheet.toString().trim().toLowerCase() === namaKonsumen.trim()
          .toLowerCase()) {
          targetProgram = konsumenData[i][2] || ""; // Kolom C (index 2) = Program
          console.log("✅ Program ditemukan: " + targetProgram + " untuk nama: " +
          namaKonsumen);
          found = true;
          break;
        }
      }

      if (!found) {
        console.log("⚠️ Nama '" + namaKonsumen + "' tidak ditemukan di DATAKONSUMEN");

        // Coba cari dengan partial match jika tidak ketemu exact match
        for (let i = 1; i < konsumenData.length; i++) {
          const namaDiSheet = konsumenData[i][4] || "";
          if (namaDiSheet && namaKonsumen.toLowerCase().includes(namaDiSheet.toString()
              .toLowerCase()) ||
            namaDiSheet.toString().toLowerCase().includes(namaKonsumen.toLowerCase())) {
            targetProgram = konsumenData[i][2] || "";
            console.log("✅ Program ditemukan (partial match): " + targetProgram + " untuk: " +
              namaKonsumen);
            break;
          }
        }
      }
    } else {
      console.log("❌ Nama konsumen tidak ditemukan untuk userId: " + userId);
    }

    // Update atau Buat Baris di sheet program
    const programData = shProgram.getDataRange().getValues();
    let rowIndex = -1;

    for (let i = 1; i < programData.length; i++) {
      if (programData[i][1] && programData[i][1].toString().toLowerCase() === userId
        .toLowerCase() &&
        programData[i][2] == hariKe) {
        rowIndex = i + 1;
        console.log("✅ Data ditemukan di baris: " + rowIndex);
        break;
      }
    }

    const now = new Date();

    if (rowIndex !== -1) {
      // Update row yang ada
      if (targetProgram) {
        shProgram.getRange(rowIndex, 4).setValue(targetProgram); // Kolom D: Target Program
      }
      if (namaKonsumen) {
        shProgram.getRange(rowIndex, 5).setValue(namaKonsumen); // Kolom E: Nama Konsumen
      }
      shProgram.getRange(rowIndex, 6).setValue("OK"); // Kolom F: Materi
      shProgram.getRange(rowIndex, 1).setValue(now); // Kolom A: Tgl Aktifitas

      console.log("✅ Data diupdate: Program='" + targetProgram + "', Nama='" + namaKonsumen +
        "'");
    } else {
      // Buat row baru
      const newRow = [
        now, // A : (1): Tgl Aktifitas
        userId, // B : (2): User ID
        hariKe, // C : (3): Hari ke
        targetProgram, // D : (4): Target Program
        namaKonsumen, // E : (5): Nama Konsumen
        "OK", // F : (6): Materi
        '', // G	 : (7): Sarapan
        '', // H	 : (8): Link Sarapan
        '', // I : (9): Cemilan Pagi
        '', // J	 : (10): Link CemilanPagi
        '', // K : (11): Makan Siang
        '', // L : (12): Link MakanSiang
        '', // M : (13): Cemilan Sore
        '', // N : (14): Link CemilanSore
        '', // O : (15): Makan Malam
        '', // P	 : (16): Link MakanMalam
        '', // Q : (17): Meal Plan              
        '', // R : (18): Kardio
        '', // S : (19): Link Kardio
        '', // T : (20): Durasi Start
        '', // U : (21): Durasi Stop
        '', // V : (22): Resisten
        '', // W : (23): Jumlah Set
        '', // X : (24): Jumlah Repetisi
        '', // Y : (25): Durasi Menit
        '', // Z : (26): Workout
        '', // AA : (27): Asupan Air
        '' // AB : (28): Water
      ];
      shProgram.appendRow(newRow);
      console.log("✅ Row baru dibuat: Program='" + targetProgram + "', Nama='" + namaKonsumen +
        "'");
    }
    return createJSONPResponse(callback, "OK");

  } catch (error) {
    console.error("❌ Error updateMateri: " + error.toString());
    return createJSONPResponse(callback, {
      success: false,
      message: error.toString()
    });
  }
}

/****************************
 * Meal Plan Upload & Status *
 *****************************/
// Mengunggah dokumentasi makan peserta.
function uploadMealPlan(data) {
  const callback = data.callback;

  try {
    const sheet = shProgram;
    const userId = data.userId;
    const userName = data.userName;
    const hariKe = parseInt(data.hariKe);
    const mealType = data.mealType;
    // const fileData = data.fileData;
    const fileData = data.file || data.fileData;

    // Upload file ke Drive jika ada
    let fileUrl = "";
    if (fileData) {
      try {
        const fileName = `${userId}_MP${hariKe}${capitalizeFirst(mealType)}.jpg`;
        const blob = Utilities.newBlob(Utilities.base64Decode(fileData), "image/jpeg",
          fileName);
        const file = folderDATAIMAGE.createFile(blob);
        fileUrl = file.getUrl();
      } catch (fileError) {
        console.error("File upload error:", fileError);
        // Lanjut tanpa file URL
      }
    }

    // Mapping kolom berdasarkan meal type
    const mealMap = {
      'sarapan': {
        status: 7,
        link: 8
      },
      'cemilanPagi': {
        status: 9,
        link: 10
      },
      'makanSiang': {
        status: 11,
        link: 12
      },
      'cemilanSore': {
        status: 13,
        link: 14
      },
      'makanMalam': {
        status: 15,
        link: 16
      }
    };

    const mapping = mealMap[mealType];
    if (!mapping) {
      return createJSONPResponse(callback, {
        success: false,
        message: "Meal type tidak valid"
      });
    }

    // Cari atau buat row
    const values = sheet.getDataRange().getValues();
    let rowIndex = -1;

    for (let i = 1; i < values.length; i++) {
      if (values[i][1] === userId && values[i][2] == hariKe) {
        rowIndex = i + 1;
        break;
      }
    }

    const now = new Date();
    if (rowIndex !== -1) {
      // Update existing row
      sheet.getRange(rowIndex, mapping.status).setValue("OK");
      sheet.getRange(rowIndex, mapping.link).setValue(fileUrl);
      sheet.getRange(rowIndex, 1).setValue(now);
    } else {
      // Buat row baru
      const newRow = [
        now, // A : (1): Tgl Aktifitas
        userId, // B : (2): User ID
        hariKe, // C : (3): Hari ke
        '', // D : (4): Target Program
        userName, // E : (5): Nama Konsumen
        '', // F : (6): Materi
        '', // G	 : (7): Sarapan
        '', // H	 : (8): Link Sarapan
        '', // I : (9): Cemilan Pagi
        '', // J	 : (10): Link CemilanPagi
        '', // K : (11): Makan Siang
        '', // L : (12): Link MakanSiang
        '', // M : (13): Cemilan Sore
        '', // N : (14): Link CemilanSore
        '', // O : (15): Makan Malam
        '', // P	 : (16): Link MakanMalam
        '', // Q : (17): Meal Plan              
        '', // R : (18): Kardio
        '', // S : (19): Link Kardio
        '', // T : (20): Durasi Start
        '', // U : (21): Durasi Stop
        '', // V : (22): Resisten
        '', // W : (23): Jumlah Set
        '', // X : (24): Jumlah Repetisi
        '', // Y : (25): Durasi Menit
        '', // Z : (26): Workout
        '', // AA : (27): Asupan Air
        '' // AB : (28): Water
      ];

      // Set status dan link untuk meal type tertentu
      newRow[mapping.status - 1] = "OK";
      newRow[mapping.link - 1] = fileUrl;

      sheet.appendRow(newRow);
    }

    return createJSONPResponse(callback, {
      success: true,
      fileUrl: fileUrl,
      message: "Meal plan berhasil disimpan"
    });

  } catch (error) {
    return createJSONPResponse(callback, {
      success: false,
      message: error.toString()
    });
  }
}

/********************************
 * Fungsi Update Item Meal Plan *
 ********************************/
// Memperbarui makan barang.
function updateMealItem(data) {
  const callback = data.callback;

  try {
    const sheet = shProgram;
    const userId = data.userId;
    const hariKe = parseInt(data.hariKe);
    const mealType = data.mealType;

    const mealMap = {
      'sarapan': 7,
      'cemilanPagi': 9,
      'makanSiang': 11,
      'cemilanSore': 13,
      'makanMalam': 15
    };

    const colIndex = mealMap[mealType];
    if (!colIndex) return createJSONPResponse(callback, "Invalid meal type");

    const values = sheet.getDataRange().getValues();
    let rowIndex = -1;

    for (let i = 1; i < values.length; i++) {
      if (values[i][1] === userId && values[i][2] == hariKe) {
        rowIndex = i + 1;
        break;
      }
    }

    if (rowIndex !== -1) {
      sheet.getRange(rowIndex, colIndex).setValue("OK");
      sheet.getRange(rowIndex, 1).setValue(new Date());
    }

    return createJSONPResponse(callback, "OK");

  } catch (error) {
    return createJSONPResponse(callback, error.toString());
  }
}

/***************************
 * Fungsi Update Meal Plan *
 ***************************/
// Memperbarui catatan makan peserta.
function updateMealPlan(data) {
  const callback = data.callback;

  try {
    const sheet = shProgram;
    const userId = data.userId;
    // const userName = data.userName;
    const hariKe = parseInt(data.hariKe);

    const values = sheet.getDataRange().getValues();
    let rowIndex = -1;

    for (let i = 1; i < values.length; i++) {
      if (values[i][1] === userId && values[i][2] == hariKe) {
        rowIndex = i + 1;
        break;
      }
    }

    if (rowIndex !== -1) {
      sheet.getRange(rowIndex, 17).setValue("OK"); // Kolom Q: Meal Plan
      sheet.getRange(rowIndex, 1).setValue(new Date());
    }

    return createJSONPResponse(callback, "OK");

  } catch (error) {
    return createJSONPResponse(callback, error.toString());
  }
}

/****************************
 * WORKOUT - Upload & Status *
 *****************************/
// Memperbarui latihan.
function updateWorkout(param) {
  const callback = param.callback;
  try {
    const sheet = shProgram;
    const userId = param.userId;
    const userName = param.userName || "";
    const hariKe = parseInt(param.hariKe, 10);
    const workoutData = JSON.parse(param.workoutData || "{}");

    if (!userId || !hariKe) {
      throw new Error("Data workout tidak lengkap");
    }

    // UPLOAD FILE KARDIO (FIX NAMA FILE) 
    let kardioFileUrl = "";
    if (param.kardioFile) {
      const kardioType = workoutData.kardioType || "Kardio";
      const safeType = kardioType.replace(/\s+/g, '');
      const fileName = `${userId}_KA${hariKe}${safeType}.jpg`;

      const blob = Utilities.newBlob(
        Utilities.base64Decode(param.kardioFile),
        "image/jpeg",
        fileName
      );

      const file = folderDATAIMAGE.createFile(blob);
      kardioFileUrl = file.getUrl();
    }

    // CARI ROW USER + HARI 
    const values = sheet.getDataRange().getValues();
    let rowIndex = -1;

    for (let i = 1; i < values.length; i++) {
      if (values[i][1] === userId && values[i][2] == hariKe) {
        rowIndex = i + 1;
        break;
      }
    }

    const now = new Date();

    // UPDATE / INSERT 
    if (rowIndex !== -1) {
      sheet.getRange(rowIndex, 1).setValue(now);
      sheet.getRange(rowIndex, 18).setValue(workoutData.kardioType || "");
      sheet.getRange(rowIndex, 19).setValue(kardioFileUrl || "");
      sheet.getRange(rowIndex, 20).setValue(workoutData.startTime || "");
      sheet.getRange(rowIndex, 21).setValue(workoutData.stopTime || "");
      sheet.getRange(rowIndex, 22).setValue(workoutData.resistenExercises || "");
      sheet.getRange(rowIndex, 23).setValue(workoutData.totalSet || 0);
      sheet.getRange(rowIndex, 24).setValue(workoutData.totalReps || 0);
      sheet.getRange(rowIndex, 25).setValue(workoutData.totalMinutes || 0);
    } else {
      sheet.appendRow([
        now, userId, hariKe, "", userName,
        "", "", "", "", "", "", "", "", "", "", "", "",
        workoutData.kardioType || "",
        kardioFileUrl || "",
        workoutData.startTime || "",
        workoutData.stopTime || "",
        workoutData.resistenExercises || "",
        workoutData.totalSet || 0,
        workoutData.totalReps || 0,
        workoutData.totalMinutes || 0,
        "", "", ""
      ]);
    }

    return createJSONPResponse(callback, {
      success: true,
      kardioFileUrl: kardioFileUrl
    });

  } catch (error) {
    return createJSONPResponse(callback, {
      success: false,
      message: error.toString()
    });
  }
}

/************************
 * Komplit Data Workout *
 ************************/
// Menandai selesai untuk latihan.
function completeWorkout(data) {
  const callback = data.callback;
  const userId = data.userId;
  const hariKe = parseInt(data.hariKe, 10);

  if (!userId || !hariKe) {
    const err = {
      success: false,
      message: "Data tidak lengkap"
    };
    return createJSONPResponse(callback, err);
  }

  const row = findOrCreateProgramRow(userId, hariKe);

  // Kolom Z = status workout
  shProgram.getRange(row, 26).setValue("OK");
  shProgram.getRange(row, 1).setValue(new Date());

  const result = {
    success: true,
    message: "Workout sudah selesai"
  };

  return createJSONPResponse(callback, result);
}

/*************************
 * Simpan Waktu Istirahat *
 **************************/
// Memperbarui istirahat.
function updateIstirahat(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = param.hariKe;
  const jamMulai = param.jamMulai;
  const kualitas = param.kualitas;

  if (!userId || !hariKe || !jamMulai || !kualitas) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  shProgram.getRange(row, 29).setValue(jamMulai); // AC 
  shProgram.getRange(row, 30).setValue(kualitas); // AD 
  return createJSONPResponse(callback, {
    success: true
  });
}

/********************
 * Selesai Istirahat *
 *********************/
// Menandai selesai untuk istirahat.
function completeIstirahat(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = param.hariKe;

  if (!userId || !hariKe) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  shProgram.getRange(row, 31).setValue("OK"); // Kolom 31 "AE"  
  return createJSONPResponse(callback, {
    success: true
  });
}

/************************
 * Simpan Water Reminder *
 ************************/
// Memperbarui konsumsi air.
function updateWater(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = param.hariKe;
  const asupanAir = param.asupanAir;

  if (!userId || !hariKe || !asupanAir) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  shProgram.getRange(row, 27).setValue(asupanAir); // Kolom 27 "AA" 
  return createJSONPResponse(callback, {
    success: true
  });
}

/************************
 * Simpan Water Reminder *
 *************************/
// Menandai selesai untuk konsumsi air.
function completeWater(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = param.hariKe;

  if (!userId || !hariKe) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  shProgram.getRange(row, 28).setValue("OK"); // Kolom 28 "AB" 
  return createJSONPResponse(callback, {
    success: true
  });
}

/***********************
 * Simpan Data Tracking *
 ************************/
// Memperbarui data pemantauan.
function updateDataTracking(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = parseInt(param.hariKe);
  const jenisKelamin = param.jenisKelamin;
  const usia = param.usia;
  const tinggiBadan = param.tinggiBadan;
  const beratBadan = param.beratBadan;
  const lingkarPerut = param.lingkarPerut;
  const aktivitasFisik = param.aktivitasFisik;

  if (!userId || !hariKe) {
    return createJSONPResponse(callback, {
      success: false,
      message: "Data tidak lengkap"
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  shProgram.getRange(row, 32).setValue(jenisKelamin); // AF 
  shProgram.getRange(row, 33).setValue(usia); // AG 
  shProgram.getRange(row, 34).setValue(tinggiBadan); // AH 
  shProgram.getRange(row, 35).setValue(beratBadan); // AI 
  shProgram.getRange(row, 36).setValue(lingkarPerut); // AJ 
  shProgram.getRange(row, 37).setValue(aktivitasFisik); // AK 
  shProgram.getRange(row, 1).setValue(new Date()); // Update timestamp 
  return createJSONPResponse(callback, {
    success: true,
    message: "OK"
  });
}

/************************
 * Selesai Data Tracking *
 *************************/
// Menandai selesai untuk data pemantauan.
function completeDataTracking(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = parseInt(param.hariKe, 10);

  if (!userId || !hariKe) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  // Ambil Data Input (AF–AK) 
  const jenisKelamin = shProgram.getRange(row, 32).getValue(); // AF 
  const usia = shProgram.getRange(row, 33).getValue(); // AG 
  const tinggiBadan = shProgram.getRange(row, 34).getValue(); // AH 
  const beratBadan = shProgram.getRange(row, 35).getValue(); // AI 
  const lingkarPerut = shProgram.getRange(row, 36).getValue(); // AJ 
  const aktivitasFisik = shProgram.getRange(row, 37).getValue(); // AK 

  if (!jenisKelamin || !usia || !tinggiBadan || !beratBadan || !lingkarPerut || !
    aktivitasFisik) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  // Jalankan rumus 
  const hasil = hitungParameter({
    mJenisKelamin: jenisKelamin,
    mUmur: Number(usia),
    mTinggiBadan: Number(tinggiBadan),
    mBeratBadan: Number(beratBadan),
    mLingkarPerut: Number(lingkarPerut),
    mAktivitasFisik: aktivitasFisik
  });

  const bbIdeal = hasil[0];
  const imt = hasil[1];
  const lemakTubuh = hasil[2];
  const lemakPerut = hasil[3];
  const massaOtot = hasil[4];
  const bmr = hasil[5];
  const kalori = hasil[6];
  const protein = hasil[7];
  const skor = hasil[8];

  // Tentukan kesimpulan 
  let kesimpulan = '';
  let rekomendasi = '';
  // Jadi maksimal skor = 3, dikeranakan Data tracking hanya ada di Hari ke 1, 5 dan 10
  if (skor >= 3) {
    kesimpulan = 'Kondisi sangat baik';
    rekomendasi = 'Pertahankan pola hidup sehat';
  } else if (skor >= 2) {
    kesimpulan = 'Cukup baik';
    rekomendasi = 'Tingkatkan konsistensi olahraga';
  } else {
    kesimpulan = 'Perlu perbaikan';
    rekomendasi = 'Perbaiki pola makan dan aktivitas fisik';
  }

  // Simpan hasil ke Sheet (AL–AV) 
  shProgram.getRange(row, 38).setValue(bbIdeal); // AL 
  shProgram.getRange(row, 39).setValue(imt); // AM 
  shProgram.getRange(row, 40).setValue(lemakTubuh); // AN 
  shProgram.getRange(row, 41).setValue(lemakPerut); // AO 
  shProgram.getRange(row, 42).setValue(massaOtot); // AP 
  shProgram.getRange(row, 43).setValue(bmr); // AQ 
  shProgram.getRange(row, 44).setValue(kalori); // AR 
  shProgram.getRange(row, 45).setValue(protein); // AS 
  shProgram.getRange(row, 46).setValue(skor); // AT 
  shProgram.getRange(row, 47).setValue(kesimpulan); // AU 
  shProgram.getRange(row, 48).setValue(rekomendasi); // AV 

  // Tandai selesai di kolom AW 
  shProgram.getRange(row, 49).setValue("OK");

  return createJSONPResponse(callback, {
    success: true
  });
}

/**********************
 * Selesai Tanya Coach *
 **********************/
// Menandai selesai untuk tanya coach.
function completeTanyaCoach(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = parseInt(param.hariKe, 10);

  if (!userId || !hariKe) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  // Tandai selesai di kolom AX  
  shProgram.getRange(row, 50).setValue("OK");
  shProgram.getRange(row, 1).setValue(new Date());
  return createJSONPResponse(callback, {
    success: true
  });
}

/***********************
 * Selesai Modul Hari Ke
 ************************/
// Menandai selesai untuk modul.
function completeModul(param) {
  const callback = param.callback;
  const userId = param.userId;
  const hariKe = parseInt(param.hariKe, 10);
  if (!userId || !hariKe) {
    return createJSONPResponse(callback, {
      success: false
    });
  }

  const row = findOrCreateProgramRow(userId, hariKe);
  // Ambil status aktivitas 
  const mealPlan = shProgram.getRange(row, 17).getValue(); // Q 
  const workout = shProgram.getRange(row, 26).getValue(); // Z 
  const water = shProgram.getRange(row, 28).getValue(); // AB 
  const istirahat = shProgram.getRange(row, 31).getValue(); // AE 

  // Hitung point 
  let totalPoint = 0;
  if (mealPlan === "OK") totalPoint += 15;
  if (workout === "OK") totalPoint += 15;
  if (water === "OK") totalPoint += 5;
  if (istirahat === "OK") totalPoint += 15;

  // 🔥 PERBAIKAN: Pastikan point yang dihitung adalah 50 (maksimum per hari)
  // jika semua aktivitas selesai, totalPoint = 15+15+5+15 = 50

  // 🔥 PERBAIKAN: Simpan status selesai modul DAN point
  shProgram.getRange(row, 51).setValue("OK"); // AY - Selesai Modul
  shProgram.getRange(row, 52).setValue(totalPoint); // AZ - Total Point
  shProgram.getRange(row, 1).setValue(new Date()); // A - Timestamp

  // 🔥 PERBAIKAN: Setelah menyimpan point, hitung total point dari semua modul
  // Ini akan dihitung ulang oleh getDashboardData
  // Tapi kita perlu memastikan data di kolom AZ terisi dengan benar

  return createJSONPResponse(callback, {
    success: true,
    totalPoint: totalPoint
  });
}

/***********************
 * Kirim Pesan WA Coach *
 ************************/
// Mengirim wa coach.
function kirimWaCoach(param) {
  const callback = param.callback;
  const TokenFonnte = "NPUQeEn4zATP628wK7au"; // 6281149908600 Admin Send 
  const url = "https://api.fonnte.com/send";
  const pesan = param.pesan
  const tanggal = Utilities.formatDate(new Date(), Session.getScriptTimeZone(),
  "dd MMMM yyyy");
  const noWaKonsumen = "62" + String(param.noKonsumen || param.noWaKonsumen).replace(/^0+/,
  "");
  const noWaCoach = "62" + String(param.noCoach || param.noWaCoach).replace(/^0+/, "");

  const optionsKonsumen = {
    method: "post",
    headers: {
      "Authorization": TokenFonnte
    },
    payload: {
      target: noWaKonsumen,
      message: "*Notif Pertanyaan Anda*\n" + pesan
    }
  };

  const optionsCoach = {
    method: "post",
    headers: {
      "Authorization": TokenFonnte
    },
    payload: {
      target: noWaCoach,
      message: pesan
    }
  };

  try {
    UrlFetchApp.fetch(url, optionsKonsumen);
    console.log("Pesan WA terkirim ke konsumen:", noWaKonsumen);
    UrlFetchApp.fetch(url, optionsCoach);
    console.log("Pesan WA terkirim ke coach:", noWaCoach);
    return createJSONPResponse(callback, {
      success: true
    });
  } catch (error) {
    console.error("Gagal kirim WA ke konsumen:", error);
    console.error("Gagal kirim WA ke Coach:", error);
    return createJSONPResponse(callback, {
      success: false,
      error: error.toString()
    });
  }
}

/*******************************
 * Fungsi Get Complete Progress *
 ********************************/
// Mengambil pengguna lengkap progres.
function getUserCompleteProgress(data) {
  const callback = data.callback;
  try {
    const userId = data.userId;
    const hariKe = parseInt(data.hariKe) || 1;
    const values = shProgram.getDataRange().getValues();

    // 🔑 Ambil Nomor HP dari TabelUser
    let userHP = "";
    const userValues = shTabelUser.getDataRange().getValues();
    for (let i = 1; i < userValues.length; i++) {
      if (userValues[i][0] && userValues[i][0].toString().toLowerCase() === userId
        .toLowerCase()) {
        userHP = userValues[i][3] || ""; // Kolom D = Telp User
        break;
      }
    }

    let hasil = {
      success: true,
      userId: userId,
      hariKe: hariKe,
      userHP: userHP,
      namaKonsumen: '',
      perkenalan: false,

      workoutData: {
        kardio: '',
        linkKardio: '',
        startTime: '',
        stopTime: '',
        resisten: '',
        totalSet: '',
        totalReps: '',
        totalMinutes: ''
      }
    };

    // Inisialisasi semua field untuk hari 1-10
    for (let h = 1; h <= 10; h++) {
      hasil[`materiHari${h}`] = false;
      hasil[`mealplanHari${h}`] = false;
      hasil[`workoutHari${h}`] = false;
      hasil[`waterHari${h}`] = false;
      hasil[`istirahatHari${h}`] = false;
      hasil[`trackingHari${h}`] = false;
      hasil[`tanyaHari${h}`] = false;
      hasil[`selesaimodulHari${h}`] = false;
    }

    for (let i = 1; i < values.length; i++) {
      const rowUserId = values[i][1]; // B = User ID
      const rowHariKe = values[i][2]; // C = Hari Ke

      if (
        rowUserId &&
        rowUserId.toString().toLowerCase() === userId.toLowerCase()
      ) {
        // 🔑 Nama Konsumen (Kolom E)
        if (!hasil.namaKonsumen && values[i][4]) {
          hasil.namaKonsumen = values[i][4];
        }

        // Hari 0 → Perkenalan
        if (rowHariKe === 0 && values[i][5] === "OK") {
          hasil.perkenalan = true;
        }

        // Untuk hari 1-10
        if (rowHariKe >= 1 && rowHariKe <= 10) {
          const h = rowHariKe;
          if (values[i][5] === "OK") hasil[`materiHari${h}`] = true; // F  "Materi"
          if (values[i][16] === "OK") hasil[`mealplanHari${h}`] = true; // Q  "Meal Plan"
          if (values[i][25] === "OK") hasil[`workoutHari${h}`] = true; // Z  "Workout"
          if (values[i][27] === "OK") hasil[`waterHari${h}`] = true; // AB "Water"
          if (values[i][30] === "OK") hasil[`istirahatHari${h}`] = true; // AE "Istirahat"
          if (values[i][48] === "OK") hasil[`trackingHari${h}`] = true; // AW "Data Tracking"
          if (values[i][49] === "OK") hasil[`tanyaHari${h}`] = true; // AX "Tanya Coach"
          if (values[i][50] === "OK") hasil[`selesaimodulHari${h}`] =
          true; // AY "Selesai Modul"

          // Workout detail (untuk hari yang diminta)
          if (h === hariKe && hasil[`workoutHari${h}`]) {
            hasil.workoutData = {
              kardio: values[i][17] || '',
              linkKardio: values[i][18] || '',
              startTime: values[i][19] || '',
              stopTime: values[i][20] || '',
              resisten: values[i][21] || '',
              totalSet: values[i][22] || '',
              totalReps: values[i][23] || '',
              totalMinutes: values[i][24] || ''
            };
          }
        }
      }
    }

    return createJSONPResponse(callback, hasil);
  } catch (error) {
    return createJSONPResponse(callback, {
      success: false,
      error: error.toString()
    });
  }
}

/*****************************************
 * Get Dashboard Data dari Sheet PROGRAM *
 *****************************************/
// Mengambil data untuk menyusun dashboard.
function getDashboardData(data) {
  const callback = data.callback;
  const userId = data.userId;

  if (!userId) {
    return createJSONPResponse(callback, {
      success: false,
      message: "User ID required"
    });
  }

  const values = shProgram.getDataRange().getValues();
  let result = {
    success: true,
    profile: {},
    trackingData: [],
    trackingDataForEval: [],
    evaluasi: {},
    totalPoint: 0,
    modulTerakhir: 0,
    modulSelesai: '0',
    pointPerHari: {} // 🔥 TAMBAHKAN INI
  };

  // Simpan semua data tracking
  var semuaTrackingData = [];
  var dataHari1 = null;
  var dataHari5 = null;
  var dataHari10 = null;
  var modulTerakhir = 0;
  var profileData = {};

  // 🔥 VARIABEL UNTUK MENGHITUNG ULANG TOTAL POINT
  var rekomputedTotalPoint = 0;
  var pointPerHariData = {};

  for (var i = 1; i < values.length; i++) {
    var rowUserId = values[i][1]; // Kolom B
    var hariKe = values[i][2]; // Kolom C

    if (rowUserId && rowUserId.toString().toLowerCase() === userId.toLowerCase()) {

      // Profile (ambil dari hari ke-1)
      if (hariKe == 1) {
        profileData = {
          namaKonsumen: values[i][4] || '',
          jenisKelamin: values[i][31] || '',
          usia: values[i][32] || '',
          tinggiBadan: values[i][33] || '',
          aktivitasFisik: values[i][36] || ''
        };
        result.profile = profileData;
      }

      // Cek Modul Terakhir yang sudah selesai
      if (values[i][50] === "OK") {
        if (hariKe > modulTerakhir) {
          modulTerakhir = hariKe;
        }
      }

      // Ambil data tracking untuk hari ke 1,5,10
      var beratBadan = values[i][34] || ''; // AI
      var lingkarPerut = values[i][35] || ''; // AJ

      // Simpan data untuk grafik (SEMUA data yang ada)
      if ([1, 5, 10].indexOf(hariKe) !== -1) {
        var isDataAda = (beratBadan !== '' && beratBadan !== 0) ||
          (lingkarPerut !== '' && lingkarPerut !== 0);
        if (isDataAda) {
          var dataItem = {
            hariKe: hariKe,
            hari: getHariName(hariKe),
            beratBadan: parseFloat(beratBadan) || 0,
            lingkarPerut: parseFloat(lingkarPerut) || 0
          };
          semuaTrackingData.push(dataItem);

          if (hariKe == 1) dataHari1 = dataItem;
          if (hariKe == 5) dataHari5 = dataItem;
          if (hariKe == 10) dataHari10 = dataItem;
        }
      }

      // === HITUNG TOTAL POINT DARI SEMUA MODUL YANG SUDAH SELESAI ===
      if (hariKe >= 1 && hariKe <= 10) {
        var isModulSelesai = (values[i][50] === "OK"); // Kolom AY = "Selesai Modul"
        var pointHariIni = parseFloat(values[i][51]) || 0; // Kolom AZ = point hari ini

        // 🔥 PERBAIKAN 1: Jika modul selesai, hitung total point
        if (isModulSelesai) {
          // Jika pointHariIni sudah ada, gunakan nilai tersebut
          if (pointHariIni > 0) {
            rekomputedTotalPoint += pointHariIni;
            pointPerHariData[hariKe] = pointHariIni;
          } else {
            // 🔥 PERBAIKAN 2: Jika pointHariIni = 0, hitung ulang dari aktivitas
            // Hitung point berdasarkan aktivitas yang selesai
            var mealPlan = values[i][16] === "OK" ? 15 : 0;
            var workout = values[i][25] === "OK" ? 15 : 0;
            var water = values[i][27] === "OK" ? 5 : 0;
            var istirahat = values[i][30] === "OK" ? 15 : 0;
            var computedPoint = mealPlan + workout + water + istirahat;

            // 🔥 PERBAIKAN 3: Simpan hasil perhitungan ulang ke kolom AZ
            var rowIndex = i + 1; // Karena i dimulai dari 1 (index 0 = header)
            if (computedPoint > 0) {
              shProgram.getRange(rowIndex, 52).setValue(computedPoint); // Kolom AZ
              shProgram.getRange(rowIndex, 1).setValue(new Date()); // Update timestamp
            }

            rekomputedTotalPoint += computedPoint;
            pointPerHariData[hariKe] = computedPoint;
          }
        }
      }

      // Ambil data evaluasi dari hari ke-10
      if (hariKe == 10) {
        result.evaluasi = {
          bbIdeal: values[i][37] || '',
          imt: values[i][38] || '',
          lemakTubuh: values[i][39] || '',
          lemakPerut: values[i][40] || '',
          massaOtot: values[i][41] || '',
          bmr: values[i][42] || '',
          kalori: values[i][43] || '',
          protein: values[i][44] || '',
          kesimpulan: values[i][46] || '',
          rekomendasi: values[i][47] || ''
        };
      }
    }
  }

  // 🔥 PERBAIKAN 4: Gunakan rekomputedTotalPoint sebagai totalPoint
  result.totalPoint = rekomputedTotalPoint;
  result.pointPerHari = pointPerHariData; // 🔥 TAMBAHKAN INI

  // Urutkan data tracking berdasarkan hari
  semuaTrackingData.sort(function(a, b) {
    return a.hariKe - b.hariKe;
  });

  // Kirim semua data untuk Grafik
  result.trackingData = semuaTrackingData;

  // Tentukan modul selesai
  var modulSelesai = '0';
  var dataTrackingUntukEvaluasi = null;

  if (modulTerakhir >= 10) {
    modulSelesai = '10';
    dataTrackingUntukEvaluasi = dataHari10 || dataHari5 || dataHari1;
  } else if (modulTerakhir >= 5) {
    modulSelesai = '5-9';
    dataTrackingUntukEvaluasi = dataHari5 || dataHari1;
  } else if (modulTerakhir >= 1) {
    modulSelesai = '1-4';
    dataTrackingUntukEvaluasi = dataHari1;
  }

  result.modulTerakhir = modulTerakhir;
  result.modulSelesai = modulSelesai;

  // Tentukan data tracking untuk evaluasi
  result.trackingDataForEval = dataTrackingUntukEvaluasi;

  // Jika modul 1-9, hitung ulang parameter dari data tracking
  if (modulSelesai === '1-4' || modulSelesai === '5-9') {
    if (dataTrackingUntukEvaluasi) {
      var berat = dataTrackingUntukEvaluasi.beratBadan || 0;
      var lingkar = dataTrackingUntukEvaluasi.lingkarPerut || 0;
      var tinggi = parseFloat(profileData.tinggiBadan) || 0;
      var umur = parseFloat(profileData.usia) || 0;
      var jenkel = profileData.jenisKelamin || 'Pria';
      var aktivitas = profileData.aktivitasFisik || 'Sedikit/Tidak Olahraga';

      var bbIdeal = calculateBBIdeal(tinggi, umur);
      var imt = calculateIMT(berat, tinggi);
      var lemakTubuh = calculateLemakTubuh(berat, tinggi, umur, jenkel);
      var lemakPerut = calculateLemakPerut(lingkar);
      var massaOtot = calculateMassaOtot(jenkel, berat);
      var bmr = calculateBMR(berat, tinggi, umur, jenkel);
      var kalori = calculateKalori(parseFloat(bmr), aktivitas);
      var protein = calculateProtein(berat, jenkel, aktivitas);
      var skor = calculateSkor(imt, lemakTubuh, lemakPerut, jenkel);

      var labelHari = modulSelesai === '1-4' ? 'Hari ke-1' : 'Hari ke-5';

      result.evaluasi = {
        beratBadan: berat,
        lingkarPerut: lingkar,
        label: labelHari,
        bbIdeal: bbIdeal,
        imt: imt,
        lemakTubuh: lemakTubuh,
        lemakPerut: lemakPerut,
        massaOtot: massaOtot,
        bmr: bmr,
        kalori: kalori,
        protein: protein,
        skor: skor,
        kesimpulan: 'Data sementara - Selesaikan Modul ke-10 untuk evaluasi final',
        rekomendasi: 'Lanjutkan program hingga selesai untuk mendapatkan rekomendasi yang lebih akurat'
      };
    }
  }

  // JIka Modul 10, tetap gunakan data evaluasi dari sheet
  if (modulSelesai === '10') {
    if (dataTrackingUntukEvaluasi) {
      result.evaluasi.beratBadan = dataTrackingUntukEvaluasi.beratBadan || '-';
      result.evaluasi.lingkarPerut = dataTrackingUntukEvaluasi.lingkarPerut || '-';
      result.evaluasi.label = 'Hari ke-10';
    }
  }

  console.log('📊 Dashboard Final:', {
    modulSelesai: modulSelesai,
    totalPoint: result.totalPoint,
    pointPerHari: result.pointPerHari,
    trackingData: result.trackingData,
    trackingDataForEval: result.trackingDataForEval,
    evaluasiKeys: Object.keys(result.evaluasi)
  });

  return createJSONPResponse(callback, result);
}

// Menentukan backup get dashboard data melalui createJSONPResponse().
function BACKUP_getDashboardData(data) {
  const callback = data.callback;
  const userId = data.userId;

  if (!userId) {
    return createJSONPResponse(callback, {
      success: false,
      message: "User ID required"
    });
  }

  const values = shProgram.getDataRange().getValues();
  let result = {
    success: true,
    profile: {},
    trackingData: [], // Untuk grafik - SEMUA data tracking
    trackingDataForEval: [], // Untuk evaluasi - data yang sesuai modul
    evaluasi: {},
    totalPoint: 0,
    modulTerakhir: 0,
    modulSelesai: '0'
  };

  // Simpan semua data tracking
  var semuaTrackingData = [];
  var dataHari1 = null;
  var dataHari5 = null;
  var dataHari10 = null;
  var modulTerakhir = 0;
  var profileData = {};

  // 🔥 VARIABEL UNTUK MENGHITUNG ULANG TOTAL POINT
  var rekomputedTotalPoint = 0;
  var pointPerHari = {};

  for (var i = 1; i < values.length; i++) {
    var rowUserId = values[i][1]; // Kolom B
    var hariKe = values[i][2]; // Kolom C

    if (rowUserId && rowUserId.toString().toLowerCase() === userId.toLowerCase()) {

      // Profile (ambil dari hari ke-1)
      if (hariKe == 1) {
        profileData = {
          namaKonsumen: values[i][4] || '',
          jenisKelamin: values[i][31] || '',
          usia: values[i][32] || '',
          tinggiBadan: values[i][33] || '',
          aktivitasFisik: values[i][36] || ''
        };
        result.profile = profileData;
      }

      // Cek Modul Terakhir yang sudah selesai
      if (values[i][50] === "OK") {
        if (hariKe > modulTerakhir) {
          modulTerakhir = hariKe;
        }
      }

      // Ambil data tracking untuk hari ke 1,5,10
      var beratBadan = values[i][34] || ''; // AI
      var lingkarPerut = values[i][35] || ''; // AJ

      // Simpan data untuk grafik (SEMUA data yang ada)
      if ([1, 5, 10].indexOf(hariKe) !== -1) {
        var isDataAda = (beratBadan !== '' && beratBadan !== 0) ||
          (lingkarPerut !== '' && lingkarPerut !== 0);
        if (isDataAda) {
          var dataItem = {
            hariKe: hariKe,
            hari: getHariName(hariKe),
            beratBadan: parseFloat(beratBadan) || 0,
            lingkarPerut: parseFloat(lingkarPerut) || 0
          };
          semuaTrackingData.push(dataItem);

          if (hariKe == 1) dataHari1 = dataItem;
          if (hariKe == 5) dataHari5 = dataItem;
          if (hariKe == 10) dataHari10 = dataItem;
        }
      }

      // === HITUNG TOTAL POINT DARI SEMUA MODUL YANG SUDAH SELESAI ===
      if (hariKe >= 1 && hariKe <= 10) {
        var isModulSelesai = (values[i][50] === "OK"); // Kolom AY = "Selesai Modul"
        var pointHariIni = parseFloat(values[i][51]) || 0; // Kolom AZ = point hari ini

        // 🔥 PERBAIKAN 1: Jika modul selesai, hitung total point
        if (isModulSelesai) {
          // Jika pointHariIni sudah ada, gunakan nilai tersebut
          if (pointHariIni > 0) {
            rekomputedTotalPoint += pointHariIni;
            pointPerHari[hariKe] = pointHariIni;
          } else {
            // 🔥 PERBAIKAN 2: Jika pointHariIni = 0, hitung ulang dari aktivitas
            // Hitung point berdasarkan aktivitas yang selesai
            var mealPlan = values[i][16] === "OK" ? 15 : 0;
            var workout = values[i][25] === "OK" ? 15 : 0;
            var water = values[i][27] === "OK" ? 5 : 0;
            var istirahat = values[i][30] === "OK" ? 15 : 0;
            var computedPoint = mealPlan + workout + water + istirahat;

            // 🔥 PERBAIKAN 3: Simpan hasil perhitungan ulang ke kolom AZ
            var rowIndex = i + 1; // Karena i dimulai dari 1 (index 0 = header)
            if (computedPoint > 0) {
              shProgram.getRange(rowIndex, 52).setValue(computedPoint); // Kolom AZ
              shProgram.getRange(rowIndex, 1).setValue(new Date()); // Update timestamp
            }

            rekomputedTotalPoint += computedPoint;
            pointPerHari[hariKe] = computedPoint;
          }
        }
      }

      // Ambil data evaluasi dari hari ke-10
      if (hariKe == 10) {
        result.evaluasi = {
          bbIdeal: values[i][37] || '',
          imt: values[i][38] || '',
          lemakTubuh: values[i][39] || '',
          lemakPerut: values[i][40] || '',
          massaOtot: values[i][41] || '',
          bmr: values[i][42] || '',
          kalori: values[i][43] || '',
          protein: values[i][44] || '',
          kesimpulan: values[i][46] || '',
          rekomendasi: values[i][47] || ''
        };
        // Jika evaluasi dari hari ke-10 ada, gunakan total point yang sudah dihitung
        var pointDiHari10 = parseFloat(values[i][51]) || 0;
        if (pointDiHari10 > 0 && rekomputedTotalPoint === 0) {
          // Fallback: jika rekomputedTotalPoint masih 0, gunakan point dari hari 10
          // Tapi lebih baik tetap pakai rekomputedTotalPoint yang sudah dihitung dari semua hari
        }
      }
    }
  }

  // 🔥 PERBAIKAN 4: Gunakan rekomputedTotalPoint sebagai totalPoint
  result.totalPoint = rekomputedTotalPoint;

  // Urutkan data tracking berdasarkan hari
  semuaTrackingData.sort(function(a, b) {
    return a.hariKe - b.hariKe;
  });

  // Kirim semua data untuk Grafik
  result.trackingData = semuaTrackingData;

  // Tentukan modul selesai
  var modulSelesai = '0';
  var dataTrackingUntukEvaluasi = null;

  if (modulTerakhir >= 10) {
    modulSelesai = '10';
    dataTrackingUntukEvaluasi = dataHari10 || dataHari5 || dataHari1;
  } else if (modulTerakhir >= 5) {
    modulSelesai = '5-9';
    dataTrackingUntukEvaluasi = dataHari5 || dataHari1;
  } else if (modulTerakhir >= 1) {
    modulSelesai = '1-4';
    dataTrackingUntukEvaluasi = dataHari1;
  }

  result.modulTerakhir = modulTerakhir;
  result.modulSelesai = modulSelesai;

  // Tentukan data tracking untuk evaluasi
  result.trackingDataForEval = dataTrackingUntukEvaluasi;

  // Jika modul 1-9, hitung ulang parameter dari data tracking
  if (modulSelesai === '1-4' || modulSelesai === '5-9') {
    if (dataTrackingUntukEvaluasi) {
      var berat = dataTrackingUntukEvaluasi.beratBadan || 0;
      var lingkar = dataTrackingUntukEvaluasi.lingkarPerut || 0;
      var tinggi = parseFloat(profileData.tinggiBadan) || 0;
      var umur = parseFloat(profileData.usia) || 0;
      var jenkel = profileData.jenisKelamin || 'Pria';
      var aktivitas = profileData.aktivitasFisik || 'Sedikit/Tidak Olahraga';

      var bbIdeal = calculateBBIdeal(tinggi, umur);
      var imt = calculateIMT(berat, tinggi);
      var lemakTubuh = calculateLemakTubuh(berat, tinggi, umur, jenkel);
      var lemakPerut = calculateLemakPerut(lingkar);
      var massaOtot = calculateMassaOtot(jenkel, berat);
      var bmr = calculateBMR(berat, tinggi, umur, jenkel);
      var kalori = calculateKalori(parseFloat(bmr), aktivitas);
      var protein = calculateProtein(berat, jenkel, aktivitas);
      var skor = calculateSkor(imt, lemakTubuh, lemakPerut, jenkel);

      var labelHari = modulSelesai === '1-4' ? 'Hari ke-1' : 'Hari ke-5';

      result.evaluasi = {
        beratBadan: berat,
        lingkarPerut: lingkar,
        label: labelHari,
        bbIdeal: bbIdeal,
        imt: imt,
        lemakTubuh: lemakTubuh,
        lemakPerut: lemakPerut,
        massaOtot: massaOtot,
        bmr: bmr,
        kalori: kalori,
        protein: protein,
        skor: skor,
        kesimpulan: 'Data sementara - Selesaikan Modul ke-10 untuk evaluasi final',
        rekomendasi: 'Lanjutkan program hingga selesai untuk mendapatkan rekomendasi yang lebih akurat'
      };
    }
  }

  // JIka Modul 10, tetap gunakan data evaluasi dari sheet
  if (modulSelesai === '10') {
    if (dataTrackingUntukEvaluasi) {
      result.evaluasi.beratBadan = dataTrackingUntukEvaluasi.beratBadan || '-';
      result.evaluasi.lingkarPerut = dataTrackingUntukEvaluasi.lingkarPerut || '-';
      result.evaluasi.label = 'Hari ke-10';
    }
  }

  console.log('📊 Dashboard Final:', {
    modulSelesai: modulSelesai,
    totalPoint: result.totalPoint,
    pointPerHari: pointPerHari,
    trackingData: result.trackingData,
    trackingDataForEval: result.trackingDataForEval,
    evaluasiKeys: Object.keys(result.evaluasi)
  });

  return createJSONPResponse(callback, result);
}

/****************************
 * Cari dan buat record baru *
 ****************************/
// Mencari or create program baris.
function findOrCreateProgramRow(userId, hariKe) {
  const lastRow = shProgram.getLastRow();
  if (lastRow >= 2) {
    const data = shProgram.getRange(2, 2, lastRow - 1, 2).getValues();
    for (let i = 0; i < data.length; i++) {
      if (data[i][0] == userId && data[i][1] == hariKe) {
        return i + 2;
      }
    }
  }
  // Buat baris baru
  const row = shProgram.getLastRow() + 1;
  shProgram.getRange(row, 1, 1, 37).setValues([
    [
      new Date(), // A : Tgl Aktifitas
      userId, // B : User ID
      hariKe, // C : Hari ke
      '', // D : Target Program
      '', // E : Nama Konsumen
      '', // F : Materi
      '', // G : Sarapan
      '', // H : Link Sarapan
      '', // I : Cemilan Pagi
      '', // J : Link CemilanPagi
      '', // K : Makan Siang
      '', // L : Link MakanSiang
      '', // M : Cemilan Sore
      '', // N : Link CemilanSore
      '', // O : Makan Malam
      '', // P : Link MakanMalam
      '', // Q : Meal Plan
      '', // R : Kardio
      '', // S : Link Kardio
      '', // T : Durasi Start
      '', // U : Durasi Stop
      '', // V : Resisten
      '', // W : Jumlah Set
      '', // X : Jumlah Repetisi
      '', // Y : Durasi Menit
      '', // Z : Workout
      '', // AA : Asupan Air
      '', // AB : Water
      '', // AC : Waktu
      '', // AD : Jam
      '', // AE : Istirahat
      '', // AF : Jenis Kelamin
      '', // AG : Usia
      '', // AH : Tinggi Badan
      '', // AI : Berat Badan
      '', // AJ : Lingkar Perut
      '', // AK : Aktivitas Fisik

      '', // AL : BB Ideal
      '', // AM : IMT
      '', // AN : Lemak Tubuh
      '', // AO : Lemak Perut
      '', // AP : Massa Otot
      '', // AQ : BMR
      '', // AR : Kalori
      '', // AS : Protein
      '', // AT : Total Skoring
      '', // AU : Kesimpulan
      '', // AV : Rekomendasi
      '', // AW : Data Tracking
      '', // AX : Tanya Coach
      '', // AY : Selesai Modul
      '' // AZ : Jumlah Point

    ]
  ]);
  return row;
}

/************************
/* KUMPULAN FUNGSI BANTU
*************************/

/***************
 * Respon Sukses
 ****************/
// Menyusun respons saat operasi berhasil.
function responseSuccess(message) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'success',
      message: message
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/***************
 * Respon Error
 ****************/
// Menyusun pesan untuk operasi yang gagal.
function responseError(message) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'error',
      message: message
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/*********************
 * Fungsi Huruf Besar
 * *******************/
// Mengubah huruf pertama menjadi huruf besar.
function capitalizeFirst(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

/*********************************
 * Helper parsing body POST JSON *
 *********************************/
// Menguraikan post payload.
function parsePostPayload_(e) {
  const raw = e && e.postData && e.postData.contents ? e.postData.contents : '';
  if (!raw) {
    return (e && e.parameter) ? e.parameter : {};
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    return (e && e.parameter) ? e.parameter : {};
  }
}

/*********************************
 * Helper data untuk FollowUp CRM
 *********************************/
// Mengambil data konsumen field names.
function getDataKonsumenFieldNames_() {
  return [
    'tanggal',
    'noPesanan',
    'program',
    'harga',
    'nama',
    'alamat',
    'telp',
    'email',
    'kelurahan',
    'kecamatan',
    'kota',
    'propensi',
    'userId',
    'jenisKelamin',
    'tglLahir',
    'testimoni',
    'feedback',
    'downloadSertifikat',
    'produk',
    'namaSponsor',
    'hpSponsor',
    'levelSponsor',
    'emailSponsor',
    'namaCoach',
    'waCoach'
  ];
}

// Menyeragamkan data konsumen keyword.
function normalizeDataKonsumenKeyword_(value) {
  return String(value || '').toLowerCase().trim().replace(/\s+/g, ' ');
}

// Menyeragamkan format nomor WhatsApp.
function normalizeWhatsAppNumber_(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.indexOf('62') === 0) return digits;
  return '62' + digits.replace(/^0+/, '');
}

// Memformat data konsumen nilai.
function formatDataKonsumenValue_(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss');
  }
  return value == null ? '' : String(value);
}

// Menyusun data konsumen record.
function buildDataKonsumenRecord_(rowIndex, row) {
  const fields = getDataKonsumenFieldNames_();
  const record = {
    rowIndex: rowIndex
  };

  for (let i = 0; i < fields.length; i++) {
    record[fields[i]] = formatDataKonsumenValue_(row[i]);
  }

  return record;
}

/******************************
 * Ambil daftar data konsumen *
 ******************************/
// Mengambil data konsumen.
function getDataKonsumen(param) {
  const callback = param.callback;

  try {
    const filter = normalizeDataKonsumenKeyword_(param.filter);
    const values = shDataKonsumen.getDataRange().getValues();
    const result = [];

    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      const nama = normalizeDataKonsumenKeyword_(row[4]);

      if (filter && !nama.includes(filter)) {
        continue;
      }

      result.push(buildDataKonsumenRecord_(i + 1, row));
    }

    return createJSONPResponse(callback, {
      status: 'success',
      data: result
    });
  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

/********************************
 * Ambil satu data konsumen CRM *
 ********************************/
// Mengambil single data konsumen.
function getSingleDataKonsumen(param) {
  const callback = param.callback;

  try {
    const rowIndex = parseInt(param.rowIndex, 10);
    if (!rowIndex || rowIndex < 2 || rowIndex > shDataKonsumen.getLastRow()) {
      throw new Error('Baris data konsumen tidak valid.');
    }

    const row = shDataKonsumen.getRange(rowIndex, 1, 1, 25).getValues()[0];
    return createJSONPResponse(callback, {
      status: 'success',
      data: buildDataKonsumenRecord_(rowIndex, row)
    });
  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

// Mengambil data konsumen berdasarkan pengguna id.
function getDataKonsumenByUserId(param) {
  const callback = param.callback;

  try {
    const userId = String(param.userId || '').trim();
    if (!userId) {
      throw new Error('User ID wajib diisi.');
    }

    const rowIndex = findKonsumenRowByUserId(userId);
    if (rowIndex === -1) {
      throw new Error('Data konsumen tidak ditemukan.');
    }

    const row = shDataKonsumen.getRange(rowIndex, 1, 1, 25).getValues()[0];
    return createJSONPResponse(callback, {
      status: 'success',
      data: buildDataKonsumenRecord_(rowIndex, row)
    });
  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

/*************************
 * Edit data konsumen CRM
 *************************/
// Mengubah data konsumen.
function editDataKonsumen(param) {
  try {
    const rowIndex = parseInt(param.rowIndex, 10);
    if (!rowIndex || rowIndex < 2 || rowIndex > shDataKonsumen.getLastRow()) {
      throw new Error('Baris data konsumen tidak valid.');
    }

    const fields = getDataKonsumenFieldNames_();
    const rowData = fields.map((field) => formatDataKonsumenValue_(param[field]));
    shDataKonsumen.getRange(rowIndex, 1, 1, fields.length).setValues([rowData]);

    return responseJSON({
      status: 'success',
      message: 'Data konsumen berhasil disimpan.'
    });
  } catch (error) {
    return responseJSON({
      status: 'error',
      message: error.toString()
    });
  }
}

/**************************
 * Hapus data konsumen CRM
 **************************/
// Menghapus data konsumen.
function deleteDataKonsumen(param) {
  try {
    const rowIndex = parseInt(param.rowIndex, 10);
    if (!rowIndex || rowIndex < 2 || rowIndex > shDataKonsumen.getLastRow()) {
      throw new Error('Baris data konsumen tidak valid.');
    }

    shDataKonsumen.deleteRow(rowIndex);
    return responseJSON({
      status: 'success',
      message: 'Data konsumen berhasil dihapus.'
    });
  } catch (error) {
    return responseJSON({
      status: 'error',
      message: error.toString()
    });
  }
}

/*********************************************
 * Agregasi data dashboard admin dari dbProgram
 *********************************************/
// Mengambil admin dashboard data.
function getAdminDashboardData(param) {
  const callback = param.callback;

  try {
    const programValues = shProgram.getDataRange().getValues();
    const konsumenValues = shDataKonsumen.getDataRange().getValues();
    const participantsMap = {};
    const now = new Date();

    for (let i = 1; i < konsumenValues.length; i++) {
      const row = konsumenValues[i];
      const userId = normalizeAdminUserId_(row[12]);

      if (!userId) {
        continue;
      }

      participantsMap[userId] = createAdminParticipantFromKonsumen_(row, userId);
    }

    for (let i = 1; i < programValues.length; i++) {
      const row = programValues[i];
      const userId = normalizeAdminUserId_(row[1]);
      const hariKe = parseInt(row[2], 10);

      if (!userId) {
        continue;
      }

      if (!participantsMap[userId]) {
        participantsMap[userId] = createAdminParticipantFromProgram_(row, userId);
      }

      const participant = participantsMap[userId];
      const activityDate = parseAdminDateValue_(row[0]);
      const programName = getAdminStringValue_(row[3]);
      const displayName = getAdminStringValue_(row[4]);
      const weightValue = parseAdminNumberValue_(row[34]);
      const targetWeight = parseAdminNumberValue_(row[37]);
      const pointValue = parseAdminNumberValue_(row[51]);

      if (programName) {
        participant.program = programName;
      }

      if (displayName) {
        participant.name = displayName;
      }

      if (activityDate) {
        if (!participant.firstActivityDate || activityDate < participant.firstActivityDate) {
          participant.firstActivityDate = activityDate;
        }

        if (!participant.lastActivityDate || activityDate > participant.lastActivityDate) {
          participant.lastActivityDate = activityDate;
        }
      }

      if (hariKe >= 1 && hariKe <= 10) {
        if (weightValue !== null) {
          participant.weightHistory.push({
            module: hariKe,
            label: 'Modul ' + hariKe,
            weight: weightValue
          });

          if (participant.initialWeight === null || hariKe < participant.initialWeightModule) {
            participant.initialWeight = weightValue;
            participant.initialWeightModule = hariKe;
          }

          if (!participant.latestWeightModule || hariKe >= participant.latestWeightModule) {
            participant.currentWeight = weightValue;
            participant.latestWeightModule = hariKe;
          }
        }

        if (targetWeight !== null && participant.targetWeight === null) {
          participant.targetWeight = targetWeight;
        }

        if (String(row[50] || '').toUpperCase() === 'OK') {
          participant.moduleMap[hariKe] = true;
        }

        if (pointValue !== null) {
          participant.pointsTotal += pointValue;
        }
      }
    }

    const participants = [];
    const moduleCompletions = [];
    const programGroups = {};
    const recentMonths = buildRecentMonthBuckets_(6);
    const monthLookup = {};

    for (let i = 0; i < recentMonths.length; i++) {
      monthLookup[recentMonths[i].key] = recentMonths[i];
    }

    for (let moduleIndex = 1; moduleIndex <= 10; moduleIndex++) {
      moduleCompletions.push({
        label: 'Modul ' + moduleIndex,
        module: moduleIndex,
        completedCount: 0
      });
    }

    for (const userId in participantsMap) {
      if (!Object.prototype.hasOwnProperty.call(participantsMap, userId)) {
        continue;
      }

      const participant = participantsMap[userId];
      const completedModules = getCompletedModulesCount_(participant.moduleMap);
      const lastCompletedModule = getLastCompletedModule_(participant.moduleMap);
      const lastActivityDate = participant.lastActivityDate || participant.firstActivityDate ||
        null;
      const joinDate = participant.joinDate || formatAdminDateValue_(participant
        .firstActivityDate);
      const lastActivity = formatAdminDateValue_(lastActivityDate);
      const isActive = isAdminParticipantActive_(lastActivityDate, now);

      participant.weightHistory.sort(function(a, b) {
        return a.module - b.module;
      });

      participant.completedModules = completedModules;
      participant.lastCompletedModule = lastCompletedModule;
      participant.progress = Math.round((completedModules / 10) * 100);
      participant.joinDate = joinDate;
      participant.lastActivity = lastActivity;
      participant.isActive = isActive;
      participant.performanceScore = calculateAdminPerformanceScore_(participant, now);
      participant.performanceSummary =
        completedModules + '/10 modul | ' +
        participant.pointsTotal + ' poin | ' +
        (isActive ? 'aktif' : 'perlu follow up');

      if (participant.initialWeight === null && participant.currentWeight !== null) {
        participant.initialWeight = participant.currentWeight;
      }

      if (participant.targetWeight === null && participant.currentWeight !== null) {
        participant.targetWeight = participant.currentWeight;
      }

      for (let moduleNumber = 1; moduleNumber <= 10; moduleNumber++) {
        if (participant.moduleMap[moduleNumber]) {
          moduleCompletions[moduleNumber - 1].completedCount++;
        }
      }

      const programName = participant.program || 'Belum Ditentukan';
      if (!programGroups[programName]) {
        programGroups[programName] = {
          id: Object.keys(programGroups).length + 1,
          name: programName,
          description: getAdminProgramDescription_(programName),
          participants: 0,
          activePeserta: 0,
          avgProgressTotal: 0,
          completedPrograms: 0,
          moduleCounts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        };
      }

      const group = programGroups[programName];
      group.participants++;
      group.avgProgressTotal += participant.progress;
      if (isActive) {
        group.activePeserta++;
      }
      if (completedModules >= 10) {
        group.completedPrograms++;
      }
      for (let moduleNumber = 1; moduleNumber <= 10; moduleNumber++) {
        if (participant.moduleMap[moduleNumber]) {
          group.moduleCounts[moduleNumber - 1]++;
        }
      }

      const trendDate = lastActivityDate || parseAdminDateValue_(joinDate);
      const monthKey = getAdminMonthKey_(trendDate);
      if (monthKey && monthLookup[monthKey]) {
        monthLookup[monthKey].participantCount++;
        monthLookup[monthKey].progressTotal += participant.progress;
      }

      delete participant.initialWeightModule;
      delete participant.latestWeightModule;
      delete participant.moduleMap;
      delete participant.firstActivityDate;
      delete participant.lastActivityDate;

      participants.push(participant);
    }

    participants.sort(function(a, b) {
      return (b.performanceScore || 0) - (a.performanceScore || 0);
    });

    const programs = [];
    for (const programName in programGroups) {
      if (!Object.prototype.hasOwnProperty.call(programGroups, programName)) {
        continue;
      }

      const group = programGroups[programName];
      const programParticipants = group.participants || 1;

      programs.push({
        id: group.id,
        name: group.name,
        description: group.description,
        participants: group.participants,
        activePeserta: group.activePeserta,
        avgProgress: Math.round(group.avgProgressTotal / programParticipants),
        completionRate: Math.round((group.completedPrograms / programParticipants) * 100),
        modules: group.moduleCounts.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ function(count, index) {
          return {
            module: index + 1,
            label: 'Modul ' + (index + 1),
            completedCount: count,
            completionRate: Math.round((count / programParticipants) * 100)
          };
        })
      });
    }

    programs.sort(function(a, b) {
      return b.participants - a.participants;
    });

    const analytics = {
      moduleCompletions: moduleCompletions,
      monthlyTrend: recentMonths.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ function(item) {
        return {
          key: item.key,
          label: item.label,
          participantCount: item.participantCount,
          avgProgress: item.participantCount ?
            Math.round(item.progressTotal / item.participantCount) :
            0
        };
      }),
      completionOverview: {
        started: participants.filter(function(item) {
          return item.completedModules >= 1;
        }).length,
        reachedHalfway: participants.filter(function(item) {
          return item.completedModules >= 5;
        }).length,
        finished: participants.filter(function(item) {
          return item.completedModules >= 10;
        }).length,
        active: participants.filter(function(item) {
          return item.isActive;
        }).length
      },
      avgPoints: participants.length ?
        Math.round(
          participants.reduce(function(total, item) {
            return total + (item.pointsTotal || 0);
          }, 0) / participants.length
        ) :
        0,
      topPerformers: participants.slice(0, 5),
      programDistribution: programs.map(function(program) {
        return {
          name: program.name,
          participants: program.participants
        };
      })
    };

    return createJSONPResponse(callback, {
      status: 'success',
      success: true,
      participants: participants,
      programs: programs,
      analytics: analytics
    });
  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      success: false,
      message: error.toString()
    });
  }
}

// Membuat admin peserta dari konsumen.
function createAdminParticipantFromKonsumen_(row, userId) {
  return {
    id: userId,
    userId: userId,
    name: getAdminStringValue_(row[4]) || userId,
    email: getAdminStringValue_(row[7]),
    phone: getAdminStringValue_(row[6]),
    program: getAdminStringValue_(row[2]) || 'Belum Ditentukan',
    joinDate: formatAdminDateValue_(parseAdminDateValue_(row[0])),
    lastActivity: '',
    initialWeight: null,
    currentWeight: null,
    targetWeight: null,
    completedModules: 0,
    lastCompletedModule: 0,
    progress: 0,
    pointsTotal: 0,
    isActive: false,
    performanceScore: 0,
    performanceSummary: '',
    sponsorName: getAdminStringValue_(row[19]),
    sponsorPhone: getAdminStringValue_(row[20]),
    coachName: getAdminStringValue_(row[23]),
    city: getAdminStringValue_(row[10]),
    gender: getAdminStringValue_(row[13]),
    moduleMap: {},
    weightHistory: [],
    firstActivityDate: null,
    lastActivityDate: null,
    initialWeightModule: 999,
    latestWeightModule: 0
  };
}

// Membuat admin peserta dari program.
function createAdminParticipantFromProgram_(row, userId) {
  return {
    id: userId,
    userId: userId,
    name: getAdminStringValue_(row[4]) || userId,
    email: '',
    phone: '',
    program: getAdminStringValue_(row[3]) || 'Belum Ditentukan',
    joinDate: '',
    lastActivity: '',
    initialWeight: null,
    currentWeight: null,
    targetWeight: null,
    completedModules: 0,
    lastCompletedModule: 0,
    progress: 0,
    pointsTotal: 0,
    isActive: false,
    performanceScore: 0,
    performanceSummary: '',
    sponsorName: '',
    coachName: '',
    city: '',
    gender: getAdminStringValue_(row[31]),
    moduleMap: {},
    weightHistory: [],
    firstActivityDate: null,
    lastActivityDate: null,
    initialWeightModule: 999,
    latestWeightModule: 0
  };
}

// Menyeragamkan admin pengguna id.
function normalizeAdminUserId_(value) {
  return String(value || '').toLowerCase().trim();
}

// Mengambil admin string nilai.
function getAdminStringValue_(value) {
  return String(value || '').trim();
}

// Menguraikan admin nomor nilai.
function parseAdminNumberValue_(value) {
  if (value === '' || value === null || typeof value === 'undefined') {
    return null;
  }

  if (typeof value === 'number') {
    return value;
  }

  const normalized = String(value).replace(',', '.').replace(/[^0-9.-]/g, '');
  if (!normalized) {
    return null;
  }

  const parsed = parseFloat(normalized);
  return isNaN(parsed) ? null : parsed;
}

// Menguraikan admin tanggal nilai.
function parseAdminDateValue_(value) {
  if (!value) {
    return null;
  }

  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return value;
  }

  const parsed = new Date(value);
  return isNaN(parsed.getTime()) ? null : parsed;
}

// Memformat admin tanggal nilai.
function formatAdminDateValue_(value) {
  const date = parseAdminDateValue_(value);
  if (!date) {
    return '';
  }

  return Utilities.formatDate(date, Session.getScriptTimeZone(), "yyyy-MM-dd'T'HH:mm:ss");
}

// Memeriksa kondisi admin peserta aktif.
function isAdminParticipantActive_(lastActivityDate, now) {
  if (!lastActivityDate) {
    return false;
  }

  const diffMs = now.getTime() - lastActivityDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return diffDays <= 7;
}

// Mengambil completed modul jumlah.
function getCompletedModulesCount_(moduleMap) {
  let total = 0;
  for (let i = 1; i <= 10; i++) {
    if (moduleMap[i]) {
      total++;
    }
  }
  return total;
}

// Mengambil terakhir completed modul.
function getLastCompletedModule_(moduleMap) {
  let lastModule = 0;
  for (let i = 1; i <= 10; i++) {
    if (moduleMap[i]) {
      lastModule = i;
    }
  }
  return lastModule;
}

// Menghitung admin performance skor.
function calculateAdminPerformanceScore_(participant, now) {
  const moduleScore = (participant.completedModules / 10) * 60;
  const pointScore = Math.min((participant.pointsTotal || 0) / 500, 1) * 25;
  let activityScore = 0;

  const lastActivityDate = participant.lastActivity ?
    parseAdminDateValue_(participant.lastActivity) :
    participant.lastActivityDate;

  if (lastActivityDate) {
    const diffMs = now.getTime() - lastActivityDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays <= 3) {
      activityScore = 15;
    } else if (diffDays <= 7) {
      activityScore = 10;
    } else if (diffDays <= 14) {
      activityScore = 5;
    }
  }

  return Math.round((moduleScore + pointScore + activityScore) * 10) / 10;
}

// Mengambil admin program deskripsi.
function getAdminProgramDescription_(programName) {
  if (programName === 'Turun Berat Badan') {
    return 'Program penurunan berat badan yang sehat dan terukur.';
  }

  if (programName === 'Naik Berat Badan') {
    return 'Program peningkatan massa tubuh dengan pola makan dan aktivitas terarah.';
  }

  if (programName === 'Jaga Stamina') {
    return 'Program menjaga konsistensi kebugaran dan energi harian.';
  }

  return 'Program eCourse aktivitas Fit Challenge 10 hari.';
}

// Menyusun recent bulan buckets.
function buildRecentMonthBuckets_(totalMonths) {
  const buckets = [];
  const now = new Date();

  for (let offset = totalMonths - 1; offset >= 0; offset--) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const key = Utilities.formatDate(monthDate, Session.getScriptTimeZone(), 'yyyy-MM');
    const label = Utilities.formatDate(monthDate, Session.getScriptTimeZone(), 'MMM yyyy');

    buckets.push({
      key: key,
      label: label,
      participantCount: 0,
      progressTotal: 0
    });
  }

  return buckets;
}

// Mengambil admin bulan kunci.
function getAdminMonthKey_(value) {
  const date = parseAdminDateValue_(value);
  if (!date) {
    return '';
  }

  return Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyy-MM');
}

/*****************************
 * Kirim Follow Up WA untuk CRM
 *****************************/
// Mengirim pesan tindak lanjut CRM melalui WhatsApp.
function sendFollowUpWACRM(param) {
  const callback = param.callback;
  const tokenFonnte = "NPUQeEn4zATP628wK7au";
  const url = "https://api.fonnte.com/send";
  const target = normalizeWhatsAppNumber_(param.target);
  const message = String(param.message || '').trim();

  if (!target || target === '62' || !message) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: 'Target WA atau pesan tidak valid.'
    });
  }

  try {
    UrlFetchApp.fetch(url, {
      method: "post",
      headers: {
        "Authorization": tokenFonnte
      },
      payload: {
        target: target,
        message: message
      }
    });

    return createJSONPResponse(callback, {
      status: 'success',
      message: 'Pesan WA berhasil dikirim.'
    });
  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

/*************************
 * Respone Callback jSonp
 *************************/
// Membuat jsonpresponse.
function createJSONPResponse(callback, data) {
  if (callback && callback !== 'undefined') {
    // Jika ada callback, kembalikan JSONP
    return ContentService
      .createTextOutput(callback + '(' + JSON.stringify(data) + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  } else {
    // Jika tidak ada callback, kembalikan JSON biasa
    return ContentService
      .createTextOutput(JSON.stringify(data))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/************************
 * Respone jSonp Object
 ************************/
// Menentukan respons json melalui JSON.stringify().
function responseJSON(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/************************************************************
 *  KUMPULAN FUNGSI UNTUK QUIZ DAN DOWNLOAD SERTIFIKAT
 ************************************************************/

/**
 * Format nama bulan bahasa Indonesia (lowercase)
 */
// Mengambil nama bulan indo.
function getNamaBulanIndo(bulanIdx) {
  const bulan = [
    'januari', 'februari', 'maret', 'april', 'mei', 'juni',
    'juli', 'agustus', 'september', 'oktober', 'november', 'desember'
  ];
  return bulan[bulanIdx] || '';
}

/**
 * Parse tanggal lahir dari berbagai format dan hasilkan string:
 *   "01oktober2026"  (dd + bulan lowercase indo + yyyy)
 */
/**
 * Format tanggal lahir jadi bagian nama file sertifikat:
 *   FORMAT BARU : ddmmyy  (2 digit hari + 2 digit bulan angka + 2 digit TAHUN AKHIR)
 *   Contoh input: 28/02/2026 → output: "280226"
 *                 12/10/2011 → output: "121011"
 *                 01-10-1995 → output: "011095"
 */
// Memformat tanggal lahir berkas.
function formatTanggalLahirFile(tglLahir) {
  if (!tglLahir) return '';
  try {
    let d;
    if (tglLahir instanceof Date) {
      d = tglLahir;
    } else {
      const s = String(tglLahir).trim();
      let parts;
      if ((parts = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/))) {
        d = new Date(parseInt(parts[3]), parseInt(parts[2]) - 1, parseInt(parts[1]));
      } else if ((parts = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/))) {
        d = new Date(parseInt(parts[1]), parseInt(parts[2]) - 1, parseInt(parts[3]));
      } else {
        d = new Date(s);
      }
    }
    if (isNaN(d.getTime())) return '';
    const dd = ('0' + d.getDate()).slice(-2);
    const mm = ('0' + (d.getMonth() + 1)).slice(-2);
    const yy = String(d.getFullYear()).slice(-2);
    return dd + mm + yy;
  } catch (e) {
    return '';
  }
}

/**
 * Normalisasi nama user untuk nama file:
 * - lowercase
 * - spasi/tanda baca menjadi _
 * - karakter non-alfanumerik dibuang kecuali _
 * - underscore beruntun disatukan
 * Contoh: "Muh. Assiddiqie" → "muh_assiddiqie"
 */
// Memformat nama berkas pengguna.
function formatNamaFileUser(nama) {
  if (!nama) return '';
  let s = String(nama).toLowerCase().trim();
  s = s.replace(/[^a-z0-9\s]/g, ' '); // ganti selain huruf/angka/spasi dgn spasi
  s = s.replace(/\s+/g, '_'); // spasi beruntun jadi satu _
  s = s.replace(/^_+|_+$/g, ''); // buang _ di awal/akhir
  return s || 'user';
}

/**
 * Cari baris di sheet DATAKONSUMEN berdasarkan userId (kolom M, idx 12)
 * return rowIndex (1-based) atau -1
 */
// Mencari konsumen baris berdasarkan pengguna id.
function findKonsumenRowByUserId(userId) {
  if (!userId || !shDataKonsumen) return -1;
  const uid = String(userId).toLowerCase().trim();
  const values = shDataKonsumen.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    const v = values[i][12]; // kolom M (idx 12)
    if (v && String(v).toLowerCase().trim() === uid) {
      return i + 1; // 1-based
    }
  }
  return -1;
}

/**
 * Cari nama user dan jenis kelamin dari sheet PROGRAM & TabelUser
 * Fallback jika tidak ketemu di DATAKONSUMEN
 */
// Menyusun objek berisi namaUser, jenisKelamin, tglLahir.
function fallbackUserDataFromDb(userId) {
  let namaUser = '',
    jenisKelamin = '',
    tglLahir = '';

  // Cari dari TabelUser (kolom B = nama)
  if (shTabelUser) {
    try {
      const uid = String(userId).toLowerCase().trim();
      const vals = shTabelUser.getDataRange().getValues();
      for (let i = 1; i < vals.length; i++) {
        if (vals[i][0] && String(vals[i][0]).toLowerCase().trim() === uid) {
          namaUser = String(vals[i][1] || ''); // B = nama
          break;
        }
      }
    } catch (e) {}
  }

  // Cari dari PROGRAM hari ke-1: kolom AF (idx 31) = jenisKelamin, kolom E = nama
  if (shProgram) {
    try {
      const uid = String(userId).toLowerCase().trim();
      const vals = shProgram.getDataRange().getValues();
      for (let i = 1; i < vals.length; i++) {
        if (vals[i][1] && String(vals[i][1]).toLowerCase().trim() === uid) {
          if (!namaUser && vals[i][4]) namaUser = String(vals[i][4]);
          if (vals[i][2] == 1 && vals[i][31]) { // hari ke-1, AF = jenisKelamin
            jenisKelamin = String(vals[i][31]);
          }
        }
      }
    } catch (e) {}
  }

  return {
    namaUser,
    jenisKelamin,
    tglLahir
  };
}

/**
 * ACTION: Ambil semua soal quiz dari sheet QUIZ (dbQuiz.ods Google Sheet)
 * STRUKTUR KOLOM SHEET QUIZ (9 kolom):
 *   A (idx0) : NO.            = nomor urut soal
 *   B (idx1) : PERTANYAAN     = isi soal
 *   C (idx2) : JAWABAN        = penjelasan jawaban benar (tampil jika user salah jawab)
 *   D (idx3) : PEMBAHASAN     = pembahasan lengkap (tampil jika user salah jawab)
 *   E (idx4) : PILIHAN A      = pilihan ganda A
 *   F (idx5) : PILIHAN B      = pilihan ganda B
 *   G (idx6) : PILIHAN C      = pilihan ganda C
 *   H (idx7) : PILIHAN D      = pilihan ganda D
 *   I (idx8) : JAWABAN_BENAR  = HURUF pilihan yang benar (A/B/C/D) ATAU teks jawaban
 *
 * Kolom C (JAWABAN) dan D (PEMBAHASAN) ditampilkan di section "Review Soal Salah"
 * setelah user submit dan total nilai < 100, sebelum user mengulangi quiz.
 */
// Mengambil kuis pertanyaan.
function getQuizQuestions(param) {
  const callback = param.callback;
  try {
    if (!shQuiz) {
      const fallback = [{
          no: 1,
          pertanyaan: 'Apa nama program 10 hari dari BERATidealku?',
          jawabanBenar: 'A',
          pilihan: ['FIT Challenge', 'Diet Extreme', 'Workout 30 Hari', 'Program Sehat'],
          jawabanPenjelasan: 'Program ini dinamakan FIT Challenge, berfokus pada pembentukan pola hidup sehat selama 10 hari berturut-turut.',
          pembahasan: 'FIT Challenge adalah program unggulan dari BERATidealku untuk membangun kebiasaan nutrisi, olahraga, dan istirahat yang terukur.'
        },
        {
          no: 2,
          pertanyaan: 'Berapa hari durasi FIT Challenge Programme?',
          jawabanBenar: 'B',
          pilihan: ['7 hari', '10 hari', '14 hari', '30 hari'],
          jawabanPenjelasan: 'Durasi program FIT Challenge adalah 10 hari, karena penelitian menunjukkan kebiasaan baru mulai terbentuk dalam 10 hari.',
          pembahasan: '10 hari adalah periode yang cukup untuk mengukur progress awal: Hari-1 (baseline), Hari-5 (mid-check), dan Hari-10 (evaluasi akhir).'
        },
        {
          no: 3,
          pertanyaan: 'Manakah yang termasuk pola hidup SEHAT?',
          jawabanBenar: 'B',
          pilihan: ['Tidur larut malam', 'Olahraga teratur', 'Makan sembarangan',
            'Jarang minum air'
          ],
          jawabanPenjelasan: 'Olahraga teratur meningkatkan metabolisme dan daya tahan tubuh, sedangkan 3 pilihan lain adalah pola hidup tidak sehat.',
          pembahasan: 'WHO merekomendasikan aktivitas fisik minimal 150 menit/minggu intensitas sedang (setara 20-30 menit/hari). Olahraga kardio + strength = kombinasi terbaik.'
        },
        {
          no: 4,
          pertanyaan: 'Sarapan sebaiknya mengandung nutrisi apa?',
          jawabanBenar: 'B',
          pilihan: ['Gula & Lemak', 'Protein & Karbohidrat', 'Kafein tinggi',
            'Hanya air putih'
          ],
          jawabanPenjelasan: 'Protein membangun otot (30% kalori) dan karbohidrat memberi energi otak (40% kalori) — kombinasi terbaik untuk mulai hari.',
          pembahasan: 'Contoh sarapan ideal: nasi/roti (karbo) + telur dada ayam/tahu (protein) + buah (serat) = nutrisi lengkap, tidak lapar cepat sebelum jam makan siang.'
        },
        {
          no: 5,
          pertanyaan: 'Berapa gelas air putih sebaiknya diminum per hari?',
          jawabanBenar: 'C',
          pilihan: ['2-3 gelas', '4-5 gelas', '8-15 gelas', '20 gelas'],
          jawabanPenjelasan: 'Kebutuhan cairan harian orang dewasa: 2-3 liter setara dengan 8-15 gelas (ukuran gelas 200-250ml), disesuaikan berat badan dan aktivitas.',
          pembahasan: 'Minum air sebelum makan dapat membantu kontrol nafsu makan. Hindari minuman manis (lebih dari 25gr gula/hari meningkatkan risiko diabetes tipe 2).'
        },
        {
          no: 6,
          pertanyaan: 'Durasi olahraga yang dianjurkan per hari?',
          jawabanBenar: 'B',
          pilihan: ['1-2 menit', '20-30 menit', '3-5 jam', 'Tidak usah olahraga'],
          jawabanPenjelasan: '20-30 menit olahraga intensitas sedang (jalan cepat, lari, bersepeda, senam) per hari sudah memenuhi standar kesehatan minimal.',
          pembahasan: 'Jika Anda sibuk, bagi menjadi 2 sesi: 15 menit pagi sebelum beraktivitas + 15 menit sore setelah pulang kerja. Konsistensi > durasi panjang tapi sesekali.'
        },
        {
          no: 7,
          pertanyaan: 'Istirahat tidur yang baik berapa jam?',
          jawabanBenar: 'C',
          pilihan: ['1-2 jam', '3-4 jam', '6-8 jam', '12 jam'],
          jawabanPenjelasan: 'Orang dewasa membutuhkan 6-8 jam tidur berkualitas setiap malam. Tidur kurang dari 6 jam meningkatkan hormon stres (kortisol).',
          pembahasan: 'Tidur adalah masa recovery otot dan konsolidasi memori. Tidur <6 jam/hari berisiko obesitas 2x lipat karena leptin (hormon kenyang) turun 18% dan ghrelin (hormon lapar) naik 23%.'
        },
        {
          no: 8,
          pertanyaan: 'Komposisi nutrisi seimbang: Karbohidrat, Protein, Lemak?',
          jawabanBenar: 'B',
          pilihan: ['10% 20% 70%', '40% 30% 30%', '50% 50% 0%', 'Semua lemak'],
          jawabanPenjelasan: 'Komposisi 40% karbo (energi), 30% protein (pembangun), 30% lemak sehat (hormon) = distribusi gizi paling seimbang untuk program fat loss.',
          pembahasan: 'Ini adalah formula dasar program FIT Challenge: karbo = nasi merah/ubi/roti gandum, protein = dada ayam/telur/tahu tempe, lemak = minyak zaitun/alpukat/kacang-kacangan.'
        },
        {
          no: 9,
          pertanyaan: 'FIT Challenge by BERATidealku bertujuan untuk?',
          jawabanBenar: 'B',
          pilihan: ['Menghabiskan uang', 'Pola hidup sehat', 'Tidur seharian', 'Main game'],
          jawabanPenjelasan: 'FIT Challenge membangun kebiasaan baru (mindset, nutrisi, olahraga, istirahat) untuk mencapai dan mempertahankan berat badan IDEAL jangka panjang.',
          pembahasan: 'Bukan program diet cepat (yoyo effect). Peserta diajarkan tracking progress, mencatat asupan makanan, dan memilih nutrisi yang bisa diaplikasikan SEUMUR HIDUP, bukan cuma 10 hari.'
        },
        {
          no: 10,
          pertanyaan: 'Data tracking dilakukan di hari ke berapa saja?',
          jawabanBenar: 'B',
          pilihan: ['Hanya hari 1', '1, 5 dan 10', 'Setiap jam', 'Tidak pernah'],
          jawabanPenjelasan: 'Tracking berat badan, ukuran lingkar perut, dan catatan harian diisi di Hari 1 (baseline), Hari 5 (mid-check koreksi), dan Hari 10 (evaluasi hasil).',
          pembahasan: 'Kenapa tidak setiap hari? Fluktuasi berat badan 0,5-1kg/hari adalah normal (cairan tubuh, pencernaan). Tracking 1/5/10 memberikan data valid tanpa membuat stres peserta.'
        },
        {
          no: 11,
          pertanyaan: 'Makan malam idealnya sebelum jam berapa?',
          jawabanBenar: 'B',
          pilihan: ['Tengah malam', 'Sebelum jam 19.00', 'Setelah jam 22.00',
            'Sembarang jam'],
          jawabanPenjelasan: 'Makan sebelum jam 19.00 memberi waktu 3-4 jam bagi lambung mencerna sebelum tidur, sehingga mencegah naik asam lambung (GERD) dan penumpukan lemak di perut.',
          pembahasan: 'Jika harus makan malam terlambat (>19.00), kurangi porsi ½ dan pilih karbo rendah + protein ringan: contoh telur rebus + timun, atau sup sayuran. Hindari gorengan dan pedas sebelum tidur.'
        },
        {
          no: 12,
          pertanyaan: 'Olahraga jalan cepat termasuk jenis?',
          jawabanBenar: 'A',
          pilihan: ['Kardio', 'Resisten', 'Angkat besi', 'Berenang saja'],
          jawabanPenjelasan: 'Jalan cepat (5-6 km/jam) adalah olahraga kardiovaskular (kardio) paling mudah, murah, dan berisiko rendah cedera dibanding lari.',
          pembahasan: 'Kardio meningkatkan detak jantung 60-85% dari maksimal, membakar lemak, dan memperkuat jantung-paru. Kombinasikan kardio 5x/minggu + latihan beban (resisten) 2x/minggu = hasil maksimal.'
        }
      ];
      return createJSONPResponse(callback, {
        status: 'success',
        source: 'fallback',
        questions: fallback,
        message: 'Menggunakan soal default. Segera isi DB_QUIZ & sheet QUIZ (9 kolom) untuk soal custom.'
      });
    }

    const vals = shQuiz.getDataRange().getValues();
    const questions = [];
    for (let i = 1; i < vals.length; i++) {
      const no = vals[i][0]; // A
      const pertanyaan = vals[i][1]; // B
      const jawabanPenjel = vals[i][2]; // C = JAWABAN (penjelasan)
      const pembahasan = vals[i][3]; // D = PEMBAHASAN
      const pilA = vals[i][4]; // E = PILIHAN A
      const pilB = vals[i][5]; // F = PILIHAN B
      const pilC = vals[i][6]; // G = PILIHAN C
      const pilD = vals[i][7]; // H = PILIHAN D
      const jawabanBenar = vals[i][8]; // I = JAWABAN_BENAR (huruf/teks)

      if (!pertanyaan || String(pertanyaan).trim() === '') continue;

      const pilihan = [];
      if (pilA !== undefined && String(pilA).trim() !== '') pilihan.push(pilA);
      if (pilB !== undefined && String(pilB).trim() !== '') pilihan.push(pilB);
      if (pilC !== undefined && String(pilC).trim() !== '') pilihan.push(pilC);
      if (pilD !== undefined && String(pilD).trim() !== '') pilihan.push(pilD);

      questions.push({
        no: no ? no : (questions.length + 1),
        pertanyaan: String(pertanyaan),
        jawabanBenar: jawabanBenar !== undefined ? String(jawabanBenar) : '',
        pilihan: pilihan,
        jawabanPenjelasan: jawabanPenjel ? String(jawabanPenjel) : '',
        pembahasan: pembahasan ? String(pembahasan) : ''
      });
    }

    return createJSONPResponse(callback, {
      status: 'success',
      source: 'sheet',
      questions: questions
    });

  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

/**
 * ACTION: Ambil data user (nama, jenisKelamin, tglLahir) untuk keperluan sertifikat
 * Dicari dari DATAKONSUMEN berdasarkan userId, fallback ke PROGRAM & TabelUser
 */
// Mengambil pengguna untuk sertifikat.
function getUserForSertifikat(param) {
  const callback = param.callback;
  try {
    const userId = param.userId;
    if (!userId) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'userId tidak disertakan'
      });
    }

    let namaUser = '',
      jenisKelamin = '',
      tglLahir = '';
    let rowKonsumen = findKonsumenRowByUserId(userId);

    if (rowKonsumen !== -1 && shDataKonsumen) {
      // Data dari DATAKONSUMEN:
      // E(idx4)=nama, N(idx13)=jenisKelamin, O(idx14)=tglLahir, R(idx17)=downloadSertifikat
      const row = shDataKonsumen.getRange(rowKonsumen, 1, 1, 20).getValues()[0];
      namaUser = String(row[4] || ''); // E
      jenisKelamin = String(row[13] || ''); // N
      tglLahir = row[14] || ''; // O (bisa Date)
    } else {
      // Fallback dari PROGRAM + TabelUser
      const fb = fallbackUserDataFromDb(userId);
      namaUser = fb.namaUser;
      jenisKelamin = fb.jenisKelamin;
      tglLahir = fb.tglLahir;
    }

    // Cek apakah sudah pernah download (kolom R / idx17 di DATAKONSUMEN ada isinya)
    let sudahDownload = false;
    let linkSertifikatSudahAda = '';
    if (rowKonsumen !== -1 && shDataKonsumen) {
      const v = shDataKonsumen.getRange(rowKonsumen, 18).getValue(); // R
      if (v && String(v).trim() !== '') {
        sudahDownload = true;
        linkSertifikatSudahAda = String(v);
      }
    }

    return createJSONPResponse(callback, {
      status: 'success',
      userId: userId,
      namaUser: namaUser,
      jenisKelamin: jenisKelamin,
      tglLahir: tglLahir instanceof Date ?
        Utilities.formatDate(tglLahir, Session.getScriptTimeZone(), 'dd/MM/yyyy') : (
          tglLahir ? String(tglLahir) : ''),
      sudahDownload: sudahDownload,
      linkSertifikat: linkSertifikatSudahAda
    });

  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

/**
 * ACTION: Proses download sertifikat
 *   - Cari file sertifikat di folder SERTIFIKAT dengan nama: {namaFormat}-{tglLahirFormat}.png
 *   - Simpan/update ke DATAKONSUMEN kolom M(userId), N(jenisKelamin), O(tglLahir), R(linkDrive), S(Status eCourse="OK")
 *   - Return link download
 */
// Memproses download sertifikat.
function prosesDownloadSertifikat(param) {
  const callback = param.callback;
  try {
    const userId = param.userId;
    if (!userId) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'userId tidak disertakan'
      });
    }

    // 1. Ambil data user
    let namaUser = '',
      jenisKelamin = '',
      tglLahir = '';
    let rowKonsumen = findKonsumenRowByUserId(userId);

    if (rowKonsumen !== -1 && shDataKonsumen) {
      const row = shDataKonsumen.getRange(rowKonsumen, 1, 1, 20).getValues()[0];
      namaUser = String(row[4] || '');
      jenisKelamin = String(row[13] || '');
      tglLahir = row[14] || '';
    } else {
      const fb = fallbackUserDataFromDb(userId);
      namaUser = fb.namaUser;
      jenisKelamin = fb.jenisKelamin;
      tglLahir = fb.tglLahir;
    }

    // Jika ada parameter override dari frontend (user input manual)
    if (param.namaUserOverride && String(param.namaUserOverride).trim() !== '') {
      namaUser = String(param.namaUserOverride);
    }
    if (param.jenisKelaminOverride && String(param.jenisKelaminOverride).trim() !== '') {
      jenisKelamin = String(param.jenisKelaminOverride);
    }
    if (param.tglLahirOverride && String(param.tglLahirOverride).trim() !== '') {
      tglLahir = String(param.tglLahirOverride);
    }

    // 2. Build nama file sertifikat
    const namaFilePart1 = formatNamaFileUser(namaUser);
    const tglLahirPart = formatTanggalLahirFile(tglLahir);

    if (!namaFilePart1 || !tglLahirPart) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'Data nama/tgl lahir tidak lengkap untuk mencari sertifikat. ' +
          'namaFile=' + namaFilePart1 + ', tglLahirFormat=' + tglLahirPart
      });
    }

    const namaFileTarget = namaFilePart1 + '-' + tglLahirPart + '.png';

    // 3. Cari file di folder SERTIFIKAT
    let fileUrl = '',
      fileDownloadUrl = '',
      fileId = '';
    if (!folderSERTIFIKAT) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'Folder SERTIFIKAT tidak dapat diakses.'
      });
    }
    if (folderSERTIFIKAT) {
      try {
        // Cari exact match berdasarkan nama
        const files = folderSERTIFIKAT.getFilesByName(namaFileTarget);
        if (files.hasNext()) {
          const f = files.next();
          fileId = f.getId();
          fileUrl = f.getUrl();
          // URL download langsung (webContentLink untuk non-Google Docs, untuk png/jpg bisa pakai uc?export=download)
          fileDownloadUrl = 'https://drive.google.com/uc?id=' + fileId + '&export=download';
        } else {
          // Fallback: cari dengan contains (jika extension berbeda / prefix cocok)
          const allFiles = folderSERTIFIKAT.getFiles();
          const prefixTarget = namaFilePart1 + '-' + tglLahirPart;
          while (allFiles.hasNext()) {
            const f = allFiles.next();
            if (String(f.getName()).toLowerCase().indexOf(prefixTarget.toLowerCase()) === 0) {
              fileId = f.getId();
              fileUrl = f.getUrl();
              fileDownloadUrl = 'https://drive.google.com/uc?id=' + fileId +
              '&export=download';
              break;
            }
          }
        }
      } catch (fileErr) {
        console.error('Gagal cari file sertifikat:', fileErr);
      }
    }

    if (!fileId) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'Sertifikat dengan nama file "' + namaFileTarget +
          '" tidak ditemukan di folder SERTIFIKAT. ' +
          'Mohon periksa nama user & tanggal lahir anda.'
      });
    }

    // 4. Simpan ke DATAKONSUMEN
    // Pastikan row ada di DATAKONSUMEN (jika belum ada, append row baru; jika ada update)
    const tglLahirStr = (tglLahir instanceof Date) ? tglLahir : String(tglLahir || '');

    if (shDataKonsumen) {
      if (rowKonsumen === -1) {
        // Buat row baru minimal terisi kolom M,N,O,R (lainnya kosong)
        const fieldsLen = getDataKonsumenFieldNames_().length;
        const newRow = new Array(fieldsLen).fill('');
        newRow[12] = userId; // M  idx12 = userId
        newRow[13] = jenisKelamin; // N  idx13 = jenisKelamin
        newRow[14] = tglLahirStr; // O  idx14 = tglLahir
        newRow[17] = fileUrl; // R  idx17 = downloadSertifikat (link Drive)
        newRow[18] = "OK"; // S  idx18 = Status eCourse
        if (!newRow[4] && namaUser) newRow[4] = namaUser; // E idx4 = nama
        shDataKonsumen.appendRow(newRow);
      } else {
        // Update row yang sudah ada
        const sheet = shDataKonsumen;
        sheet.getRange(rowKonsumen, 13).setValue(userId); // M
        if (jenisKelamin) sheet.getRange(rowKonsumen, 14).setValue(jenisKelamin); // N
        if (tglLahirStr) sheet.getRange(rowKonsumen, 15).setValue(tglLahirStr); // O
        sheet.getRange(rowKonsumen, 18).setValue(fileUrl); // R
        sheet.getRange(rowKonsumen, 19).setValue("OK"); // S - Status eCourse
      }
    }

    return createJSONPResponse(callback, {
      status: 'success',
      namaFile: namaFileTarget,
      fileUrl: fileUrl,
      downloadUrl: fileDownloadUrl,
      userIdTersimpan: userId,
      jenisKelamin: jenisKelamin,
      tglLahir: tglLahir instanceof Date ?
        Utilities.formatDate(tglLahir, Session.getScriptTimeZone(), 'dd/MM/yyyy') : (
          tglLahir ? String(tglLahir) : ''),
      linkDrive: fileUrl,
      message: 'Download sertifikat berhasil'
    });

  } catch (error) {
    return createJSONPResponse(callback, {
      status: 'error',
      message: error.toString()
    });
  }
}

/**************************
 * Helper untuk nama hari
 **************************/
// Mengambil hari nama.
function getHariName(hariKe) {
  var names = {
    1: 'Hari 1',
    5: 'Hari 5',
    10: 'Hari 10'
  };
  return names[hariKe] || 'Hari ' + hariKe;
}

/***************************************** 
/* KUMPULAN FUNGSI PERHITUNGAN KALKULASI *
/*****************************************/

/********************************************
/* Fungsi untuk menghitung seluruh parameter
/********************************************/
// Menghitung parameter.
function hitungParameter(data) {
  const bbIdeal = calculateBBIdeal(data.mTinggiBadan, data.mUmur);
  const imt = calculateIMT(data.mBeratBadan, data.mTinggiBadan);
  const lemakTubuh = calculateLemakTubuh(data.mBeratBadan, data.mTinggiBadan, data.mUmur, data
    .mJenisKelamin);
  const lemakPerut = calculateLemakPerut(data.mLingkarPerut);
  const massaOtot = calculateMassaOtot(data.mJenisKelamin, data.mBeratBadan);
  const bmr = calculateBMR(data.mBeratBadan, data.mTinggiBadan, data.mUmur, data
  .mJenisKelamin);
  const kalori = calculateKalori(bmr, data.mAktivitasFisik);
  const protein = calculateProtein(data.mBeratBadan, data.mJenisKelamin, data.mAktivitasFisik);
  const skor = calculateSkor(imt, lemakTubuh, lemakPerut, data.mJenisKelamin);
  return [bbIdeal, imt, lemakTubuh, lemakPerut, massaOtot, bmr, kalori, protein, skor];
}

/*********************************************
/* Fungsi untuk menghitung berat badan ideal *
/*********************************************/
// Menghitung bbideal.
function calculateBBIdeal(tinggi, umur) {
  if (umur >= 40) {
    return Number((tinggi - 100).toFixed(1));
  } else {
    return Number(((tinggi - 100) * 0.9).toFixed(1));
  }
}

/*******************************
/* Fungsi untuk menghitung IMT *
/*******************************/
// Menghitung indeks massa tubuh dari berat dan tinggi badan.
function calculateIMT(berat, tinggi) {
  const tinggiMeter = tinggi / 100;
  return (berat / (tinggiMeter * tinggiMeter)).toFixed(1);
}

/***************************************
/* Fungsi untuk menghitung Lemak Tubuh * 
/***************************************/
// Menghitung lemak tubuh.
function calculateLemakTubuh(berat, tinggi, umur, jenkel) {
  const tinggiMeter = tinggi / 100;
  const imt = berat / (tinggiMeter * tinggiMeter);
  let lemakTubuh;
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  if (jenkel === "Pria") {
    lemakTubuh = (1.2 * imt + 0.23 * umur - 10.8 - 5.4).toFixed(0);
  } else { // Asumsi Wanita jika bukan Pria
    lemakTubuh = (1.2 * imt + 0.23 * umur - 5.4 - 2).toFixed(0);
  }
  return (lemakTubuh);
}

/******************************************************
/* Fungsi untuk menghitung Lemak Perut (Lingkar Perut) *
/******************************************************/
// Menghitung lemak perut.
function calculateLemakPerut(lingkarPerut) {
  return parseFloat(lingkarPerut);
}

/****************************************************************
/* Fungsi Untuk Menghitung Massa Otot (Massa Tubuh Tanpa Lemak) *
/****************************************************************/
// Menghitung massa otot.
function calculateMassaOtot(jenkel, beratBadan) {
  beratBadan = Number(beratBadan);
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  if (jenkel === "Pria") {
    massaOtot = (0.8 * beratBadan).toFixed(0);
  } else { // Asumsi Wanita jika bukan Pria
    massaOtot = (0.7 * beratBadan).toFixed(0);
  }
  return (massaOtot);
}

/*******************************
/* Fungsi untuk menghitung BMR *
/*******************************/
// Menghitung BMR.
function calculateBMR(berat, tinggi, umur, jenkel) {
  if (jenkel === "Pria") {
    //return (88.362 + (13.397 * berat) + (4.799 * tinggi) - (5.677 * umur)).toFixed(0);
    bmr = (88.362 + (13.397 * berat) + (4.799 * tinggi) - (5.677 * umur)).toFixed(0);
  } else {
    //return (447.593 + (9.247 * berat) + (3.098 * tinggi) - (4.330 * umur)).toFixed(0);
    bmr = (447.593 + (9.247 * berat) + (3.098 * tinggi) - (4.330 * umur)).toFixed(0);
  }
  return (bmr);
}

/********************************************
/* Fungsi untuk menghitung kebutuhan Kalori *
/********************************************/
// Menghitung kalori.
function calculateKalori(bmr, aktivitas) {
  const faktor = {
    "Sedikit/Tidak Olahraga": 1.2,
    "Olahraga ringan 1-3 hari/minggu": 1.375,
    "Olahraga moderat 3-5 hari/minggu": 1.550,
    "Olahraga berat 6-7 hari per minggu": 1.725,
    "Olahraga sangat aktif + Kegiatan fisik": 1.9
  };
  kalori = (bmr * (faktor[aktivitas] || 1.2)).toFixed(0);
  return (kalori);
}

/*********************************************
/* Fungsi untuk menghitung kebutuhan Protein *
/*********************************************/
// Menghitung protein.
function calculateProtein(berat, jenkel, aktifitas) {
  const faktorProtein = {
    "Sedikit/Tidak Olahraga": jenkel === "Pria" ? 1.0 : 0.8,
    "Olahraga ringan 1-3 hari/minggu": jenkel === "Pria" ? 1.2 : 1.0,
    "Olahraga moderat 3-5 hari/minggu": jenkel === "Pria" ? 1.4 : 1.2,
    "Olahraga berat 6-7 hari per minggu": jenkel === "Pria" ? 1.6 : 1.4,
    "Olahraga sangat aktif + Kegiatan fisik": jenkel === "Pria" ? 2.0 : 1.8
  };
  protein = (berat * (faktorProtein[aktifitas] || 1.2)).toFixed(0);
  return (protein);
}

/**************************************
/* Fungsi untuk menghitung nilai skor *
/**************************************/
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

  if (jenkel === "Pria") {
    // Jika jenkel="pria" dan lemakTubuh = 10 sampai 20, maka skorLemakTubuh = 1
    if (lemakTubuh >= 10 && lemakTubuh <= 20) {
      skorLemakTubuh = 1;
    } else {
      skorLemakTubuh = 0;
    }
  } else if (jenkel === "Wanita") {
    // Jika jenkel="wanita" dan lemakTubuh = 18 sampai 28, maka skorLemakTubuh = 1
    if (lemakTubuh >= 18 && lemakTubuh <= 28) {
      skorLemakTubuh = 1;
    } else {
      skorLemakTubuh = 0;
    }
  }

  // 3. Perhitungan skor lemak perut
  if (jenkel === "Pria") {
    // Jika jenkel="pria" dan lemakPerut < 90, maka skorLemakPerut = 1
    if (lemakPerut < 90) {
      skorLemakPerut = 1;
    } else {
      skorLemakPerut = 0;
    }
  } else if (jenkel === "Wanita") {
    // Jika jenkel="wanita" dan lemakPerut < 80, maka skorLemakPerut = 1
    if (lemakPerut < 80) {
      skorLemakPerut = 1;
    } else {
      skorLemakPerut = 0;
    }
  }

  // Rumus skor = skorIMT + skorLemakTubuh + skorLemakPerut
  const skor = skorIMT + skorLemakTubuh + skorLemakPerut;
  return (skor);
}

/******************************************************************
 * TESTIMONI & FEEDBACK (saat user klik Tukar Point → redirect frmProduk)
 * 2 Aksi backend:
 *   A. getStatusTestimoni(userId)   → cek apakah user sudah pernah isi P/Q di DATAKONSUMEN
 *      - Jika sudah (kolom P atau Q non-empty) → return testimoniExists:true, maka frontend langsung redirect frmProduk.html tanpa buka modal
 *      - Jika belum → return testimoniExists:false, tampilkan modal TF
 *   B. simpanTestimoniFeedback(param)
 *      - Fix BUG ROW: findKonsumenRowByUserId() SUDAH return 1-based (L2666 return i+1) → JANGAN di +1 lagi!
 *      - Sebelum simpan → cek dulu kolom P/Q row tersebut: jika sudah terisi → skip simpan, return status='success' + testimoniExists:true (agar redirect saja)
 *      - Simpan ke kolom P (idx15=16 kolom 1-based) dan Q (idx16=17)
 ******************************************************************/
// Mengambil status testimoni.
function getStatusTestimoni(param) {
  const callback = param.callback || '';
  try {
    const userId = String(param.userId || '').trim();
    if (!userId) return createJSONPResponse(callback, {
      status: 'error',
      message: 'userId tidak ditemukan'
    });
    const rowKonsumen = findKonsumenRowByUserId(userId);
    if (rowKonsumen === -1 || !shDataKonsumen) {
      // Row tidak ada di DATAKONSUMEN → pastinya belum pernah isi
      return createJSONPResponse(callback, {
        status: 'success',
        testimoniExists: false
      });
    }
    // Cek kolom P (1-based = 16) dan Q (17): jika salah satu non-empty → dianggap sudah isi
    const selP = shDataKonsumen.getRange(rowKonsumen, 16).getValue();
    const selQ = shDataKonsumen.getRange(rowKonsumen, 17).getValue();
    const isiP = (selP != null && String(selP).trim() !== '');
    const isiQ = (selQ != null && String(selQ).trim() !== '');
    const sudahIsi = isiP || isiQ;
    return createJSONPResponse(callback, {
      status: 'success',
      testimoniExists: sudahIsi,
      kolomP_isi: isiP,
      kolomQ_isi: isiQ
    });
  } catch (err) {
    console.error('[getStatusTestimoni] error:', err);
    return createJSONPResponse(callback, {
      status: 'error',
      testimoniExists: false,
      message: String(err.message || err)
    });
  }
}

// Menyimpan testimoni feedback.
function simpanTestimoniFeedback(param) {
  const callback = param.callback || '';
  const PESAN_UMUM =
  'Isi terlebih data testimoni / Feedback'; // KALIMAT BARU USER (sinkron frontend tfMessageBox)
  try {
    const userId = String(param.userId || '').trim();
    let testimoni = String(param.testimoni || '').trim();
    let feedback = String(param.feedback || '').trim();
    if (!userId) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'User ID tidak ditemukan. Silakan login kembali.'
      });
    }
    // ⚠️ SEMUA validasi field diseragamkan ke PESAN UMUM (sesuai user request: SATU pesan saja, tidak boleh ada variasi)
    if (!testimoni || !feedback) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: PESAN_UMUM
      });
    }
    if (testimoni.length < 10 || feedback.length < 10) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: PESAN_UMUM
      });
    }
    if (testimoni.length > 3000) testimoni = testimoni.slice(0, 2997) + '...';
    if (feedback.length > 2000) feedback = feedback.slice(0, 1997) + '...';

    if (!shDataKonsumen) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'Sheet DATAKONSUMEN tidak tersedia. Hubungi admin.'
      });
    }

    let rowKonsumen = findKonsumenRowByUserId(userId);
    if (rowKonsumen !== -1) {
      const cekP = String(shDataKonsumen.getRange(rowKonsumen, 16).getValue() || '')
    .trim(); // P = 16 1-based
      const cekQ = String(shDataKonsumen.getRange(rowKonsumen, 17).getValue() || '')
    .trim(); // Q = 17 1-based
      if (cekP !== '' || cekQ !== '') {
        return createJSONPResponse(callback, {
          status: 'success',
          testimoniExists: true,
          skipSimpan: true,
          message: 'Sudah pernah mengisi. Membuka katalog produk...'
        });
      }
    }
    if (rowKonsumen === -1) {
      const fallback = fallbackUserDataFromDb(userId);
      const jenisKelamin = fallback.jenisKelamin || '';
      const tglLahir = fallback.tglLahir || '';
      const fieldsLen = getDataKonsumenFieldNames_().length;
      const newRow = new Array(fieldsLen).fill('');
      newRow[12] = userId;
      newRow[13] = jenisKelamin;
      newRow[14] = tglLahir;
      newRow[15] = testimoni;
      newRow[16] = feedback;
      shDataKonsumen.appendRow(newRow);
      return createJSONPResponse(callback, {
        status: 'success',
        message: 'Data berhasil terkirim',
        testimoniExists: false,
        rowBaruDibuat: true
      });
    }
    const rowIndex_1based = rowKonsumen;
    shDataKonsumen.getRange(rowIndex_1based, 16, 1, 2).setValues([
      [testimoni, feedback]
    ]);
    return createJSONPResponse(callback, {
      status: 'success',
      message: 'Data berhasil terkirim',
      testimoniExists: false,
      rowBaruDibuat: false
    });
  } catch (err) {
    console.error('[simpanTestimoniFeedback] error:', err);
    return createJSONPResponse(callback, {
      status: 'error',
      message: 'Terjadi kesalahan saat menyimpan: ' + (err.message || String(err))
    });
  }
}

/**********************************************************************************
 * FITUR PEMESANAN PRODUK BERATIDEAL (estihtoolsBeratideal.html)
 * Digunakan oleh frontend js/jsEstihTools.js -> initPesananContext() via JSONP
 *   action = getPesananContextByUserId
 *   params = userId, callback
 *
 * Return: {
 *   status: 'success'|'error',
 *   level: 'peserta'|'member' (dari shTabelUser kolom F idx4),
 *   totalPoint: number (SUM kolom AZ dari semua row PROGRAM milik userId — AZ=52 kolom 1-based = idx51)
 *   namaKonsumen: string,
 *   hpKonsumen: string,
 *   namaSponsor: string (dari DATAKONSUMEN kolom U idx20),
 *   hpSponsor: string   (dari DATAKONSUMEN kolom V idx21)
 * }
 * Mapping sheet struktur (PENTING — JANGAN salah indeks):
 *   - DB_USER / TABELUSER (shTabelUser): 0=A userId, 1=B nama, 2=C email, 3=D hp, 4=E pass, 5=F level
 *   - DATAKONSUMEN (shDataKonsumen): idx12=M userId, 20=U namaSponsor, 21=V hpSponsor
 *   - PROGRAM (shProgram): kolom 1-based ke-52 (AZ) = Total Point per modul hari (digunakan completeModul L1107)
 **********************************************************************************/
// Mengambil pesanan context berdasarkan pengguna id.
function getPesananContextByUserId(param) {
  const callback = param.callback || '';
  try {
    const userId = String(param.userId || '').trim();
    if (!userId) {
      return createJSONPResponse(callback, {
        status: 'error',
        message: 'userId tidak ditemukan. Silakan login kembali.',
        level: 'peserta',
        totalPoint: 0,
        namaKonsumen: '',
        hpKonsumen: '',
        namaSponsor: '',
        hpSponsor: ''
      });
    }

    // ---------------------------------------------------------------
    // 1. Cari user di TABELUSER (DB_USER) untuk dapat level + nama/hp
    // ---------------------------------------------------------------
    let level = 'peserta';
    let namaKonsumen = '';
    let hpKonsumen = '';
    let userDitemukanDiTabelUser = false;

    if (shTabelUser) {
      try {
        const dataUser = shTabelUser.getDataRange().getValues();
        if (dataUser && dataUser.length > 1) {
          for (let i = 1; i < dataUser.length; i++) {
            const row = dataUser[i];
            if (!row || !row[0]) continue;
            if (String(row[0]).trim() === userId) {
              userDitemukanDiTabelUser = true;
              namaKonsumen = String(row[1] || '').trim(); // B = nama
              hpKonsumen = String(row[3] || '').trim(); // D = hp
              const lvRaw = String(row[5] || '').trim().toLowerCase(); // F = level
              if (lvRaw === 'member' || lvRaw === 'anggota' || lvRaw === 'sponsor') {
                level = 'member';
              } else {
                level = 'peserta';
              }
              break;
            }
          }
        }
      } catch (eTbl) {
        console.warn('[getPesananContextByUserId] gagal baca TABELUSER:', eTbl);
      }
    }

    // ---------------------------------------------------------------
    // 2. Cari namaSponsor + hpSponsor di DATAKONSUMEN (sesi 1: kolom U/V)
    //    Fallback: cek di TABELUSER berdasarkan nama dari sponsorField
    // ---------------------------------------------------------------
    let namaSponsor = '';
    let hpSponsor = '';

    if (shDataKonsumen) {
      try {
        const dataKon = shDataKonsumen.getDataRange().getValues();
        if (dataKon && dataKon.length > 1) {
          for (let i = 1; i < dataKon.length; i++) {
            const row = dataKon[i];
            if (!row || !row[12]) continue; // M = userId idx12
            if (String(row[12]).trim() === userId) {
              namaSponsor = String(row[20] || '').trim(); // U idx20
              hpSponsor = String(row[21] || '').trim(); // V idx21
              // Fallback isi nama/hp konsumen jika TABELUSER tidak punya
              if (!namaKonsumen) namaKonsumen = String(row[1] || '').trim(); // B namaKonsumen
              if (!hpKonsumen) hpKonsumen = String(row[4] || '').trim(); // E hpKonsumen
              break;
            }
          }
        }
      } catch (eKon) {
        console.warn('[getPesananContextByUserId] gagal baca DATAKONSUMEN:', eKon);
      }
    }

    // Jika namaSponsor ada tapi hpSponsor kosong → coba cari hp dari TABELUSER by namaSponsor
    if (namaSponsor && !hpSponsor && shTabelUser) {
      try {
        const dataUser2 = shTabelUser.getDataRange().getValues();
        for (let i = 1; i < dataUser2.length; i++) {
          const row = dataUser2[i];
          if (!row || !row[1]) continue;
          if (String(row[1]).trim().toLowerCase() === namaSponsor.toLowerCase()) {
            hpSponsor = String(row[3] || '').trim(); // D = hp
            break;
          }
        }
      } catch (e2) {}
    }

    // ---------------------------------------------------------------
    // 3. Hitung totalPoint = SUM kolom AZ (idx51) PROGRAM milik userId
    //    (completeModul L1107 simpan point ke kolom AZ = 1-based ke-52)
    // ---------------------------------------------------------------
    let totalPoint = 0;
    if (shProgram) {
      try {
        const dataProg = shProgram.getDataRange().getValues();
        if (dataProg && dataProg.length > 1) {
          for (let i = 1; i < dataProg.length; i++) {
            const row = dataProg[i];
            if (!row || !row[1]) continue; // asumsi B = userId (kolom ke-2 PROGRAM)
            // Coba scan 3 kolom pertama (A/B/C) untuk mencari userId
            let match = false;
            for (let c = 0; c < Math.min(5, row.length); c++) {
              if (row[c] && String(row[c]).trim() === userId) {
                match = true;
                break;
              }
            }
            if (match && row[51] !== undefined && row[51] !== null && row[51] !== '') {
              const p = Number(row[51]);
              if (!isNaN(p) && p > 0) totalPoint += p;
            }
          }
        }
      } catch (eProg) {
        console.warn('[getPesananContextByUserId] gagal hitung PROGRAM point:', eProg);
      }
    }

    // Fallback level: bila userId tidak ditemukan di TABELUSER → default 'peserta'
    if (!userDitemukanDiTabelUser) {
      level = 'peserta';
    }

    return createJSONPResponse(callback, {
      status: 'success',
      level: level,
      totalPoint: totalPoint,
      namaKonsumen: namaKonsumen,
      hpKonsumen: hpKonsumen,
      namaSponsor: namaSponsor,
      hpSponsor: hpSponsor
    });
  } catch (err) {
    console.error('[getPesananContextByUserId] error:', err);
    return createJSONPResponse(callback, {
      status: 'error',
      message: 'Terjadi kesalahan server: ' + (err.message || String(err)),
      level: 'peserta',
      totalPoint: 0,
      namaKonsumen: '',
      hpKonsumen: '',
      namaSponsor: '',
      hpSponsor: ''
    });
  }
}