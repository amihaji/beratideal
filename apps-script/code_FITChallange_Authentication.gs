// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*======================================================================
 * BERATIDEALKU | FIT CHALLENGE     R45     21 Desember 2026
 * 04 / 15     Authentication.gs
 * Akun, hak akses dan pemeriksaan kata sandi
 *
 *   account30_
 *   verify30_
 *   login30_
 *
 * R44 mempertahankan data Water lama. R45 memisahkan tugas dan dokumentasi.
 ======================================================================*/
/**
 * Mencari satu akun aktif di TabelUser dan memeriksa izin peran.
 * Masukan: login adalah ID yang sudah dinormalisasi. withPassword hanya untuk autentikasi.
 * Hasil: Profil akun atau null jika akses tidak sah.
 */
// Menentukan akun melalui sheet_().
function account30_(login, withPassword = false) {
  const tab = sheet_('TabelUser', userDB26);
  const lastRow = tab.getLastRow();
  if (lastRow < 2) {
    return null;
  }
  const ids = tab.getRange(2, 1, lastRow - 1, 1).getDisplayValues();
  const matches = ids
    .map((r, i) => (norm_(r[0]) === login ? i + 2 : 0))
    .filter(Boolean);
  if (matches.length !== 1) {
    return null;
  }
  const i = matches[0];
  const row = tab.getRange(i, 1, 1, 20).getDisplayValues()[0];
  const role = norm_(row[5]);
  const fields = [
    'aksesLogin',
    'aksesFitChallange',
    'aksesFitTracker',
    'aksesProgram',
    'aksesAnalisa',
    'aksesDataPeserta',
    'aksesFollowWe',
    'aksesFollowCrm',
    'aksesReferral',
    'aksesPendaftaran',
    'aksesSetup',
    'aksesLogNotif',
    'aksesCoach'
  ];
  // Baca hak akses dari kolom H dan seterusnya.
  const access = {};
  fields.forEach((field, j) => (access[field] = norm_(row[7 + j]) === 'y' ? 'Y' : 'N'));
  if (!['admin', 'member', 'peserta'].includes(role) || access.aksesLogin !== 'Y') {
    return null;
  }
  if (
    role === 'peserta'
      ? access.aksesFitChallange !== 'Y'
      : !fields.slice(2, 12).some((k) => access[k] === 'Y')
  ) {
    return null;
  }
  if (norm_(row[0]) !== login) {
    return null;
  }
  const user = {
    id: 'r32.' + login,
    name: row[1] || login,
    role,
    access,
    userId: row[0],
    userHP: row[3]
  };
  if (withPassword) {
    user.verifier = row[4];
  }
  return user;
}

/**
 * Memeriksa kecocokan sandi sesuai format data akun.
 * Masukan: saved adalah nilai tersimpan dan pass adalah masukan pengguna.
 * Hasil: true bila cocok, false bila ditolak.
 */
// Menguji kondisi saved === pass.
function verify30_(saved, pass) {
  if (!saved || !pass) {
    return false;
  }
  // Kolom E dapat memuat hasil bcrypt.
  if (/^\$2[aby]\$/.test(saved)) {
    if (
      !/^\$2[aby]\$1[0-4]\$[./A-Za-z0-9]{53}$/.test(saved) ||
      Utilities.newBlob(pass).getBytes().length > 72
    ) {
      return false;
    }
    return bcrypt30_.compareSync(pass, saved);
  }
  // Dukung format lama. Jangan tulis kata sandi ke cache.
  return saved === pass;
}

/**
 * Membatasi percobaan masuk dan membuat sesi setelah akun diverifikasi.
 * Masukan: request memuat ID dan sandi, cache menyimpan sesi, binding menandai jenis klien.
 * Hasil: Status berhasil dan token sesi.
 */
// Memeriksa data masuk pengguna.
function login30_(request, cache, binding) {
  const login = typeof request.id === 'string' ? norm_(request.id) : '';
  require_(
    !request.demo &&
      login &&
      !['baru', 'selesai'].includes(login) &&
      login.length <= 80 &&
      typeof request.pass === 'string' &&
      request.pass.length > 0 &&
      request.pass !== 'fit123' &&
      request.pass.length <= 256,
    deny30_
  );
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    // Hitung kegagalan per akun. Login berhasil menghapus penghitung.
    const rc = CacheService.getScriptCache();
    const key = 'uid32.attempt.' + login;
    const count = Number(rc.get(key) || 0);
    require_(count < 5, 'Terlalu banyak percobaan. Coba lagi dalam 10 menit.');
    const user = account30_(login, true);
    if (!user || !verify30_(user.verifier, request.pass)) {
      rc.put(key, String(count + 1), 600);
      require_(false, deny30_);
    }
    rc.remove(key);
    const token = Utilities.getUuid() + Utilities.getUuid();
    // Sesi disimpan selama satu jam. Jangan mencatat token ke log.
    cache.put(
      'uid34.session.' + token,
      JSON.stringify({
        id: user.id,
        role: user.role,
        binding,
        until: Date.now() + 3600000
      }),
      3600
    );
    return {
      ok: true,
      token
    };
  } finally {
    lock.releaseLock();
  }
}
