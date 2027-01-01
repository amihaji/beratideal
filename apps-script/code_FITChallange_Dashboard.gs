// R67.58 | 1 Januari 2027 | Sesuaikan kolom sponsor tanpa memindahkan data.
// Timpa Dashboard.gs dan perbarui deployment yang sama. Tidak perlu setup.

// Terima nama kolom aktif dan nama lama, hanya pada posisi yang dikenal.
function headerSponsor_(judul) {
  return ['sponsorid', 'sponsorid64'].includes(norm_(judul));
}

// Indeks dihitung dari nol. Tolak kolom ganda agar pemilik tidak tertukar.
function indeksSponsorCRM_(judul) {
  const posisi = [25, 26].filter((i) => headerSponsor_(judul[i]));
  require_(posisi.length === 1, 'Periksa SponsorID di Z atau AA pada DATAKONSUMEN.');
  return posisi[0];
}

// Samakan posisi di salinan memori saja. Nilai asli spreadsheet tetap utuh.
function barisCRM_(judul, rows) {
  const indeks = indeksSponsorCRM_(judul);
  return rows.map((r) => {
    const salinan = r.slice();
    salinan[26] = r[indeks] || '';
    return salinan;
  });
}

// R67.57 | 1 Januari 2027 | Pisahkan WA Coach dan Sponsor untuk pengiriman peserta.
// R67.55 | 31 Desember 2026 | Aktivasi UAT khusus admin tanpa pembayaran.
// R67.54 | 31 Desember 2026 | Validasi kontak sebelum pendaftaran manual dan aktivasi akun baru.
// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.46 | 24 Desember 2026 | Verifikasi admin, CRM dan aktivasi peserta. Timpa Dashboard.gs, deploy ulang lalu unggah kedua file web.
// R67.45 | 24 Desember 2026 | Audit CRUD. Tambah satu baris relasi, validasi sponsor dan kolom.
// Pemasangan: timpa Dashboard.gs lalu perbarui deployment yang sama sebelum mengunggah frontend.
// R67.42 | 24 Desember 2026 | Cek Link Sponsor dan tabel Referral sesuai akses.
// R67.38 | 23 Desember 2026 | Muat Fit Tracker dulu, menu lainnya saat dibuka.
// R67.20 | Seluruh fungsi privat. Satu pintu melalui fitApi R48.
const sumberDashboard_ = {
  DAFTAR: '1Kqi2rnXgNByYEKW3eT5rivnH4KfuL-94C-ep15_BFHg',
  REFERRAL: '1QBXPEYLNDYuu_dsoyTE6cgshLLq_fpNA7QNEWXXUuJc',
  DataWE: '1Oto0_yxgJID5GD08EwE4509_A5MSN7vXp3havvUoAco'
};
const menuDashboard_ = [0, 14, 15, 2, 7, 12, 6, 5];
const masterDashboard_ = [
  'foods',
  'units',
  'products',
  'recipes',
  'plans',
  'meals',
  'quiz',
  'media',
  'follow'
];
const kolomProfil_ =
  'user name gender birth phone mail address village sub city province holder bank number holder2 bank2 number2 alias'.split(
    ' '
  );
// Mencari sheet yang digunakan oleh modul dashboard.
function tabelDashboard_(name) {
  const s = sheet_(
    name,
    sumberDashboard_[name] ||
      (['TabelUser', 'LogNotif'].includes(name) ? idDatabasePengguna : DB.production)
  );
  require_(s, 'Tidak ada tabel ' + name);
  return s;
}
// Mengambil baris data yang akan diproses.
function barisDashboard_(name) {
  const s = tabelDashboard_(name);
  const [judul, ...rows] = s.getDataRange().getDisplayValues();
  return name === 'DATAKONSUMEN' ? barisCRM_(judul, rows) : rows;
}
// Dijalankan pemilik satu kali. Tidak menimpa header yang sudah berisi data.
// Memasang dashboard.
function pasangDashboard_() {
  const specs = [
    ['REFERRAL', 25, 'Link Member Herbalife'],
    ['DAFTAR', 27, 'SponsorID64'],
    ['DataWE', 43, 'SponsorID64'],
    ['DATAKONSUMEN', 27, 'SponsorID64']
  ];
  tabelDashboard_('PROGRAM');
  tabelDashboard_('TabelUser');
  tabelDashboard_('DataWE');
  specs.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ ([n, c, h]) => {
    const s = tabelDashboard_(n);
    // Jangan membuat AA jika tabel sudah memakai Z.
    const judul = s.getDataRange().getDisplayValues()[0];
    if (n === 'DATAKONSUMEN' && headerSponsor_(judul[25])) {
      indeksSponsorCRM_(judul);
      return;
    }
    if (h === 'SponsorID64' && headerSponsor_(judul[c - 1])) return;
    if (s.getMaxColumns() < c)
      s.insertColumnsAfter(s.getMaxColumns(), c - s.getMaxColumns());
    const cell = s.getRange(1, c);
    if (cell.getValue() === h) return;
    require_(
      s.getRange(1, c, Math.max(1, s.getLastRow())).isBlank(),
      'Kolom sudah terpakai di ' + n
    );
    cell.setValue(h);
  });
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('FOLDER64'))
    p.setProperty('FOLDER64', DriveApp.createFolder('Beratidealku Privat').getId());
  folderDashboard_();
}
// Mengambil folder penyimpanan dashboard.
function folderDashboard_() {
  const f = DriveApp.getFolderById(
    PropertiesService.getScriptProperties().getProperty('FOLDER64')
  );
  require_(
    f.getSharingAccess() === DriveApp.Access.PRIVATE,
    'Periksa izin folder dashboard.'
  );
  return f;
}
// Menentukan kolom yang tersedia pada tabel.
function kolomDashboard_(keys, r) {
  const o = {};
  keys.split(' ').forEach((k, i) => {
    if (k !== '_') o[k] = String(r[i] || '');
  });
  return o;
}
// Memproses tautan dengan memanggil k.split().
function validasiLinkSponsor_(v) {
  try {
    if (
      !/^https:\/\/accounts\.myherbalife\.com\/Account\/Create\?[a-zA-Z0-9_.~%=&+\/-]+$/.test(
        v
      )
    )
      return '';
    const keys = v
      .split('?')[1]
      .split('&')
      .filter((k) => decodeURIComponent(k.split('=')[0]).toLowerCase() === 'sponsorid');
    return keys.length === 1 &&
      keys[0].startsWith('SponsorId=') &&
      decodeURIComponent(keys[0].slice(10).replace(/\+/g, ' ')).trim()
      ? v
      : '';
  } catch (e) {
    return '';
  }
}
// Menentukan id melalui norm_().
function normalisasiIdPeserta_(v) {
  return norm_(v).replace(/^r32\./, '');
}
// Mencari sponsor yang terkait dengan peserta.
function cariSponsor_(id, crm) {
  const ids = [
    ...new Set(
      crm
        .filter((r) => normalisasiIdPeserta_(r[12]) === id)
        .map((r) => norm_(r[26]))
        .filter(Boolean)
    )
  ];
  return ids.length === 1 ? ids[0] : '';
}
// Menentukan tujuan pembelian berdasarkan sponsor.
function tautanPembelian_(owner, refs) {
  const a = refs.filter(
    (r) => owner && norm_(r[2]) === owner && norm_(r[23]) === 'aktif'
  );
  return a.length === 1 ? validasiLinkSponsor_(a[0][24]) : '';
}
// Memproses product dengan memanggil normalisasiIdPeserta_().
function tujuanProdukPeserta_(id) {
  try {
    return tautanPembelian_(cariSponsor_(normalisasiIdPeserta_(id), barisDashboard_('DATAKONSUMEN')), barisDashboard_('REFERRAL'));
  } catch (e) {
    return '';
  }
}
// Menyimpan profil referral.
function simpanProfilReferral_(id, x, refs) {
  const s = tabelDashboard_('REFERRAL');
  require_(
    s.getRange('Y1').getValue() === 'Link Member Herbalife',
    'Jalankan pasangDashboard_ dahulu.'
  );
  const a = norm_(x.alias);
  require_(
    x.name && /^[a-z0-9_-]{2,40}$/.test(a) && validasiLinkSponsor_(x.herbalife),
    'Periksa nama, kode dan URL Herbalife.'
  );
  require_(
    !refs.some((r) => norm_(r[19]) === a && norm_(r[2]) !== id),
    'Kode sudah digunakan.'
  );
  const prior = refs.filter((r) => norm_(r[2]) === id);
  require_(
    prior.length < 2 && (!prior.length || norm_(prior[0][23]) === 'aktif'),
    'Periksa status profil dengan Admin.'
  );
  const i = prior.length ? refs.indexOf(prior[0]) + 2 : s.getLastRow() + 1;
  const values = kolomProfil_.map((k) =>
    String(k === 'user' ? id : k === 'alias' ? a : x[k] || '').trim()
  );
  require_(
    values.every((v) => v.length <= 350 && !/^=/.test(v)),
    'Periksa isi profil.'
  );
  const row = [
    new Date(),
    prior.length ? prior[0][1] : new Date(),
    ...values,
    'https://www.beratidealku.com/?ref=' + a,
    'R64',
    'web',
    'AKTIF',
    x.herbalife
  ];
  s.getRange(i, 3, 1, 23).setNumberFormat('@');
  s.getRange(i, 1, 1, 25).setValues([row]);
}
// ID pengguna dan sandi tidak dapat diganti melalui editor izin.
// Menentukan hak akses pengguna.
function hakAksesDashboard_(r) {
  const rights = menuDashboard_.filter((n, i) => norm_(r[9 + i]) === 'y');
  if (rights.includes(2)) rights.push(3);
  return rights;
}
// Menyimpan perubahan akun pengguna.
function simpanAkunDashboard_(uid, x, rows) {
  require_(
    x && Array.isArray(x.rights) && ['Aktif', 'Nonaktif'].includes(x.status),
    'Periksa izin dan status.'
  );
  const hits = rows.filter((r) => norm_(r[0]) === x.id);
  require_(
    hits.length === 1 &&
      x.id !== uid &&
      ['member', 'admin'].includes(norm_(hits[0][5])),
    'Akun tidak dapat diubah.'
  );
  const r = hits[0],
    s = tabelDashboard_('TabelUser'),
    i = rows.indexOf(r) + 2;
  require_(
    norm_(x.role) === norm_(r[5]) && x.name === r[1],
    'Perubahan identitas harus melalui dbUser.'
  );
  require_(
    x.rights.includes(2) === x.rights.includes(3),
    'Peserta dan Aktivitas memakai satu izin. Pilih keduanya atau kosongkan keduanya.'
  );
  const flags = menuDashboard_.map((n, i) =>
    norm_(r[5]) === 'admin' ? r[9 + i] || 'N' : x.rights.includes(n) ? 'Y' : 'N'
  );
  require_(
    x.status === 'Nonaktif' || flags.includes('Y') || norm_(r[5]) === 'admin',
    'Pilih minimal satu menu.'
  );
  s.getRange(i, 8, 1, 10).setValues([
    [x.status === 'Aktif' ? 'Y' : 'N', r[8] || 'N', ...flags]
  ]);
}
// Satu revisi Drive per penyimpanan. Berkas lama dipertahankan untuk pemulihan.
// Membaca konfigurasi yang digunakan dashboard.
function konfigurasiDashboard_(rev) {
  return rev
    ? JSON.parse(DriveApp.getFileById(rev).getBlob().getDataAsString())
    : Object.fromEntries(masterDashboard_.map((k) => [k, []]));
}
// Memperbarui x.asset saat memproses store.
function simpanMasterDashboard_(cfg) {
  masterDashboard_.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (k) => {
    const a = cfg[k];
    require_(Array.isArray(a) && new Set(a.map((x) => x.id)).size === a.length);
    a.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (x) => {
      require_(
        /^[a-z0-9_-]{1,80}$/i.test(x.id) &&
          Object.keys(x).every(
            (f) =>
              /^[a-z][a-z0-9]*$/i.test(f) &&
              typeof x[f] === 'string' &&
              (x[f].length <= 2500 || (k === 'media' && f === 'file'))
          )
      );
      if (k === 'quiz')
        require_(x.name && x.a && x.b && x.c && x.d && /^[ABCD]$/.test(x.answer));
      if (k === 'media' && x.file) {
        const m = /^data:(application\/pdf|video\/mp4);base64,([A-Za-z0-9+/=]+)$/.exec(
          x.file
        );
        require_(m && m[2].length < 28000000);
        const blob = Utilities.newBlob(
          Utilities.base64Decode(m[2]),
          m[1],
          Utilities.getUuid() + (m[1] === 'video/mp4' ? '.mp4' : '.pdf')
        );
        x.asset = folderDashboard_().createFile(blob).getId();
        delete x.file;
      }
      if (x.asset)
        require_(
          k === 'media' &&
            folderDashboard_()
              .getFilesByName(DriveApp.getFileById(x.asset).getName())
              .hasNext() &&
            DriveApp.getFileById(x.asset).getParents().next().getId() ===
              folderDashboard_().getId() &&
            ['application/pdf', 'video/mp4'].includes(
              DriveApp.getFileById(x.asset).getMimeType()
            )
        );
    });
  });
  const f = folderDashboard_().createFile(
    'Master-' + Date.now() + '.json',
    JSON.stringify(cfg),
    MimeType.PLAIN_TEXT
  );
  PropertiesService.getScriptProperties().setProperty('MASTER64', f.getId());
}
// Menyusun daftar peserta sesuai hak akses.
function daftarPeserta_(crm, refs, allowed) {
  const people = new Map();
  // Menyiapkan identitas pengguna dari data akun.
  function person(id, name, goal) {
    if (!id || id === '-' || people.has(id)) return people.get(id);
    const owner = cariSponsor_(id, crm);
    if (!allowed(owner)) return;
    const p = {
      id,
      name,
      notes: {},
      goal: ['Turun Berat Badan', 'Naik Berat Badan', 'Jaga Stamina'].includes(goal)
        ? goal
        : 'Belum tercatat',
      owner,
      product64: tautanPembelian_(owner, refs),
      last: '',
      month: '-1',
      status: 'Jeda',
      done: Array.from(
        {
          length: 10
        },
        () => []
      )
    };
    people.set(id, p);
    return p;
  }
  crm.forEach((r) => person(normalisasiIdPeserta_(r[12]), r[4], r[2]));
  const now = new Date(),
    tasks = [
      'Materi',
      'Meal Plan',
      'Workout',
      'Water',
      'Istirahat',
      'Tracking',
      'Tanya',
      'Selesai'
    ];
  tabelDashboard_('PROGRAM')
    .getDataRange()
    .getValues()
    .slice(1)
    .forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r, index) => {
      const d = Number(r[2]),
        p = person(normalisasiIdPeserta_(r[1]), String(r[4]), r[3]);
      if (!p || !Number.isInteger(d) || d < 1 || d > 10) return;
      if (r[53]) {
        let z;
        const pesan = 'Periksa PROGRAM kolom BB, baris ' + (index + 2) + '.';
        try {
          z = JSON.parse(r[53]);
        } catch (err) {
          require_(false, pesan);
        }
        require_(z && z.done && typeof z.done === 'object', pesan);
        if (Array.isArray(z[1]))
          p.notes[d] = z[1].slice(0, 5).map((v) => String(v || ''));
        p.done[d - 1] = tasks.filter((t, i) => z.done[i] === true);
      }
      if (r[0] instanceof Date) {
        const days = Math.max(0, Math.floor((now - r[0]) / 86400000));
        if (p.last === '' || days < +p.last) {
          p.last = String(days);
          p.status = days <= 7 ? 'Aktif' : 'Jeda';
          p.month = String(
            5 -
              (now.getFullYear() - r[0].getFullYear()) * 12 -
              now.getMonth() +
              r[0].getMonth()
          );
        }
      }
    });
  return [...people.values()];
}
// Hak akses diperiksa ulang dalam kunci sebelum menulis.
// Memperbarui tahap saat memproses manage.
function kelolaDashboard_(user, q) {
  require_(['admin', 'member'].includes(user.role), 'Akses ditolak.');
  const lock = LockService.getScriptLock();
  let tahap = 'TabelUser';
  if (q.change) lock.waitLock(15000);
  try {
    const uid = norm_(user.userId),
      admin = user.role === 'admin';
    const all = barisDashboard_('TabelUser'),
      self = all.filter((r) => norm_(r[0]) === uid);
    require_(
      self.length === 1 && norm_(self[0][5]) === user.role && norm_(self[0][7]) === 'y',
      'Sesi berakhir.'
    );
    const rights = hakAksesDashboard_(self[0]),
      // Memeriksa izin untuk tindakan yang diminta.
      can = (i) => admin || rights.includes(i);
    // Memeriksa apakah tindakan diizinkan untuk pengguna.
    const allowed = (id) => admin || uid === id;
    const cepat = q.fitOnly === true && !q.change && !q.asset && can(0);
    const props = PropertiesService.getScriptProperties();
    tahap = 'MASTER64 di Drive';
    let rev = cepat ? '' : props.getProperty('MASTER64') || '',
      cfg =
        cepat || q.change === 'addRecord' ? {} : admin || can(7) ? konfigurasiDashboard_(rev) : {};
    tahap = 'REFERRAL';
    const refs = cepat || q.change === 'addRecord' ? [] : barisDashboard_('REFERRAL');
    tahap = 'Quiz.gs dan QUIZ';
    if (!cepat && q.change !== 'addRecord' && admin && !rev)
      cfg.quiz = bank_().map(([name, choices, answer], i) => ({
        id: 'quiz' + i,
        name,
        a: choices[0],
        b: choices[1],
        c: choices[2],
        d: choices[3],
        answer
      }));
    if (q.change) {
      const k = q.change;
      if (k === 'addRecord' && admin) {
        tambahRelasi_(q.value, all);
      } else if (k === 'newUser' && admin) buatAkunDashboard_(q.value, all);
      else if (k === 'activateUat' && admin) {
        // Hanya rute admin ini yang boleh meminta simulasi.
        verifyOrder_(q.value, all, refs, uid, true);
      } else if (k === 'verifyOrder' && admin) verifyOrder_(q.value, all, refs, uid);
      else if (k === 'profiles' && can(6)) simpanProfilReferral_(uid, q.value, refs);
      else if (k === 'users' && admin) simpanAkunDashboard_(uid, q.value, all);
      else {
        require_(admin && (masterDashboard_.includes(k) || k === 'restore'), 'Akses ditolak.');
        require_(q.rev === rev, 'Master berubah. Muat ulang dahulu.');
        if (k === 'restore')
          cfg = Object.fromEntries(masterDashboard_.map((n) => [n, q.value[n]]));
        else cfg[k] = q.value;
        simpanMasterDashboard_(cfg);
      }
      SpreadsheetApp.flush();
      return {
        ok: true
      };
    }
    if (q.asset) {
      require_(admin && cfg.media.some((x) => x.asset === q.asset));
      const f = DriveApp.getFileById(q.asset);
      require_(
        f.getParents().next().getId() === folderDashboard_().getId() &&
          ['application/pdf', 'video/mp4'].includes(f.getMimeType())
      );
      return {
        ok: true,
        file:
          'data:' +
          f.getMimeType() +
          ';base64,' +
          Utilities.base64Encode(f.getBlob().getBytes())
      };
    }
    const db = {
      people: [],
      profiles: [],
      refs: [],
      orders: [],
      we: [],
      logs: [],
      crm: []
    };
    if (!cepat)
      masterDashboard_.forEach(
        (k) =>
          (db[k] = admin
            ? cfg[k]
            : k === 'follow' && can(7)
              ? cfg.follow.filter((x) => allowed(x.owner))
              : [])
      );
    db.users = (cepat ? self : all)
      .filter((r) => allowed(norm_(r[0])) && ['admin', 'member'].includes(norm_(r[5])))
      .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r) => ({
        id: norm_(r[0]),
        name: r[1],
        role: norm_(r[5]) === 'admin' ? 'Admin' : 'Member',
        status: norm_(r[7]) === 'y' ? 'Aktif' : 'Nonaktif',
        rights: hakAksesDashboard_(r)
      }));
    if (!cepat && can(6))
      refs.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r, i) => {
        const id = norm_(r[2]);
        if (!allowed(id)) return;
        db.refs.push({
          id: 'ref' + i,
          name: r[19],
          owner: id,
          prospect: r[3],
          status: r[23]
        });
        if (id === uid)
          db.profiles.push({
            id,
            ...kolomDashboard_(kolomProfil_.join(' '), r.slice(2)),
            herbalife: r[24] || ''
          });
      });
    const base =
      'date number goal amount name address phone mail village sub city province ';
    tahap = 'DATAKONSUMEN';
    const crm = barisDashboard_('DATAKONSUMEN');
    tahap = 'PROGRAM';
    if ([0, 2, 3, 14, 15].some(can)) db.people = daftarPeserta_(crm, refs, allowed);
    if (!can(3))
      db.people.forEach((p) => {
        delete p.notes;
      });
    if (!can(2))
      db.people.forEach((p, i) => {
        p.name = 'Peserta ' + (i + 1);
        p.id = 'p' + i;
        delete p.product64;
      });
    if (cepat) {
      for (const p of db.people) {
        delete p.notes;
        delete p.product64;
      }
      return { ok: true, uid, db, rev: '', fitOnly: true };
    }
    if (!cepat && (can(6) || can(2))) {
      const active = new Map();
      for (const r of refs) {
        const key = norm_(r[2]);
        if (!key || norm_(r[23]) !== 'aktif') continue;
        active.set(key, active.has(key) ? null : r);
      }
      if (can(6)) {
        db.refDirectory = [];
        db.refChildren = [];
        const parents = new Map();
        for (const r of crm) {
          const child = normalisasiIdPeserta_(r[12]),
            parent = norm_(r[26]);
          if (!child || child === '-' || !parent || parent === '-') continue;
          if (!parents.has(child)) parents.set(child, new Set());
          parents.get(child).add(parent);
        }
        // Menentukan direct melalui parents.has().
        const direct = (child) =>
          parents.has(child) &&
          parents.get(child).size === 1 &&
          parents.get(child).has(uid);
        for (const r of refs) {
          const id = norm_(r[2]);
          if (!admin && (!direct(id) || id === uid)) continue;
          db.refDirectory.push({
            user: id,
            name: r[3],
            alias: r[19],
            status: r[23],
            link: r[20],
            url: r[24] || '',
            usable: !!validasiLinkSponsor_(r[24])
          });
        }
        const seen = new Set();
        for (const r of crm) {
          const child = normalisasiIdPeserta_(r[12]),
            parent = norm_(r[26]);
          if (
            !child ||
            child === '-' ||
            !parent ||
            parent === '-' ||
            child === parent ||
            (!admin && (!direct(child) || parent !== uid))
          )
            continue;
          const key = JSON.stringify([child, parent]);
          if (seen.has(key)) continue;
          seen.add(key);
          const a = active.get(parent);
          db.refChildren.push({
            user: child,
            name: r[4],
            goal: r[2],
            parent,
            sponsor: (a && a[3]) || parent,
            alias: (a && a[19]) || '',
            url: (a && a[24]) || '',
            usable: !!(a && validasiLinkSponsor_(a[24]))
          });
        }
      }
      if (can(2))
        db.people.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (p) => {
          const a = active.get(p.owner);
          p.sponsorName = (a && a[3]) || '';
          p.checkUrl = (a && a[24]) || '';
          p.ambiguous = active.has(p.owner) && !a;
        });
    }
    if (can(12))
      db.crm = crm
        .filter((r) => {
          // Jangan sertakan umpan balik jika ID peserta terikat ke dua sponsor.
          const id = normalisasiIdPeserta_(r[12]);
          return allowed(norm_(r[26])) &&
            (admin || !id || id === '-' || cariSponsor_(id, crm) === uid);
        })
        .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r, i) => ({
          id: 'c' + i,
          ...kolomDashboard_(
            base +
              'user gender birth story feedback cert course _ sphone level smail coach coachPhone',
            r
          ),
          bound: norm_(r[26]),
          owner: norm_(r[26]) || r[19]
        }));
    tahap = 'FEEDBACK';
    if (can(12)) {
      const feedback = barisDashboard_('FEEDBACK');
      db.crm.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r) => {
        const a = feedback.find(
          (z) => normalisasiIdPeserta_(z[0]) === normalisasiIdPeserta_(r.user) && r.user && r.user !== '-'
        );
        if (a) {
          r.story = a[2];
          r.feedback = a[4] || a[3];
        }
      });
    }
    tahap = 'DAFTAR';
    if (can(5))
      db.orders = barisDashboard_('DAFTAR')
        .filter((r) => allowed(norm_(r[26])))
        .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r, i) => ({
          id: 'o' + i,
          ...kolomDashboard_(
            base +
              'bank receiver account transfer wa emailStatus paid _ status received _ receivedState',
            r
          ),
          owner: norm_(r[26]) || r[24],
          ...(admin
            ? {
                lanjutUat: r[1] === nomorUat_ &&
                  props.getProperty('pending.testabdullah') === 'new',
                proof: r[19] || '',
                bound: norm_(r[26]),
                sponsor: r[24] || '',
                sponsorPhone: r[25] || ''
              }
            : {})
        }));
    tahap = 'DataWE';
    if (can(7)) {
      const [head, ...we] = tabelDashboard_('DataWE').getDataRange().getDisplayValues();
      // Menentukan col melalui norm_().
      const col = (v) => head.findIndex((h) => norm_(h) === v);
      db.we = we
        .filter((r) => allowed(norm_(r[col('sponsorid64')])))
        .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r, i) => ({
          id: 'w' + i,
          ...kolomDashboard_('date name phone mail', r),
          owner: norm_(r[col('sponsorid64')]) || r[28],
          sphone: r[29],
          bmi: r[col('imt')] || r[31],
          score: r[col('total skoring')] || r[38],
          note: r[col('rekomendasi')] || r[40]
        }));
    }
    tahap = 'LogNotif';
    if (admin) {
      db.candidates = all
        .filter((r) => norm_(r[5]) === 'peserta')
        .map((r) => [norm_(r[0]), r[0] + ' · ' + r[1]]);
      const log = sheet_('LogNotif', idDatabasePengguna);
      if (log)
        db.logs = log
          .getDataRange()
          .getDisplayValues()
          .slice(1)
          .map((r, i) => ({
            id: 'l' + i,
            ...kolomDashboard_('name userid by mail phone _ status', r)
          }));
    }
    return {
      ok: true,
      uid,
      db,
      rev: admin ? rev : ''
    };
  } catch (err) {
    if (err.fit || q.change || q.asset) throw err;
    require_(false, 'D05 Gagal membaca ' + tahap + '. Periksa sumber dan izin akses.');
  } finally {
    if (q.change) lock.releaseLock();
  }
}

// Hubungkan pesanan setelah Admin memeriksa identitas. Tidak mengalihkan sponsor lama.

// Semua penulisan verifikasi berada di dalam ScriptLock kelolaDashboard_.
// Jangan menerima nominal pesanan, identitas, atau peran akun dari formulir sebagai sumber data.
// Membaca nominal pesanan untuk pemeriksaan pembayaran.
function amountOrder_(value) {
  const v = String(value || '')
    .trim()
    .replace(/^Rp\.?\s*/i, '')
    .replace(/,00$/, '');
  require_(/^(?:\d{1,15}|\d{1,3}(?:\.\d{3})+)$/.test(v), 'Periksa nominal di DAFTAR.');
  const n = Number(v.replace(/\./g, ''));
  require_(Number.isSafeInteger(n) && n > 0, 'Nominal harus positif.');
  return n;
}
// Pastikan kontak akun baru dapat dibaca kembali setelah nomor dinormalisasi.
// Nomor dengan awalan ganda dapat berubah saat dicek ulang di tabel pengguna.
function periksaKontakAktivasi_(nomor, email) {
  const angka = String(nomor || '').replace(/\D/g, '');
  const lokal = angka.replace(/^(62|0)/, '');
  require_(
    /^\d{9,15}$/.test(lokal) && !/^(62|0)/.test(lokal),
    'Periksa nomor HP peserta. Gunakan satu awalan 0 atau 62.'
  );
  require_(
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email || '')),
    'Email peserta diperlukan untuk membuat akun baru.'
  );
}

// Revisi 31 Desember 2026. Batasi simulasi pada satu pendaftaran internal.
const nomorUat_ = 'UAT-311226-ABDULLAH';

// Periksa pesanan, lalu aktifkan akun sesudah data CRM tersimpan.
function verifyOrder_(x, users, refs, actor, uji = false) {
  require_(
    x && (uji ? x.confirmUat === true : x.confirm === true) && x.snapshot,
    uji ? 'Konfirmasi simulasi diperlukan.' :
    'Konfirmasi penerimaan dana diperlukan.'
  );
  const order = String(x.number || '').trim(),
    uid = norm_(x.user),
    owner = norm_(x.owner);
  require_(
    order &&
      order !== '-' &&
      uid &&
      owner &&
      owner !== uid &&
      !/^[=]/.test(owner) &&
      !/^[=]/.test(uid),
    'Periksa pesanan dan akun.'
  );
  const od = tabelDashboard_('DAFTAR'),
    crm = tabelDashboard_('DATAKONSUMEN'),
    us = tabelDashboard_('TabelUser');
  const [h, ...orders] = od.getDataRange().getDisplayValues();
  const [hc, ...asli] = crm.getDataRange().getDisplayValues();
  const posisiCRM = indeksSponsorCRM_(hc);
  const rows = barisCRM_(hc, asli);
  const hu = us.getRange(1, 1, 1, 9).getDisplayValues()[0];
  require_(
    h[1] === 'No Pesanan' &&
      h[18] === 'Tgl Bayar' &&
      h[20] === 'Status Bayar' &&
      headerSponsor_(h[26]) &&
      hc[1] === 'No Pesanan' &&
      hc[12] === 'User ID' &&
      headerSponsor_(hc[posisiCRM]) &&
      hu[0] === 'User ID' &&
      hu[7] === 'Login' &&
      /^fit chall/i.test(hu[8]),
    'Periksa header database.'
  );
  // Menguji kondisi norm_(r[1]) === norm_(order).
  const match = (r) => norm_(r[1]) === norm_(order);
  const hits = orders.filter(match),
    existing = rows.filter(match);
  require_(
    hits.length === 1 && existing.length <= 1,
    'Nomor pesanan hilang atau ganda.'
  );
  const r = hits[0],
    pos = orders.indexOf(r) + 2,
    prior = existing[0];
  // Menyiapkan nilai mobile dari v.
  const mobile = (v) =>
    String(v || '')
      .replace(/\D/g, '')
      .replace(/^(62|0)/, '');
  // Menguji kondisi norm_(a) === norm_(b).
  const same = (a, b) => norm_(a) === norm_(b);
  const before = [
    r[1],
    r[2],
    r[3],
    r[4],
    r[6],
    r[7],
    r[15],
    r[19],
    r[20],
    r[24],
    r[25],
    norm_(r[26])
  ].map((v) => v || '');
  require_(
    JSON.stringify(before) === JSON.stringify(x.snapshot),
    'Pesanan berubah. Muat ulang dan periksa kembali.'
  );
  // Gunakan identitas dari sheet. Tolak simulasi jika ada bukti pembayaran.
  if (uji) {
    require_(
      r[1] === nomorUat_ &&
        r[2] === 'Jaga Stamina' &&
        r[4] === 'testAbdullah' &&
        mobile(r[6]) === '99900000001' &&
        r[7] === 'testabdullah@example.invalid' &&
        r[12] === 'UAT - tanpa transaksi' &&
        uid === 'testabdullah' &&
        owner === 'hestiy' &&
        same(r[26], owner) &&
        ['menunggu', 'uat'].includes(norm_(r[20])) &&
        [15, 18, 19].every((kolom) => ['', '-'].includes(norm_(r[kolom]))),
      'Pesanan tidak sesuai dengan data uji.'
    );
  } else {
    require_(
      !same(r[1], nomorUat_) && !same(r[12], 'UAT - tanpa transaksi') &&
        uid !== 'testabdullah',
      'Data uji tidak dapat diverifikasi sebagai pembayaran.'
    );
  }
  require_(
    uji || [
      '',
      '-',
      'menunggu',
      'pending',
      'belum bayar',
      'belum',
      'ok',
      'lunas',
      'sudah bayar',
      'konfirmasi'
    ].includes(norm_(r[20])),
    'Status pembayaran tidak dapat diproses.'
  );
  require_(
    norm_(r[4]) &&
      mobile(r[6]).length >= 8 &&
      ['Turun Berat Badan', 'Naik Berat Badan', 'Jaga Stamina'].includes(r[2]),
    'Periksa profil dan program.'
  );
  if (!uji) {
    const price = amountOrder_(r[3]);
    const target = amountOrder_(r[15] && r[15] !== '-' ? r[15] : r[3]);
    require_(
      price > 0 && amountOrder_(x.amount) === target,
      'Nominal dana masuk berbeda dari tagihan.'
    );
  }
  const owners = users.filter((u) => same(u[0], owner)),
    sponsor = owners[0];
  require_(
    owners.length === 1 &&
      norm_(sponsor[7]) === 'y' &&
      ['member', 'admin'].includes(norm_(sponsor[5])) &&
      tautanPembelian_(owner, refs),
    'Sponsor harus aktif dengan link Herbalife valid.'
  );
  require_(!norm_(r[26]) || same(r[26], owner), 'Sponsor pesanan berbeda.');
  if (!norm_(r[26]) && mobile(r[25]))
    require_(
      mobile(r[25]) === mobile(sponsor[3]) ||
        refs.some(
          (f) =>
            same(f[2], owner) &&
            norm_(f[23]) === 'aktif' &&
            mobile(f[6]) === mobile(r[25])
        ),
      'HP sponsor berbeda. Periksa referral.'
    );
  // Menentukan compatible melalui same().
  const compatible = (name, phone, mail) =>
    same(name, r[4]) &&
    mobile(phone) === mobile(r[6]) &&
    (!norm_(r[7]) || same(mail, r[7]));
  if (prior)
    require_(
      compatible(prior[4], prior[6], prior[7]) &&
        same(prior[2], r[2]) &&
        (!norm_(prior[26]) || same(prior[26], owner)) &&
        ['', '-', uid].includes(normalisasiIdPeserta_(prior[12])),
      'Data CRM, sponsor atau akun tidak cocok.'
    );
  require_(
    !rows.some((z) => z !== prior && normalisasiIdPeserta_(z[12]) === uid),
    'Akun sudah terhubung ke pesanan lain.'
  );
  const props = PropertiesService.getScriptProperties(),
    marker = 'pending.' + uid;
  const matches = users.filter((u) => same(u[0], uid));
  const account = matches[0];
  if (uji) {
    // Pemulihan hanya untuk akun belum aktif dengan identitas yang sama.
    require_(
      account
        ? props.getProperty(marker) === 'new' && norm_(account[7]) === 'n'
        : !prior && norm_(r[20]) === 'menunggu',
      'Akun uji sudah aktif atau perlu diperiksa.'
    );
    require_(!prior || prior[3] === '0', 'Periksa nominal CRM uji.');
  }
  if (uji ? !account : x.create) {
    // Tolak sebelum membuat akun, menulis CRM atau mengubah status pembayaran.
    periksaKontakAktivasi_(r[6], r[7]);
    require_(!matches.length, 'User ID sudah ada. Pilih akun yang sesuai.');
    require_(
      !users.some((u) => norm_(u[5]) === 'peserta' && compatible(u[1], u[3], u[2])),
      'Peserta sudah memiliki akun. Pilih akun yang ada.'
    );
    buatAkunDashboard_(
      {
        login: uid,
        role: 'peserta',
        name: r[4],
        mail: r[7],
        phone: mobile(r[6]),
        pass: x.pass
      },
      users
    );
    SpreadsheetApp.flush();
  } else {
    require_(
      matches.length === 1 &&
        norm_(account[5]) === 'peserta' &&
        compatible(account[1], account[3], account[2]),
      'Identitas akun peserta tidak cocok.'
    );
    require_(
      norm_(account[8]) === 'y' &&
        Number(account[6] || 0) === 0 &&
        (norm_(account[7]) === 'y' || props.getProperty(marker) === 'new'),
      'Periksa status atau penguncian akun.'
    );
  }
  const current = barisDashboard_('DAFTAR')[pos - 2];
  require_(
    current && JSON.stringify(current) === JSON.stringify(r),
    'Pesanan berubah saat diproses. Muat ulang dan pilih akun yang sudah dibuat.'
  );
  const currentCRM = barisDashboard_('DATAKONSUMEN');
  require_(
    JSON.stringify(currentCRM.filter(match)) === JSON.stringify(existing) &&
      (!prior ||
        JSON.stringify(currentCRM[rows.indexOf(prior)]) === JSON.stringify(prior)),
    'CRM berubah. Muat ulang sebelum melanjutkan.'
  );
  const idx = rows.indexOf(prior) + 2;
  if (!prior) {
    const line = [
      ...r.slice(0, 12),
      uid,
      '',
      '',
      '',
      '',
      '',
      '',
      sponsor[1],
      sponsor[3],
      sponsor[5],
      sponsor[2],
      // Biarkan coach kosong sampai ditunjuk secara terpisah.
      '',
      '',
      '',
      owner
    ];
    require_(
      line.every((v) => !/^\s*=/.test(String(v))),
      'Periksa nilai CRM.'
    );
    // Nilai CRM simulasi selalu nol. Harga katalog di DAFTAR tetap asli.
    if (uji) line[3] = '0';
    // Hilangkan kolom cadangan hanya untuk susunan Z.
    if (posisiCRM === 25) line.splice(25, 1);
    const dest = crm.getRange(crm.getLastRow() + 1, 1, 1, line.length);
    require_(dest.isBlank(), 'Baris CRM berubah.');
    dest.setNumberFormat('@').setValues([line]);
  } else {
    if (!norm_(prior[26])) crm.getRange(idx, posisiCRM + 1).setNumberFormat('@').setValue(owner);
    if (!['', '-'].includes(normalisasiIdPeserta_(prior[12]))) require_(normalisasiIdPeserta_(prior[12]) === uid);
    else crm.getRange(idx, 13).setNumberFormat('@').setValue(uid);
  }
  if (!norm_(r[26])) od.getRange(pos, 27).setNumberFormat('@').setValue(owner);
  const statusAkhir = uji ? 'UAT' : 'Lunas';
  if (!uji && (!r[18] || r[18] === '-')) {
    od.getRange(pos, 19).setValue(new Date());
  }
  if (r[20] !== statusAkhir) od.getRange(pos, 21).setValue(statusAkhir);
  SpreadsheetApp.flush();
  const persisted = barisDashboard_('DAFTAR').filter(match),
    connected = barisDashboard_('DATAKONSUMEN').filter(match);
  require_(
    persisted.length === 1 &&
      persisted[0][20] === statusAkhir &&
      same(persisted[0][26], owner) &&
      connected.length === 1 &&
      (!uji || connected[0][3] === '0') &&
      normalisasiIdPeserta_(connected[0][12]) === uid &&
      same(connected[0][26], owner),
    'Periksa penyimpanan pembayaran dan CRM sebelum aktivasi.'
  );
  const fresh = barisDashboard_('TabelUser'),
    f = fresh.filter((u) => same(u[0], uid));
  require_(
    f.length === 1 &&
      norm_(f[0][5]) === 'peserta' &&
      compatible(f[0][1], f[0][3], f[0][2]) &&
      norm_(f[0][8]) === 'y' &&
      Number(f[0][6] || 0) === 0,
    'Periksa akun sebelum aktivasi.'
  );
  if (norm_(f[0][7]) !== 'y') {
    require_(props.getProperty(marker) === 'new', 'Akun dinonaktifkan.');
    us.getRange(fresh.indexOf(f[0]) + 2, 8).setValue('Y');
    SpreadsheetApp.flush();
  }
  const active = barisDashboard_('TabelUser').filter((u) => same(u[0], uid));
  require_(
    active.length === 1 && norm_(active[0][7]) === 'y' && norm_(active[0][8]) === 'y',
    'Periksa akses peserta.'
  );
  if (props.getProperty(marker)) props.deleteProperty(marker);
  console.log(uji ? 'Aktivasi UAT %s oleh %s' : 'Verifikasi pesanan %s oleh %s', order, actor);
}

// Akun baru menggunakan verifier bcrypt yang dibaca Authentication.gs R48.
// Membuat akun pengguna setelah memeriksa data yang diperlukan.
function buatAkunDashboard_(x, all) {
  const id = norm_(x.login),
    role = norm_(x.role);
  require_(
    /^[a-z][a-z0-9._-]{5,29}$/.test(id) && !id.startsWith('r32.') && id !== 'selesai',
    'Periksa User ID.'
  );
  require_(!all.some((r) => norm_(r[0]) === id), 'User ID sudah ada.');
  require_(['member', 'peserta', 'admin'].includes(role));
  require_(
    [x.name, x.mail, x.phone].every(
      (v) => typeof v === 'string' && v.length < 150 && !/^\s*=/.test(v)
    ) &&
      x.name.trim() &&
      /^\d{9,15}$/.test(x.phone) &&
      /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.mail),
    'Periksa nama dan kontak.'
  );
  require_(
    typeof x.pass === 'string' &&
      x.pass.length >= 12 &&
      Utilities.newBlob(x.pass).getBytes().length <= 72,
    'Gunakan minimal 12 karakter dan maksimal 72 byte.'
  );
  const random = Utilities.getUuid()
    .replace(/-/g, '')
    .match(/../g)
    .map((v) => parseInt(v, 16));
  const salt = '$2a$10$' + pustakaBcrypt_.encodeBase64(random, 16);
  const verifier = pustakaBcrypt_.hashSync(x.pass, salt);
  require_(verifikasiSandi_(verifier, x.pass), 'Pembuatan akun gagal.');
  const flags = menuDashboard_.map((n) =>
    role === 'admin' || (role === 'member' && [0, 2, 6].includes(n)) ? 'Y' : 'N'
  );
  const row = [
    id,
    x.name.trim(),
    x.mail,
    x.phone,
    verifier,
    role,
    0,
    role === 'peserta' ? 'N' : 'Y',
    role === 'peserta' ? 'Y' : 'N',
    ...flags,
    role === 'admin' ? 'Y' : 'N',
    role === 'admin' ? 'Y' : 'N',
    'N'
  ];
  const s = tabelDashboard_('TabelUser'),
    i = s.getLastRow() + 1;
  s.getRange(i, 1, 1, 6).setNumberFormat('@');
  s.getRange(i, 1, 1, 20).setValues([row]);
  if (role === 'peserta')
    PropertiesService.getScriptProperties().setProperty('pending.' + id, 'new');
}

// Hanya dipanggil dari cabang admin kelolaDashboard_ di dalam ScriptLock.
// Tanda _ adalah kolom yang tidak diisi dari formulir manual.
// Menambahkan satu baris pada tabel relasi.
function tambahRelasi_(request, users) {
  const { kind, record: x } = request || {};
  require_(
    ['orders', 'crm', 'we'].includes(kind) &&
      x &&
      typeof x === 'object' &&
      !Array.isArray(x),
    'Form tidak valid.'
  );
  const base =
    'date number goal amount name address phone mail village sub city province ';
  const mapping = {
    orders: [
      'DAFTAR',
      base +
        'bank receiver account transfer wa emailStatus paid _ status received _ receivedState sponsor sphone owner'
    ],
    crm: [
      'DATAKONSUMEN',
      base +
        '_ gender birth story feedback cert course sponsor sphone level smail coach coachPhone _ owner'
    ],
    we: [
      'DataWE',
      'date name phone mail ' +
        '_ '.repeat(24) +
        'sponsor sphone _ bmi _ _ _ _ _ _ score _ note _ owner'
    ]
  };
  const [name, keys] = mapping[kind],
    columns = keys.split(' ');
  // Mengubah masukan menjadi teks.
  const text = (v) => {
    const str = String(v == null ? '' : v).trim();
    require_(
      str.length <= 350 && !/^[=]/.test(str),
      'Periksa panjang dan awalan data.'
    );
    return str;
  };
  const id = norm_(x.owner);
  const hit = users.filter((r) => norm_(r[0]) === id);
  require_(
    id &&
      hit.length === 1 &&
      norm_(hit[0][7]) === 'y' &&
      ['admin', 'member'].includes(norm_(hit[0][5])),
    'Pilih sponsor aktif.'
  );
  const u = hit[0];
  const data = {
    ...x,
    owner: id,
    sponsor: u[1],
    sphone: u[3],
    level: u[5],
    smail: u[2]
  };
  require_(text(x.name) && text(x.date), 'Tanggal dan nama wajib diisi.');
  require_(
    /^\+?[0-9][0-9 ()-]*$/.test(text(x.phone)) &&
      /^\d{9,15}$/.test(text(x.phone).replace(/\D/g, '')),
    'Periksa nomor HP.'
  );
  // Pesanan manual baru harus siap dipakai untuk aktivasi.
  // Pesanan historis tetap dapat dikaitkan ke akun lama sesuai aturan semula.
  if (kind === 'orders') {
    periksaKontakAktivasi_(text(x.phone), text(x.mail));
  }
  if (text(x.mail))
    require_(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text(x.mail)), 'Periksa email.');
  if (kind !== 'we') {
    require_(
      text(x.number) &&
        text(x.number) !== '-' &&
        ['Turun Berat Badan', 'Naik Berat Badan', 'Jaga Stamina'].includes(x.goal),
      'Periksa nomor pesanan dan program.'
    );
    require_(/^\d{1,15}$/.test(text(x.amount)), 'Harga harus berupa angka rupiah.');
    if (kind === 'orders')
      require_(['Menunggu', 'Ditolak'].includes(x.status), 'Periksa status bayar.');
  }
  const s = tabelDashboard_(name);
  const [head, ...existing] = s.getDataRange().getDisplayValues();
  // Form tambah CRM mengikuti susunan yang sama dengan aktivasi.
  if (kind === 'crm' && indeksSponsorCRM_(head) === 25) columns.splice(25, 1);
  // Memeriksa data sesuai masukan fungsi.
  const check = (h) => columns.indexOf(h);
  require_(
    headerSponsor_(head[columns.length - 1]) &&
      head[check('name')] === 'Nama' &&
      (kind === 'we'
        ? head[40] === 'Rekomendasi'
        : head[1] === 'No Pesanan' &&
          head[12] === (kind === 'orders' ? 'Pembayaran' : 'User ID')),
    'Struktur kolom ' + name + ' berubah. Periksa sebelum menyimpan.'
  );
  if (kind === 'we') {
    // Menyisakan angka dari nilai masukan.
    const digits = (v) =>
      String(v || '')
        .replace(/\D/g, '')
        .replace(/^(62|0)/, '');
    require_(
      !existing.some(
        (r) =>
          String(r[0]).trim() === text(x.date) &&
          digits(r[2]) === digits(x.phone) &&
          norm_(r[42]) === id
      ),
      'Prospek dengan waktu dan sponsor yang sama sudah ada.'
    );
  } else {
    require_(
      !existing.some((r) => norm_(r[1]) === norm_(x.number)),
      'Nomor pesanan sudah ada di ' + name + '.'
    );
    const other = barisDashboard_(kind === 'orders' ? 'DATAKONSUMEN' : 'DAFTAR').filter(
      (r) => norm_(r[1]) === norm_(x.number)
    );
    require_(
      other.length <= 1 &&
        other.every(
          (r) =>
            String(r[1]).trim() === text(x.number) &&
            (!norm_(r[26]) || norm_(r[26]) === id) &&
            norm_(r[4]) === norm_(x.name) &&
            norm_(r[2]) === norm_(x.goal)
        ),
      'Cocokkan nomor, nama, program dan sponsor dengan pesanan terkait.'
    );
  }
  if (kind === 'orders') {
    require_(!text(x.paid), 'Tanggal bayar diisi saat verifikasi.');
    if (text(x.transfer))
      require_(
        /^\d{1,15}$/.test(text(x.transfer)) && Number(x.transfer) > 0,
        'Nominal transfer harus angka rupiah.'
      );
  }
  const row = columns.map((k) => (k === '_' ? '' : text(data[k])));
  if (kind !== 'we') row[3] = Number(row[3]);
  const i = s.getLastRow() + 1;
  const range = s.getRange(i, 1, 1, row.length);
  require_(range.isBlank(), 'Baris tujuan terisi. Muat ulang.');
  range.setNumberFormat('@');
  if (kind !== 'we') s.getRange(i, 4).setNumberFormat('0');
  range.setValues([row]);
}
