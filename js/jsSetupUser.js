// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
/*******************************************
SETUP USER 
- DATABASE : dbUser (TabelUser dan LogNotif)
TABELUSER
- Membuat user,Edit, Delete 
- Kirim notification ke user
- Mengatur level user
LOGNOTIF:
- Log User
*******************************************/

// ********* Deklarasi  Public **********
let confirmCallback = null;
let confirmModal = null;
let pesanModalTimer = null;
let currentLogNotifFilter = 'SEMUA';
let setupUserRowsCache = [];
const setupUserFieldTooltips = {
  userId: 'User ID.',
  userName: 'Nama user.',
  userEmail: 'Email user.',
  userHP: 'Nomor handphone user.',
  userPass: 'Password user.',
  userLevel: 'Level akses user.',
  userSalah: 'Jumlah salah login.'
};
// **************************************

// ********* Modal Konfirmasi Kustom **********
// Menampilkan confirm.
function showConfirm(message, title = 'Konfirmasi') {
  return new Promise((resolve) => {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;

    if (!confirmModal) {
      confirmModal = new bootstrap.Modal(document.getElementById('modalConfirm'));
    }
    // Remove previous event listeners
    const okBtn = document.getElementById('confirmOkBtn');
    const newOkBtn = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newOkBtn, okBtn);
    const cancelBtn = document.getElementById('confirmCancelBtn');
    const newCancelBtn = cancelBtn.cloneNode(true);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

    // Add new event listeners
    newOkBtn.addEventListener('click', () => {
      confirmModal.hide();
      resolve(true);
    });
    newCancelBtn.addEventListener('click', () => {
      confirmModal.hide();
      resolve(false);
    });

    confirmModal.show();
  });
}

// **********************************
// Tampilkan Spinner Loading Overlay
// **************************************
// Menampilkan loading.
function showLoading(show, target = 'user') {
  const overlayId = target === 'log' ? 'loadingOverlayLog' : 'loadingOverlayUser';
  const overlay = document.getElementById(overlayId);
  if (overlay) overlay.style.display = show ? 'flex' : 'none';
}

// *************************************
// Fungsi untuk load awal Tabel User id
// *************************************
document.addEventListener('DOMContentLoaded', loadUserTable);
document.getElementById('addUserButton').addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ () => {
  const modalUser = document.getElementById('modalUser');
  modalUser.setAttribute('data-mode', 'add');
  document.getElementById('mode').value = 'add';
  document.getElementById('userForm').reset();
  document.getElementById('userId').disabled = false;
  document.getElementById('judulModal').textContent = 'INPUT USER';

  // Reset radio buttons (akses) to default (Yes for all)
  document.querySelectorAll('input[type="radio"][name^="akses"]').forEach((radio) => {
    if (radio.value === 'Y') radio.checked = true;
  });

  new bootstrap.Modal(modalUser).show();
  if (typeof prepareManagedModalFieldTooltips === 'function') {
    setTimeout(function () {
      prepareManagedModalFieldTooltips(modalUser, setupUserFieldTooltips);
    }, 150);
  }
});

const setupFilterButtonEl = document.getElementById('setupFilterButton');
if (setupFilterButtonEl)
  setupFilterButtonEl.addEventListener('click', applySetupUserFilter);
const setupFilterNamaEl = document.getElementById('setupFilterNama');
if (setupFilterNamaEl) {
  setupFilterNamaEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applySetupUserFilter();
    }
  });
}

// Menyeragamkan setup pengguna keyword.
function normalizeSetupUserKeyword(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

// Menampilkan pengguna tabel baris.
function renderUserTableRows(rows) {
  const tbody = document.getElementById('userTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  if (!rows || rows.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="20" style="text-align:center;">Tidak ada data user.</td></tr>';
    return;
  }

  rows.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (row) => {
    // Pastikan row memiliki cukup data
    // Format data dari server: [userId, nama, email, hp, pass, level, salah,
    // login, fitchallange, fittracker, program, analisa, datapeserta,
    // followwe, followcrm, referral, pendaftaran, setup, lognotif, coach]
    // Total 20 kolom (19 data + 1 aksi)
    const userId = row[0] || '';
    const namaUser = row[1] || '';
    const emailUser = row[2] || '';
    const hpUser = row[3] || '';
    const passUser = row[4] || '';
    const levelUser = row[5] || '';
    const salah = row[6] || '0';
    const login = row[7] || 'N';
    const fitchallange = row[8] || 'N';
    const fittracker = row[9] || 'N';
    const program = row[10] || 'N';
    const analisa = row[11] || 'N';
    const datapeserta = row[12] || 'N';
    const followwe = row[13] || 'N';
    const followcrm = row[14] || 'N';
    const referral = row[15] || 'N';
    const pendaftaran = row[16] || 'N';
    const setup = row[17] || 'N';
    const lognotif = row[18] || 'N';
    const coach = row[19] || 'N';

    let editState = '';
    let aktifasiState = '';
    let deleteState = '';
    let unlockState = 'disabled';
    let kirimState = 'disabled';

    const salahCount = parseInt(salah) || 0;
    const unlockFlag = localStorage.getItem('notifReady_' + userId);

    if (salahCount >= 3) {
      editState = 'disabled';
      aktifasiState = 'disabled';
      deleteState = 'disabled';
      unlockState = '';
      kirimState = 'disabled';
    } else if (unlockFlag === 'true') {
      editState = 'disabled';
      aktifasiState = 'disabled';
      deleteState = 'disabled';
      unlockState = 'disabled';
      kirimState = '';
    }

    const tr = document.createElement('tr');
    tr.id = `row_${userId}`;

    tr.innerHTML = `
      <td>${userId}</td>
      <td>${namaUser}</td>
      <td>${emailUser}</td>
      <td>${hpUser}</td>
      <td>${passUser}</td>
      <td>${levelUser}</td>
      <td>${salah}</td>
      <td>${login}</td>
      <td>${fitchallange}</td>
      <td>${fittracker}</td>
      <td>${analisa}</td>
      <td>${datapeserta}</td>
      <td>${followwe}</td>
      <td>${followcrm}</td>
      <td>${referral}</td>
      <td>${pendaftaran}</td>
      <td>${setup}</td>
      <td>${lognotif}</td>
      <td>${coach}</td>
      <td class="actions-col">
        <i class="fas fa-edit action-icon" title="Edit User" onclick="showEditModal({
          userId: '${userId}',
          userName: '${namaUser}',
          userEmail: '${emailUser}',
          userHP: '${hpUser}',
          userPass: '${passUser}',
          userLevel: '${levelUser}',
          aksesLogin: '${login}',
          aksesFitChallange: '${fitchallange}',
          aksesFitTracker: '${fittracker}',
          aksesProgram: '${program}',
          aksesAnalisa: '${analisa}',
          aksesDataPeserta: '${datapeserta}',
          aksesFollowWe: '${followwe}',
          aksesFollowCrm: '${followcrm}',
          aksesReferral: '${referral}',
          aksesPendaftaran: '${pendaftaran}',
          aksesSetup: '${setup}',
          aksesLogNotif: '${lognotif}',
          aksesCoach: '${coach}'
        })"></i>
        <i class="fas fa-user-secret action-icon ${aktifasiState}" title="Kirim Notif Aktifasi" onclick="aktifasiNotif('${userId}','${namaUser}','${emailUser}','${hpUser}','${passUser}')"></i>
        <i class="fas fa-trash-alt action-icon ${deleteState}" title="Hapus User" onclick="deleteUser('${userId}')"></i>
        <i class="fas fa-unlock action-icon ${unlockState}" title="Aktifkan User" onclick="unlockUser('${userId}')"></i>
        <i class="fas fa-paper-plane action-icon ${kirimState}" title="Kirim Notif Reset User" onclick="sendNotif('${userId}','${namaUser}','${emailUser}','${hpUser}','${passUser}')"></i>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// Menerapkan setup pengguna filter.
function applySetupUserFilter() {
  console.log('=== applySetupUserFilter() dipanggil ===');

  // PERBAIKAN: Gunakan ID yang benar dari HTML
  const filterInput = document.getElementById('setupuserFilterNama');
  if (!filterInput) {
    console.warn('Filter input (setupuserFilterNama) tidak ditemukan');
    return;
  }

  const keyword = normalizeSetupUserKeyword(filterInput.value);
  console.log('Keyword filter:', keyword);
  console.log(
    'Jumlah data di cache:',
    setupUserRowsCache ? setupUserRowsCache.length : 0
  );

  if (!setupUserRowsCache || setupUserRowsCache.length === 0) {
    console.log('Cache kosong, reload data dari server');
    loadUserTable();
    return;
  }

  if (!keyword) {
    // Jika keyword kosong, tampilkan semua data
    console.log('Keyword kosong, tampilkan semua data');
    renderUserTableRows(setupUserRowsCache);
    showPesanSetupUser('success', 'Menampilkan semua data user', 1500);
    return;
  }

  // Filter berdasarkan nama (kolom index 1)
  const filtered = setupUserRowsCache.filter((row) => {
    const nama = normalizeSetupUserKeyword(row[1] || '');
    return nama.includes(keyword);
  });

  console.log('Hasil filter:', filtered.length, 'data ditemukan');

  if (!filtered.length) {
    renderUserTableRows([]);
    showPesanSetupUser(
      'warning',
      'PERHATIAN : Data dengan nama "' + keyword + '" tidak ditemukan.',
      3000
    );
    return;
  }

  renderUserTableRows(filtered);
  showPesanSetupUser(
    'success',
    'Menampilkan ' + filtered.length + ' data dengan nama "' + keyword + '"',
    2000
  );
}

// *************************************
// Fungsi untuk memanggil Tabel User Id
// *************************************
// Memuat pengguna tabel.
function loadUserTable() {
  console.log('=== loadUserTable() dipanggil ===');
  showLoading(true, 'user');
  const callbackName = 'cb_' + Date.now();
  const script = document.createElement('script');
  script.src = `${URL_dbUser}?action=getTabelUser&callback=${callbackName}`;

  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function (data) {
    console.log('Data dari server (loadUserTable):', data);

    if (!Array.isArray(data)) {
      console.warn('Data bukan array:', data);
      renderUserTableRows([]);
      showLoading(false, 'user');
      delete window[callbackName];
      if (document.body.contains(script)) document.body.removeChild(script);
      return;
    }

    // Filter data yang valid
    setupUserRowsCache = data.filter((row) => {
      return (
        row &&
        Array.isArray(row) &&
        row.length > 0 &&
        String(row[0] || '').trim() !== ''
      );
    });

    console.log('Data setelah difilter:', setupUserRowsCache.length, 'rows');

    renderUserTableRows(setupUserRowsCache);
    showLoading(false, 'user');
    delete window[callbackName];
    if (document.body.contains(script)) document.body.removeChild(script);
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function () {
    console.error('ERROR: Gagal mengambil data user');
    showPesanSetupUser('error', ' ERROR : Gagal mengambil data user!');
    renderUserTableRows([]);
    showLoading(false, 'user');
    delete window[callbackName];
    if (document.body.contains(script)) document.body.removeChild(script);
  };
  document.body.appendChild(script);
}

// **********************************
// Fungsi untuk kembali ke setup user
// **********************************
// Memproses kembali ke setup pengguna dengan memanggil document.querySelector().
function kembaliKeSetupUser() {
  document.querySelector('.container').style.display = 'block'; // Tampilkan semua form Setup User
  document.getElementById('logNotifForm').style.display = 'none'; // Sembunyikan form Log Notifikasi
  loadUserTable(); // Refresh data user
}

// ********************************************
// Fungsi untuk memanggil Tabel Log Notifikasi
// ********************************************
// Memuat catatan notif tabel.
function loadLogNotifTable() {
  showLoading(true, 'log');
  const callbackName = 'cb_' + Date.now();
  const script = document.createElement('script');
  script.src = `${URL_dbUser}?action=getLogNotif&callback=${callbackName}`;

  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function (data) {
    const tbody =
      document.getElementById('lognotifTableBody') ||
      document.getElementById('logNotifTableBody');
    if (!tbody) {
      showLoading(false, 'log');
      delete window[callbackName];
      document.body.removeChild(script);
      return;
    }
    tbody.innerHTML = '';

    if (!data || data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7">Tidak ada log notifikasi.</td></tr>';
      showLoading(false, 'log');
      return;
    }

    data.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (row) => {
      const [waktu, userId, nama, email, hp, pass, status] = row;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${waktu}</td>
        <td>${userId}</td>
        <td>${nama}</td>
        <td>${email}</td>
        <td>${hp}</td>
        <td>${pass}</td>
        <td>${status}</td>
      `;
      tbody.appendChild(tr);
    });
    filterLogNotif(currentLogNotifFilter || 'SEMUA');
    showLoading(false, 'log');
    delete window[callbackName];
    document.body.removeChild(script);
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function () {
    showPesanSetupUser('error', ' ERROR : Gagal mengambil data log notifikasi!');
    showLoading(false, 'log');
    delete window[callbackName];
    document.body.removeChild(script);
  };

  document.body.appendChild(script);
}

// ***************************************************
// Sembunyikan tombol Setup User saat tampil Log Notif
// ***************************************************
// Menampilkan catatan notif formulir.
function showLogNotifForm() {
  // Sembunyikan elemen-elemen Setup User
  document.querySelector('.container').style.display = 'none'; // Sembunyikan semua form Setup User
  document.getElementById('nav-lognotifForm').style.display = 'block'; // Tampilkan form Log Notifikasi
  loadLogNotifTable(); // Load datanya
}

// **************************
// Fungsi untuk menambah user
// **************************
// Menambahkan pengguna.
function addUser() {
  console.log('=== addUser() dipanggil ===');
  const userId = document.getElementById('userId').value.trim().toLowerCase();
  document.getElementById('userId').value = userId;
  const userName = document.getElementById('userName').value.trim().toLowerCase();
  document.getElementById('userName').value = userName;
  const userEmail = document.getElementById('userEmail').value.trim();
  const userHP = document.getElementById('userHP').value.trim();
  const userPass = document.getElementById('userPass').value.trim();
  const userLevel = document.getElementById('userLevel').value;

  const aksesLogin =
    document.querySelector('input[name="aksesLogin"]:checked')?.value || 'N';
  const aksesFitChallange =
    document.querySelector('input[name="aksesFitChallange"]:checked')?.value || 'N';
  const aksesFitTracker =
    document.querySelector('input[name="aksesFitTracker"]:checked')?.value || 'N';
  const aksesAnalisa =
    document.querySelector('input[name="aksesAnalisa"]:checked')?.value || 'N';
  const aksesDataPeserta =
    document.querySelector('input[name="aksesDataPeserta"]:checked')?.value || 'N';
  const aksesFollowWe =
    document.querySelector('input[name="aksesFollowWe"]:checked')?.value || 'N';
  const aksesFollowCrm =
    document.querySelector('input[name="aksesFollowCrm"]:checked')?.value || 'N';
  const aksesReferral =
    document.querySelector('input[name="aksesReferral"]:checked')?.value || 'N';
  const aksesPendaftaran =
    document.querySelector('input[name="aksesPendaftaran"]:checked')?.value || 'N';
  const aksesSetup =
    document.querySelector('input[name="aksesSetup"]:checked')?.value || 'N';
  const aksesLogNotif =
    document.querySelector('input[name="aksesLogNotif"]:checked')?.value || 'N';
  const aksesCoach =
    document.querySelector('input[name="aksesCoach"]:checked')?.value || 'N';

  // Validasi
  if (!validateUserForm()) {
    console.log('Validasi gagal, keluar dari addUser');
    return;
  }
  console.log('Validasi berhasil addUser');

  // Cek duplikasi User ID di tabel
  const rows = document.querySelectorAll('#userTableBody tr');
  for (let row of rows) {
    const cellUserId = row.children[0]?.textContent?.trim();
    if (cellUserId === userId) {
      showPesanModal('warning', ' WARNING : User ID sudah digunakan.');
      return;
    }
  }

  const callbackName = 'cb_' + Date.now();
  const script = document.createElement('script'); // Declare script BEFORE callback!

  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function (response) {
    console.log('=== Callback addUser dipanggil ===');
    console.log('Respon server addUser:', response);
    if (response.success) {
      handleUserModalSuccess(response.message);
    } else {
      showPesanModal('error', ' ERROR : Gagal menyimpan data');
    }
    delete window[callbackName];
    if (document.body.contains(script)) document.body.removeChild(script);
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function () {
    console.error('=== ERROR addUser: Gagal memuat script ===');
    showPesanModal('error', ' ERROR : Gagal terhubung server');
    delete window[callbackName];
    if (document.body.contains(script)) document.body.removeChild(script);
  };

  const params = new URLSearchParams({
    action: 'addUser',
    userId,
    userName,
    userEmail,
    userHP,
    userPass,
    userLevel,
    aksesLogin,
    aksesFitChallange,
    aksesFitTracker,
    aksesAnalisa,
    aksesDataPeserta,
    aksesFollowWe,
    aksesFollowCrm,
    aksesReferral,
    aksesPendaftaran,
    aksesSetup,
    aksesLogNotif,
    aksesCoach,
    callback: callbackName
  });

  const fullUrl = `${URL_dbUser}?${params.toString()}`;
  console.log('URL addUser:', fullUrl);
  script.src = fullUrl;
  document.body.appendChild(script);
  console.log('Script addUser appended');
}

// ******************************
// Fungsi untuk mengedit user id
// ******************************
// Mengubah pengguna.
function editUser() {
  console.log('=== editUser() dipanggil ===');

  const userId = document.getElementById('userId').value.trim().toLowerCase();
  document.getElementById('userId').value = userId;
  const userName = document.getElementById('userName').value.trim().toLowerCase();
  document.getElementById('userName').value = userName;
  const userEmail = document.getElementById('userEmail').value.trim();
  const userHP = document.getElementById('userHP').value.trim();
  const userPass = document.getElementById('userPass').value.trim();
  const userLevel = document.getElementById('userLevel').value;

  const aksesLogin =
    document.querySelector('input[name="aksesLogin"]:checked')?.value || 'N';
  const aksesFitChallange =
    document.querySelector('input[name="aksesFitChallange"]:checked')?.value || 'N';
  const aksesFitTracker =
    document.querySelector('input[name="aksesFitTracker"]:checked')?.value || 'N';
  const aksesAnalisa =
    document.querySelector('input[name="aksesAnalisa"]:checked')?.value || 'N';
  const aksesDataPeserta =
    document.querySelector('input[name="aksesDataPeserta"]:checked')?.value || 'N';
  const aksesFollowWe =
    document.querySelector('input[name="aksesFollowWe"]:checked')?.value || 'N';
  const aksesFollowCrm =
    document.querySelector('input[name="aksesFollowCrm"]:checked')?.value || 'N';
  const aksesReferral =
    document.querySelector('input[name="aksesReferral"]:checked')?.value || 'N';
  const aksesPendaftaran =
    document.querySelector('input[name="aksesPendaftaran"]:checked')?.value || 'N';
  const aksesSetup =
    document.querySelector('input[name="aksesSetup"]:checked')?.value || 'N';
  const aksesLogNotif =
    document.querySelector('input[name="aksesLogNotif"]:checked')?.value || 'N';
  const aksesCoach =
    document.querySelector('input[name="aksesCoach"]:checked')?.value || 'N';

  console.log('Data yang akan dikirim edit:');
  console.log({
    userId,
    userName,
    userEmail,
    userHP,
    userPass,
    userLevel,
    aksesLogin,
    aksesFitChallange,
    aksesFitTracker,
    aksesAnalisa,
    aksesDataPeserta,
    aksesFollowWe,
    aksesFollowCrm,
    aksesReferral,
    aksesPendaftaran,
    aksesSetup,
    aksesLogNotif,
    aksesCoach
  });

  // Validasi
  if (!validateUserForm()) {
    console.log('Validasi gagal, keluar dari editUser');
    return;
  }
  console.log('Validasi berhasil');

  const callbackName = 'cb_' + Date.now();
  const script = document.createElement('script'); // Declare script BEFORE callback!

  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = function (response) {
    console.log('=== Callback editUser dipanggil ===');
    console.log('Respon server editUser:', response);
    if (response.status === 'success' || response.success) {
      console.log('Edit berhasil, memanggil handleUserModalSuccess');
      handleUserModalSuccess(response.message || 'Data berhasil diupdate');
      document.getElementById('modalUser').setAttribute('data-mode', 'add');
    } else {
      console.log('Edit gagal:', response.message);
      showPesanModal('error', ' ERROR : ' + (response.message || 'Gagal update data'));
    }
    delete window[callbackName];
    if (document.body.contains(script)) document.body.removeChild(script);
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function () {
    console.error('=== ERROR editUser: Gagal memuat script ===');
    showPesanModal('error', ' ERROR : Gagal terhubung ke server');
    delete window[callbackName];
    if (document.body.contains(script)) document.body.removeChild(script);
  };

  const params = new URLSearchParams({
    action: 'editUser',
    userId,
    userName,
    userEmail,
    userHP,
    userPass,
    userLevel,
    aksesLogin,
    aksesFitChallange,
    aksesFitTracker,
    aksesAnalisa,
    aksesDataPeserta,
    aksesFollowWe,
    aksesFollowCrm,
    aksesReferral,
    aksesPendaftaran,
    aksesSetup,
    aksesLogNotif,
    aksesCoach,
    callback: callbackName
  });

  const fullUrl = `${URL_dbUser}?${params.toString()}`;
  console.log('URL editUser:', fullUrl);
  script.src = fullUrl;
  document.body.appendChild(script);
  console.log('Script editUser appended');
}

// **************************************
// Fungsi untuk pengaturan tombol simpan
// **************************************
document.addEventListener('DOMContentLoaded', /* Menangani peristiwa DOMContentLoaded saat dipicu pengguna atau halaman. */ () => {
  console.log('=== jsSetupUser.js DOMContentLoaded ===');
  const userForm = document.getElementById('userForm');
  console.log('userForm element:', userForm);

  if (userForm) {
    userForm.addEventListener('submit', /* Menangani peristiwa submit saat dipicu pengguna atau halaman. */ (e) => {
      console.log('=== userForm SUBMIT event dipicu ===');
      e.preventDefault(); // Prevent default form submission
      const mode = document.getElementById('modalUser').getAttribute('data-mode');
      console.log('Current mode:', mode);

      if (mode === 'edit') {
        console.log('Memanggil editUser()');
        editUser();
      } else {
        console.log('Memanggil addUser()');
        addUser();
      }
    });
  }
});

// ******************************
// Fungsi untuk menghapus user id
// ******************************
// Menghapus pengguna.
async function deleteUser(userId) {
  const confirmed = await showConfirm(
    'Yakin ingin menghapus user ini?',
    'Konfirmasi Hapus'
  );
  if (!confirmed) return;

  const callback = 'cb_' + Date.now();
  // Memproses fungsi lanjutan dengan memanggil showPesanSetupUser().
  window[callback] = function (response) {
    if (response.status === 'success') {
      showPesanSetupUser('success', ' SUKSES : ' + response.message);
      loadUserTable(); // Refresh tabel
    }
    delete window[callback];
  };

  const script = document.createElement('script');
  script.src = `${URL_dbUser}?action=deleteUser&userId=${encodeURIComponent(userId)}&callback=${callback}`;
  document.body.appendChild(script);
}

// ***************************
// Fungsi untuk reset user id
// ***************************
// Memperbarui script.src saat memproses unlock pengguna.
async function unlockUser(userId) {
  const confirmed = await showConfirm(
    'Anda yakin untuk unlock user ini?',
    'Konfirmasi Unlock'
  );
  if (!confirmed) return;
  const callbackName = 'cbUnlock_' + Date.now();
  // Menangani respons JSONP dari layanan yang dipanggil.
  window[callbackName] = (res) => {
    if (res.status === 'success') {
      showPesanSetupUser('success', 'Berhasil unlock user');
      localStorage.setItem('notifReady_' + userId, 'true');
      const row = document.getElementById(`row_${userId}`);
      if (row) {
        const cols = row.getElementsByTagName('td');
        if (cols.length >= 7) cols[6].textContent = '0';
        row.querySelector('.fa-edit')?.classList.add('disabled');
        row.querySelector('.fa-user-secret')?.classList.remove('disabled');
        row.querySelector('.fa-trash-alt')?.classList.add('disabled');
        row.querySelector('.fa-unlock')?.classList.add('disabled');
        row.querySelector('.fa-paper-plane')?.classList.remove('disabled');
      }
    } else showPesanSetupUser('error', ' ERROR : Reset Login gagal ' + res.message);
    delete window[callbackName];
  };
  const script = document.createElement('script');
  script.src = `${URL_dbUser}?action=unlockUser&userId=${encodeURIComponent(userId)}&callback=${callbackName}`;
  document.body.appendChild(script);
}

// *************************************************
// Fungsi untuk mengirim notifikasi ke wa dan email
// *************************************************
// Menyeragamkan format nomor WhatsApp.
function normalizeWhatsAppNumber(phoneNumber) {
  const digitsOnly = String(phoneNumber || '').replace(/\D/g, '');

  if (!digitsOnly) return '';
  if (digitsOnly.startsWith('62')) return digitsOnly;
  if (digitsOnly.startsWith('0')) return `62${digitsOnly.slice(1)}`;

  return digitsOnly;
}

// Mengirim notif.
function sendNotif(userId, userName, userEmail, userHP, userPass) {
  const waNumber = normalizeWhatsAppNumber(userHP);
  console.log(
    'Mengirim notifikasi ke:',
    userId,
    userName,
    userEmail,
    waNumber,
    userPass
  );

  if (!waNumber || waNumber.length < 10 || waNumber.length > 15) {
    showPesanSetupUser('error', ' ERROR : Nomor WhatsApp user tidak valid.');
    return;
  }

  const callback = 'cb_' + Date.now();
  const script = document.createElement('script');
  script.src =
    `${URL_dbUser}?action=sendNotifUser` +
    `&userId=${encodeURIComponent(userId)}` +
    `&userName=${encodeURIComponent(userName)}` +
    `&userEmail=${encodeURIComponent(userEmail)}` +
    `&userHP=${encodeURIComponent(waNumber)}` +
    `&userPass=${encodeURIComponent(userPass)}` +
    `&callback=${callback}`;

  // Memproses fungsi lanjutan dengan memanggil console.log().
  window[callback] = function (response) {
    console.log('Respon kirim:', response);
    if (response.status === 'success') {
      showPesanSetupUser('success', 'Berhasil terkirim notif reset user');
      localStorage.removeItem('notifReady_' + userId);
      loadUserTable(); // reload tampilan icon
    } else if (response.status === 'partial') {
      showPesanSetupUser('warning', ' WARNING : ' + response.message, 5000);
    } else {
      showPesanSetupUser('error', ' ERROR : ' + response.message);
    }

    delete window[callback];
    document.body.removeChild(script);
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = () => {
    showPesanSetupUser('error', ' ERROR : Gagal terhubung ke server');
    delete window[callback];
    document.body.removeChild(script);
  };

  document.body.appendChild(script);
}

// *******************************
// Fungsi untuk Mengaktifasi User
// *******************************
// Memperbarui script.src saat memproses aktifasi notif.
function aktifasiNotif(userId, userName, userEmail, userHP, userPass) {
  const waNumber = normalizeWhatsAppNumber(userHP);
  console.log(
    'Mengirim notifikasi ke:',
    userId,
    userName,
    userEmail,
    waNumber,
    userPass
  );

  if (!waNumber || waNumber.length < 10 || waNumber.length > 15) {
    showPesanSetupUser('error', ' ERROR : Nomor WhatsApp user tidak valid.');
    return;
  }

  const callback = 'cb_' + Date.now();
  const script = document.createElement('script');
  script.src =
    `${URL_dbUser}?action=aktifasiUser` +
    `&userId=${encodeURIComponent(userId)}` +
    `&userName=${encodeURIComponent(userName)}` +
    `&userEmail=${encodeURIComponent(userEmail)}` +
    `&userHP=${encodeURIComponent(waNumber)}` +
    `&userPass=${encodeURIComponent(userPass)}` +
    `&callback=${callback}`;

  // Memproses fungsi lanjutan dengan memanggil console.log().
  window[callback] = function (response) {
    console.log('Respon kirim:', response);
    if (response.status === 'success') {
      showPesanSetupUser('success', 'Berhasil terkirim aktifasi user');
      localStorage.removeItem('notifReady_' + userId);
      loadUserTable(); // reload tampilan icon
    } else if (response.status === 'partial') {
      showPesanSetupUser('warning', ' WARNING : ' + response.message, 5000);
    } else {
      showPesanSetupUser('error', ' ERROR : ' + response.message);
    }

    delete window[callback];
    document.body.removeChild(script);
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = () => {
    showPesanSetupUser('error', ' ERROR : Gagal terhubung ke server');
    delete window[callback];
    document.body.removeChild(script);
  };

  document.body.appendChild(script);
}

// **********************
// Mengupdate Baris Icon
// *********************
// Memperbarui baris icons.
function updateRowIcons(row, mode) {
  const icons = row.querySelectorAll('.action-icon');
  const [editIcon, aktifasiIcon, delIcon, unlockIcon, kirimIcon] = icons;

  if (mode === 'unlock') {
    editIcon.classList.add('disabled');
    aktifasiIcon.classList.add('disabled');
    delIcon.classList.add('disabled');
    unlockIcon.classList.add('disabled');
    kirimIcon.classList.remove('disabled');
  } else if (mode === 'kirim') {
    editIcon.classList.remove('disabled');
    aktifasiIcon.classList.remove('disabled');
    delIcon.classList.remove('disabled');
    unlockIcon.classList.add('disabled');
    kirimIcon.classList.add('disabled');
  }
}

// ********************************
// Menghapus Seluruh log Notifikasi
// ********************************
// Menghapus semua catatan notif.
async function deleteAllLogNotif() {
  return deleteLogNotif('SEMUA');
}

// Menghapus catatan notif.
async function deleteLogNotif(forceStatus) {
  const status = String(forceStatus || currentLogNotifFilter || 'SEMUA')
    .trim()
    .toUpperCase();
  const label =
    status === 'SEMUA' ? 'semua log notifikasi' : `log notifikasi status "${status}"`;
  const confirmed = await showConfirm(
    `Yakin ingin menghapus ${label}?`,
    'Konfirmasi Hapus Log'
  );
  if (!confirmed) return;

  const callback = 'cb_' + Date.now();
  const script = document.createElement('script');
  const timeoutMs = 12000;
  let finished = false;

  const action = status === 'SEMUA' ? 'deleteAllLogNotif' : 'deleteLogNotifByStatus';
  const statusParam = status === 'SEMUA' ? '' : `&status=${encodeURIComponent(status)}`;
  script.src = `${URL_dbUser}?action=${action}${statusParam}&callback=${callback}`;

  const timeoutId = setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
    if (finished) return;
    finished = true;
    showLogNotifPesan('error', 'ERROR : Tidak ada respon dari server', 5000);
    delete window[callback];
    if (document.body.contains(script)) document.body.removeChild(script);
  }, timeoutMs);

  // Memperbarui finished saat memproses fungsi lanjutan.
  window[callback] = function (response) {
    if (finished) return;
    finished = true;
    clearTimeout(timeoutId);
    if (response && response.status === 'success') {
      showLogNotifPesan('success', 'Data log berhasil terhapus', 3000);
      loadLogNotifTable();
    } else {
      showLogNotifPesan(
        'error',
        response && response.message ? response.message : 'Gagal menghapus log',
        5000
      );
    }
    delete window[callback];
    if (document.body.contains(script)) document.body.removeChild(script);
  };

  // Menangani kegagalan pemuatan atau permintaan.
  script.onerror = function () {
    if (finished) return;
    finished = true;
    clearTimeout(timeoutId);
    showLogNotifPesan('error', 'Tidak dapat terhubung ke server', 5000);
    delete window[callback];
    if (document.body.contains(script)) document.body.removeChild(script);
  };

  document.body.appendChild(script);
}

// *****************************************
// Pesan Notifikasi untuk di Form Tabel User
// *****************************************
// Menampilkan pesan setup pengguna.
function showPesanSetupUser(type, message, duration = 3000) {
  const visiblePage = Array.from(document.querySelectorAll('.page-content')).find(
    (page) => page && page.style && page.style.display !== 'none'
  );
  const scopedBox = visiblePage
    ? visiblePage.querySelector('#setupuserPesanNotification')
    : null;
  const box = scopedBox || document.getElementById('setupuserPesanNotification');
  if (!box) return;

  const icon =
    box.querySelector('#setupuserPesanNotifIcon') ||
    document.getElementById('setupuserPesanNotifIcon');
  const text =
    box.querySelector('#setupuserPesanNotifText') ||
    document.getElementById('setupuserPesanNotifText');
  if (!icon || !text) return;

  box.classList.remove(
    'notification-error',
    'notification-success',
    'notification-warning'
  );
  box.classList.add('notification-message');
  icon.className = 'pesan-notif-icon';

  if (type === 'error') {
    box.classList.add('notification-error');
    icon.classList.add('fas', 'fa-times-circle');
  } else if (type === 'success') {
    box.classList.add('notification-success');
    icon.classList.add('fas', 'fa-check-circle');
  } else if (type === 'warning') {
    box.classList.add('notification-warning');
    icon.classList.add('fas', 'fa-exclamation-circle');
  }

  text.textContent = message;
  box.style.display = 'flex';

  if (box._timer) clearTimeout(box._timer);
  box._timer = setTimeout(() => {
    box.style.display = 'none';
    box._timer = null;
  }, duration);
}

// *****************************************
// Pesan Notifikasi Khusus untuk Log Notif
// *****************************************
// Menampilkan catatan notif pesan.
function showLogNotifPesan(type, message, duration = 3000) {
  const box = document.getElementById('lognotifPesanNotification');
  if (!box) return;

  const icon = document.getElementById('lognotifPesanNotifIcon');
  const text = document.getElementById('lognotifPesanNotifText');
  if (!icon || !text) return;

  box.className = 'notification-message';
  icon.className = 'pesan-notif-icon';

  if (type === 'error') {
    box.classList.add('notification-error');
    icon.classList.add('fas', 'fa-times-circle');
  } else if (type === 'success') {
    box.classList.add('notification-success');
    icon.classList.add('fas', 'fa-check-circle');
  } else if (type === 'warning') {
    box.classList.add('notification-warning');
    icon.classList.add('fas', 'fa-exclamation-circle');
  }

  text.textContent = message;
  box.style.display = 'flex';

  if (box._timer) clearTimeout(box._timer);
  box._timer = setTimeout(() => {
    box.style.display = 'none';
    box._timer = null;
  }, duration);
}

// **************************************************
// Pesan Notifikasi untuk di Form Modal Add dan Edit
// **************************************************
// Menampilkan pesan dialog.
function showPesanModal(type, message, duration = 3000) {
  const boxModal = document.getElementById('pesanNotifModalBox');
  const iconModal = document.getElementById('pesanNotifModalIcon');
  const textModal = document.getElementById('pesanNotifModalText');

  // Reset class
  boxModal.className = 'notification-message modal-user-message';
  iconModal.className = 'pesan-notif-icon me-2';
  if (pesanModalTimer) {
    clearTimeout(pesanModalTimer);
    pesanModalTimer = null;
  }

  if (type === 'error') {
    boxModal.classList.add('notification-error');
    iconModal.classList.add('fas', 'fa-times-circle');
  } else if (type === 'success') {
    boxModal.classList.add('notification-success');
    iconModal.classList.add('fas', 'fa-check-circle');
  } else if (type === 'warning') {
    boxModal.classList.add('notification-warning');
    iconModal.classList.add('fas', 'fa-exclamation-circle');
  }

  textModal.textContent = message;
  boxModal.style.display = 'flex';
  if (duration > 0) {
    pesanModalTimer = setTimeout(() => {
      boxModal.style.display = 'none';
      pesanModalTimer = null;
    }, duration);
  }
}

// Menangani pengguna dialog berhasil.
function handleUserModalSuccess(message) {
  const modalEl = document.getElementById('modalUser');
  const modalInstance =
    bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);

  showPesanModal('success', ' SUKSES : ' + message, 1200);

  setTimeout(() => {
    modalInstance.hide();
    loadUserTable();
  }, 1200);
}

// **************************
// Tampilkan Modal Edit User
// **************************
// Menampilkan formulir perubahan untuk data terpilih.
function showEditModal(userData) {
  console.log('=== showEditModal dipanggil ===');
  console.log('userData:', userData);

  // Isi input dari userData
  document.getElementById('judulModal').textContent = 'EDIT USER';
  document.getElementById('userId').disabled = true;
  document.getElementById('userId').value = userData.userId;
  document.getElementById('userName').value = userData.userName;
  document.getElementById('userEmail').value = userData.userEmail;
  document.getElementById('userHP').value = userData.userHP;
  document.getElementById('userPass').value = userData.userPass;
  document.getElementById('userLevel').value = userData.userLevel;

  // Set radio akses
  var aksesList = [
    'Login',
    'FitChallange',
    'FitTracker',
    'Analisa',
    'DataPeserta',
    'FollowWe',
    'FollowCrm',
    'Referral',
    'Pendaftaran',
    'Setup',
    'LogNotif',
    'Coach'
  ];
  aksesList.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function (aksesName) {
    var val = userData['akses' + aksesName] || 'N';
    var radio = document.querySelector(
      'input[name="akses' + aksesName + '"][value="' + val + '"]'
    );
    console.log('akses' + aksesName + ':', val, radio);
    if (radio) radio.checked = true;
  });

  // Tampilkan modal & ubah mode
  var modalUser = document.getElementById('modalUser');
  modalUser.setAttribute('data-mode', 'edit');
  console.log('modalUser data-mode set to:', modalUser.getAttribute('data-mode'));

  var modal = new bootstrap.Modal(modalUser);
  modal.show();
  if (typeof prepareManagedModalFieldTooltips === 'function') {
    setTimeout(function () {
      prepareManagedModalFieldTooltips(modalUser, setupUserFieldTooltips);
    }, 150);
  } else if (typeof initModalTooltips === 'function') {
    setTimeout(function () {
      initModalTooltips(modalUser);
    }, 150);
  }

  console.log('=== Modal Edit ditampilkan ===');
}

// **********************
// Validasi Form User
// **********************
// Memeriksa kelengkapan pengguna formulir.
function validateUserForm() {
  const userId = document.getElementById('userId').value.trim().toLowerCase();
  document.getElementById('userId').value = userId;
  const userName = document.getElementById('userName').value.trim().toLowerCase();
  document.getElementById('userName').value = userName;

  const userEmail = document.getElementById('userEmail').value.trim();
  const userHP = document.getElementById('userHP').value.trim();
  const userPass = document.getElementById('userPass').value.trim();

  const userIdPattern = /^(?!.*\s)(?!.*[A-Z]).{6,8}$/; // 6-8 karakter, tanpa spasi & tanpa huruf besar
  const userNamePattern = /^[a-z\s]{3,20}$/; // hanya huruf kecil dan spasi, panjang 3-20
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const hpPattern = /^[0-9]{10,14}$/; // hanya angka, panjang 10–14
  const passwordPattern = /^(?!.*\s).{6,8}$/; // 6-8 karakter, kombinasi bebas tanpa spasi

  if (!userIdPattern.test(userId)) {
    showPesanModal(
      'warning',
      ' WARNING : User ID 6-8 karakter, tanpa spasi dan tanpa huruf besar.'
    );
    return false;
  }
  if (!userNamePattern.test(userName)) {
    showPesanModal(
      'warning',
      ' WARNING : Nama user 3-20 karakter, huruf kecil dan spasi saja.'
    );
    return false;
  }
  if (!emailPattern.test(userEmail)) {
    showPesanModal('warning', ' WARNING : Format email tidak valid.');
    return false;
  }
  if (!hpPattern.test(userHP)) {
    showPesanModal('warning', ' WARNING : Nomor HP harus 10-14 digit angka.');
    return false;
  }
  if (!passwordPattern.test(userPass)) {
    showPesanModal(
      'warning',
      ' WARNING : Password 6-8 karakter, boleh kombinasi bebas tanpa spasi.'
    );
    return false;
  }
  return true;
}

// *****************************
// Filter Log Notifikasi
// *****************************
// Menyaring catatan notif.
function filterLogNotif(status) {
  console.log('=== filterLogNotif() dipanggil ===');
  console.log('Status filter:', status);
  currentLogNotifFilter = String(status || 'SEMUA')
    .trim()
    .toUpperCase();

  // Gunakan ID yang benar - perhatikan kapitalisasi
  const tbody = document.getElementById('lognotifTableBody');
  if (!tbody) {
    console.warn('Table body lognotifTableBody tidak ditemukan');
    return;
  }

  const rows = tbody.querySelectorAll('tr');
  console.log('Jumlah baris:', rows.length);
  let visibleCount = 0;
  rows.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (row) => {
    // Lewati baris pesan "Tidak ada log notifikasi"
    if (row.cells.length < 7) {
      row.style.display = '';
      return;
    }
    const statusText = row.cells[6]?.textContent?.trim().toUpperCase() || '';

    if (currentLogNotifFilter === 'SEMUA' || statusText === currentLogNotifFilter) {
      row.style.display = '';
      visibleCount++;
    } else {
      row.style.display = 'none';
    }
  });

  console.log('Baris yang terlihat:', visibleCount);
  // Tampilkan pesan notifikasi
  if (currentLogNotifFilter === 'SEMUA') {
    console.log('Menampilkan semua log notifikasi');
    // showLogNotifPesan('success', 'Menampilkan semua log notifikasi', 1500);
  } else {
    const label =
      currentLogNotifFilter.charAt(0) + currentLogNotifFilter.slice(1).toLowerCase();
    showLogNotifPesan(
      'success',
      'Menampilkan log dengan status "' + label + '" (' + visibleCount + ' data)',
      2000
    );
  }
}

// *********************************************
// INISIALISASI FILTER SETUP USER - VERSI FINAL
// *********************************************
(/* Menyiapkan setup pengguna filter. */ function initSetupUserFilter() {
  // Menyiapkan filter.
  const initFilter = function () {
    console.log('Setup User - Inisialisasi filter...');

    // PERBAIKAN: Gunakan ID yang benar dari HTML
    const filterButton = document.getElementById('setupuserFilterButton');
    const filterInput = document.getElementById('setupuserFilterNama');

    if (!filterButton) {
      console.warn('Tombol filter (setupuserFilterButton) tidak ditemukan');
      return;
    }

    if (!filterInput) {
      console.warn('Input filter (setupuserFilterNama) tidak ditemukan');
      return;
    }

    console.log('Filter Button ditemukan:', filterButton.id);
    console.log('Filter Input ditemukan:', filterInput.id);

    // === PERBAIKAN: Hapus semua event listener dengan clone ===
    const newFilterButton = filterButton.cloneNode(true);
    filterButton.parentNode.replaceChild(newFilterButton, filterButton);

    const newFilterInput = filterInput.cloneNode(true);
    filterInput.parentNode.replaceChild(newFilterInput, filterInput);

    // === PASANG EVENT LISTENER BARU ===
    // 1. Event klik pada tombol Filter
    newFilterButton.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function (e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('Tombol Filter diklik - menjalankan applySetupUserFilter()');
      applySetupUserFilter();
    });

    // 2. Event keydown pada input (Enter)
    newFilterInput.addEventListener('keydown', /* Menangani peristiwa keydown saat dipicu pengguna atau halaman. */ function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        event.stopPropagation();
        console.log('Enter key pressed di filter - menjalankan applySetupUserFilter()');
        applySetupUserFilter();
      }
    });

    console.log('Setup Filter berhasil diinisialisasi dengan ID:');
    console.log('  - Button ID:', newFilterButton.id);
    console.log('  - Input ID:', newFilterInput.id);
  };

  // Jalankan inisialisasi
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFilter, { once: true });
  } else {
    initFilter();
  }
})();

// ============================================================
// INISIALISASI FILTER LOG NOTIF - VERSI FINAL
// ============================================================
(/* Menyiapkan catatan notif filter. */ function initLogNotifFilter() {
  // Menyiapkan filter.
  const initFilter = function () {
    console.log('Log Notif - Inisialisasi filter dropdown...');

    // Ambil semua item dropdown
    const filterItems = document.querySelectorAll(
      '#lognotif-page .dropdown-item[data-filter]'
    );
    const deleteBtn = document.getElementById('deleteLogNotifBtn');

    if (!filterItems.length) {
      console.warn('Filter items tidak ditemukan');
      return;
    }

    console.log('Ditemukan', filterItems.length, 'item filter');

    // === PASANG EVENT LISTENER UNTUK SETIAP ITEM DROPDOWN ===
    filterItems.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ function (item) {
      // Hapus event listener lama dengan clone
      const newItem = item.cloneNode(true);
      item.parentNode.replaceChild(newItem, item);

      // Pasang event listener baru
      newItem.addEventListener('click', /* Menangani peristiwa click saat dipicu pengguna atau halaman. */ function (e) {
        e.preventDefault();
        e.stopPropagation();
        const filterValue = this.getAttribute('data-filter');
        console.log('Filter Log Notif dipilih:', filterValue);

        // Panggil fungsi filter
        filterLogNotif(filterValue);

        // Update teks tombol dropdown (opsional)
        const dropdownToggle = document.querySelector(
          '#lognotif-page .dropdown-toggle'
        );
        if (dropdownToggle) {
          const filterLabel = this.textContent.trim();
          dropdownToggle.innerHTML = '<i class="fas fa-filter"></i> ' + filterLabel;
        }
      });
    });

    // === PASANG EVENT LISTENER UNTUK TOMBOL HAPUS ===
    if (deleteBtn) {
      const newDeleteBtn = deleteBtn.cloneNode(true);
      deleteBtn.parentNode.replaceChild(newDeleteBtn, deleteBtn);

      newDeleteBtn.addEventListener('click', function (e) {
        e.preventDefault();
        console.log('Tombol Hapus Log diklik');
        deleteLogNotif();
      });
    }

    console.log('Log Notif filter berhasil diinisialisasi');
  };

  // Jalankan inisialisasi
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFilter, { once: true });
  } else {
    initFilter();
  }
})();
