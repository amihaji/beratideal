// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.45 | 24 Desember 2026 | Audit CRUD. Tambah satu baris relasi, validasi sponsor dan kolom.
// Pemasangan: timpa Dashboard.gs lalu perbarui deployment yang sama sebelum mengunggah frontend.
// R67.42 | 24 Desember 2026 | Cek Link Sponsor dan tabel Referral sesuai akses.
// R67.38 | 23 Desember 2026 | Muat Fit Tracker dulu, menu lainnya saat dibuka.
// R67.20 | Seluruh fungsi privat. Satu pintu melalui fitApi R48.
const source64_ = {
  DAFTAR: '1Kqi2rnXgNByYEKW3eT5rivnH4KfuL-94C-ep15_BFHg',
  REFERRAL: '1QBXPEYLNDYuu_dsoyTE6cgshLLq_fpNA7QNEWXXUuJc',
  DataWE: '1Oto0_yxgJID5GD08EwE4509_A5MSN7vXp3havvUoAco'
};
const menus64_ = [0, 14, 15, 2, 7, 12, 6, 5];
const master64_ = [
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
const profile64_ =
  'user name gender birth phone mail address village sub city province holder bank number holder2 bank2 number2 alias'.split(
    ' '
  );
// Mencari sheet yang digunakan oleh modul dashboard.
function table64_(name) {
  const s = sheet_(
    name,
    source64_[name] ||
      (['TabelUser', 'LogNotif'].includes(name) ? userDB26 : DB.production)
  );
  require_(s, 'Tidak ada tabel ' + name);
  return s;
}
// Mengambil baris data yang akan diproses.
function rows64_(name) {
  const s = table64_(name);
  return s.getDataRange().getDisplayValues().slice(1);
}
// Dijalankan pemilik satu kali. Tidak menimpa header yang sudah berisi data.
// Memasang dashboard.
function pasangDashboard64_() {
  const specs = [
    ['REFERRAL', 25, 'Link Member Herbalife'],
    ['DAFTAR', 27, 'SponsorID64'],
    ['DataWE', 43, 'SponsorID64'],
    ['DATAKONSUMEN', 27, 'SponsorID64']
  ];
  table64_('PROGRAM');
  table64_('TabelUser');
  table64_('DataWE');
  specs.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ ([n, c, h]) => {
    const s = table64_(n);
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
    p.setProperty('FOLDER64', DriveApp.createFolder('Beratidealku R64 Privat').getId());
  folder64_();
}
// Mengambil folder penyimpanan dashboard.
function folder64_() {
  const f = DriveApp.getFolderById(
    PropertiesService.getScriptProperties().getProperty('FOLDER64')
  );
  require_(
    f.getSharingAccess() === DriveApp.Access.PRIVATE,
    'Periksa izin folder R64.'
  );
  return f;
}
// Menentukan kolom yang tersedia pada tabel.
function fields64_(keys, r) {
  const o = {};
  keys.split(' ').forEach((k, i) => {
    if (k !== '_') o[k] = String(r[i] || '');
  });
  return o;
}
// Memproses tautan dengan memanggil k.split().
function link64_(v) {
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
function id64_(v) {
  return norm_(v).replace(/^r32\./, '');
}
// Mencari sponsor yang terkait dengan peserta.
function sponsor64_(id, crm) {
  const ids = [
    ...new Set(
      crm
        .filter((r) => id64_(r[12]) === id)
        .map((r) => norm_(r[26]))
        .filter(Boolean)
    )
  ];
  return ids.length === 1 ? ids[0] : '';
}
// Menentukan tujuan pembelian berdasarkan sponsor.
function buy64_(owner, refs) {
  const a = refs.filter(
    (r) => owner && norm_(r[2]) === owner && norm_(r[23]) === 'aktif'
  );
  return a.length === 1 ? link64_(a[0][24]) : '';
}
// Memproses product dengan memanggil id64_().
function product64_(id) {
  try {
    return buy64_(sponsor64_(id64_(id), rows64_('DATAKONSUMEN')), rows64_('REFERRAL'));
  } catch (e) {
    return '';
  }
}
// Menyimpan profil referral.
function profileSave64_(id, x, refs) {
  const s = table64_('REFERRAL');
  require_(
    s.getRange('Y1').getValue() === 'Link Member Herbalife',
    'Jalankan pasangDashboard64_ dahulu.'
  );
  const a = norm_(x.alias);
  require_(
    x.name && /^[a-z0-9_-]{2,40}$/.test(a) && link64_(x.herbalife),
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
  const values = profile64_.map((k) =>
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
function rights64_(r) {
  const rights = menus64_.filter((n, i) => norm_(r[9 + i]) === 'y');
  if (rights.includes(2)) rights.push(3);
  return rights;
}
// Menyimpan perubahan akun pengguna.
function userSave64_(uid, x, rows) {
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
    s = table64_('TabelUser'),
    i = rows.indexOf(r) + 2;
  require_(
    norm_(x.role) === norm_(r[5]) && x.name === r[1],
    'Perubahan identitas harus melalui dbUser.'
  );
  require_(
    x.rights.includes(2) === x.rights.includes(3),
    'Peserta dan Aktivitas memakai satu izin. Pilih keduanya atau kosongkan keduanya.'
  );
  const flags = menus64_.map((n, i) =>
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
function config64_(rev) {
  return rev
    ? JSON.parse(DriveApp.getFileById(rev).getBlob().getDataAsString())
    : Object.fromEntries(master64_.map((k) => [k, []]));
}
// Memperbarui x.asset saat memproses store.
function store64_(cfg) {
  master64_.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (k) => {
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
        x.asset = folder64_().createFile(blob).getId();
        delete x.file;
      }
      if (x.asset)
        require_(
          k === 'media' &&
            folder64_()
              .getFilesByName(DriveApp.getFileById(x.asset).getName())
              .hasNext() &&
            DriveApp.getFileById(x.asset).getParents().next().getId() ===
              folder64_().getId() &&
            ['application/pdf', 'video/mp4'].includes(
              DriveApp.getFileById(x.asset).getMimeType()
            )
        );
    });
  });
  const f = folder64_().createFile(
    'Master-' + Date.now() + '.json',
    JSON.stringify(cfg),
    MimeType.PLAIN_TEXT
  );
  PropertiesService.getScriptProperties().setProperty('MASTER64', f.getId());
}
// Menyusun daftar peserta sesuai hak akses.
function participants64_(crm, refs, allowed) {
  const people = new Map();
  // Menyiapkan identitas pengguna dari data akun.
  function person(id, name, goal) {
    if (!id || id === '-' || people.has(id)) return people.get(id);
    const owner = sponsor64_(id, crm);
    if (!allowed(owner)) return;
    const p = {
      id,
      name,
      notes: {},
      goal: ['Turun Berat Badan', 'Naik Berat Badan', 'Jaga Stamina'].includes(goal)
        ? goal
        : 'Belum tercatat',
      owner,
      product64: buy64_(owner, refs),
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
  crm.forEach((r) => person(id64_(r[12]), r[4], r[2]));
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
  table64_('PROGRAM')
    .getDataRange()
    .getValues()
    .slice(1)
    .forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r, index) => {
      const d = Number(r[2]),
        p = person(id64_(r[1]), String(r[4]), r[3]);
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
function manage64_(user, q) {
  require_(['admin', 'member'].includes(user.role), 'Akses ditolak.');
  const lock = LockService.getScriptLock();
  let tahap = 'TabelUser';
  if (q.change) lock.waitLock(15000);
  try {
    const uid = norm_(user.userId),
      admin = user.role === 'admin';
    const all = rows64_('TabelUser'),
      self = all.filter((r) => norm_(r[0]) === uid);
    require_(
      self.length === 1 && norm_(self[0][5]) === user.role && norm_(self[0][7]) === 'y',
      'Sesi berakhir.'
    );
    const rights = rights64_(self[0]),
      // Memeriksa izin untuk tindakan yang diminta.
      can = (i) => admin || rights.includes(i);
    // Memeriksa apakah tindakan diizinkan untuk pengguna.
    const allowed = (id) => admin || uid === id;
    const cepat = q.fitOnly === true && !q.change && !q.asset && can(0);
    const props = PropertiesService.getScriptProperties();
    tahap = 'MASTER64 di Drive';
    let rev = cepat ? '' : props.getProperty('MASTER64') || '',
      cfg =
        cepat || q.change === 'addRecord' ? {} : admin || can(7) ? config64_(rev) : {};
    tahap = 'REFERRAL';
    const refs = cepat || q.change === 'addRecord' ? [] : rows64_('REFERRAL');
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
      } else if (k === 'newUser' && admin) createUser64_(q.value, all);
      else if (k === 'bind' && admin) bind64_(q.value, all, refs);
      else if (k === 'profiles' && can(6)) profileSave64_(uid, q.value, refs);
      else if (k === 'users' && admin) userSave64_(uid, q.value, all);
      else {
        require_(admin && (master64_.includes(k) || k === 'restore'), 'Akses ditolak.');
        require_(q.rev === rev, 'Master berubah. Muat ulang dahulu.');
        if (k === 'restore')
          cfg = Object.fromEntries(master64_.map((n) => [n, q.value[n]]));
        else cfg[k] = q.value;
        store64_(cfg);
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
        f.getParents().next().getId() === folder64_().getId() &&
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
      master64_.forEach(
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
        rights: rights64_(r)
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
            ...fields64_(profile64_.join(' '), r.slice(2)),
            herbalife: r[24] || ''
          });
      });
    const base =
      'date number goal amount name address phone mail village sub city province ';
    tahap = 'DATAKONSUMEN';
    const crm = rows64_('DATAKONSUMEN');
    tahap = 'PROGRAM';
    if ([0, 2, 3, 14, 15].some(can)) db.people = participants64_(crm, refs, allowed);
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
          const child = id64_(r[12]),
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
            usable: !!link64_(r[24])
          });
        }
        const seen = new Set();
        for (const r of crm) {
          const child = id64_(r[12]),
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
            usable: !!(a && link64_(a[24]))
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
        .filter((r) => allowed(norm_(r[26])))
        .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r, i) => ({
          id: 'c' + i,
          ...fields64_(
            base +
              'user gender birth story feedback cert course _ sphone level smail coach coachPhone',
            r
          ),
          bound: norm_(r[26]),
          owner: norm_(r[26]) || r[19]
        }));
    tahap = 'FEEDBACK';
    if (can(12)) {
      const feedback = rows64_('FEEDBACK');
      db.crm.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r) => {
        const a = feedback.find(
          (z) => id64_(z[0]) === id64_(r.user) && r.user && r.user !== '-'
        );
        if (a) {
          r.story = a[2];
          r.feedback = a[4] || a[3];
        }
      });
    }
    tahap = 'DAFTAR';
    if (can(5))
      db.orders = rows64_('DAFTAR')
        .filter((r) => allowed(norm_(r[26])))
        .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r, i) => ({
          id: 'o' + i,
          ...fields64_(
            base +
              'bank receiver account transfer wa emailStatus paid _ status received _ receivedState',
            r
          ),
          owner: norm_(r[26]) || r[24]
        }));
    tahap = 'DataWE';
    if (can(7)) {
      const [head, ...we] = table64_('DataWE').getDataRange().getDisplayValues();
      // Menentukan col melalui norm_().
      const col = (v) => head.findIndex((h) => norm_(h) === v);
      db.we = we
        .filter((r) => allowed(norm_(r[col('sponsorid64')])))
        .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r, i) => ({
          id: 'w' + i,
          ...fields64_('date name phone mail', r),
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
      const log = sheet_('LogNotif', userDB26);
      if (log)
        db.logs = log
          .getDataRange()
          .getDisplayValues()
          .slice(1)
          .map((r, i) => ({
            id: 'l' + i,
            ...fields64_('name userid by mail phone _ status', r)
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
// Menautkan akun dengan data peserta.
function bind64_(x, users, refs) {
  const id = norm_(x.user),
    owner = norm_(x.owner);
  const order = String(x.number || '').trim();
  require_(
    order &&
      order !== '-' &&
      id &&
      owner &&
      !/^=/.test(id + owner) &&
      !owner.startsWith('=')
  );
  require_(
    users.filter((r) => norm_(r[0]) === id && norm_(r[5]) === 'peserta').length === 1,
    'Periksa akun peserta.'
  );
  require_(
    buy64_(owner, refs) &&
      users.some(
        (r) =>
          norm_(r[0]) === owner &&
          norm_(r[7]) === 'y' &&
          ['admin', 'member'].includes(norm_(r[5]))
      ),
    'Lengkapi profil sponsor dahulu.'
  );
  const crm = rows64_('DATAKONSUMEN');
  require_(
    !crm.some((r) => id64_(r[12]) === id && norm_(r[26]) && norm_(r[26]) !== owner),
    'Peserta memiliki sponsor lain.'
  );
  const targets = ['DATAKONSUMEN', 'DAFTAR'].map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (n) => {
    const s = table64_(n),
      a = n === 'DAFTAR' ? rows64_(n) : crm;
    const hits = a.filter((r) => String(r[1]).trim() === order);
    require_(
      hits.length === 1 && s.getRange('AA1').getValue() === 'SponsorID64',
      'Nomor pesanan harus unik pada kedua tabel.'
    );
    const r = hits[0],
      i = a.indexOf(r) + 2;
    require_(!norm_(r[26]) || norm_(r[26]) === owner, 'Sponsor sudah terikat.');
    if (n === 'DATAKONSUMEN')
      require_(['', '-', id].includes(id64_(r[12])), 'Akun sudah terikat.');
    return {
      s,
      i
    };
  });
  targets.forEach(({ s, i }) => s.getRange(i, 27).setNumberFormat('@').setValue(owner));
  targets[0].s.getRange(targets[0].i, 13).setNumberFormat('@').setValue(id);
}

// Akun baru menggunakan verifier bcrypt yang dibaca Authentication.gs R48.
// Membuat akun pengguna setelah memeriksa data yang diperlukan.
function createUser64_(x, all) {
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
  const salt = '$2a$10$' + bcrypt30_.encodeBase64(random, 16);
  const verifier = bcrypt30_.hashSync(x.pass, salt);
  require_(verify30_(verifier, x.pass), 'Pembuatan akun gagal.');
  const flags = menus64_.map((n) =>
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
    'Y',
    role === 'peserta' ? 'Y' : 'N',
    ...flags,
    role === 'admin' ? 'Y' : 'N',
    role === 'admin' ? 'Y' : 'N',
    'N'
  ];
  const s = table64_('TabelUser'),
    i = s.getLastRow() + 1;
  s.getRange(i, 1, 1, 6).setNumberFormat('@');
  s.getRange(i, 1, 1, 20).setValues([row]);
}

// Hanya dipanggil dari cabang admin manage64_ di dalam ScriptLock.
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
      require_(
        ['Menunggu', 'Lunas', 'Ditolak'].includes(x.status),
        'Periksa status bayar.'
      );
  }
  const s = table64_(name);
  const [head, ...existing] = s.getDataRange().getDisplayValues();
  // Memeriksa data sesuai masukan fungsi.
  const check = (h) => columns.indexOf(h);
  require_(
    head[columns.length - 1] === 'SponsorID64' &&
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
    const other = rows64_(kind === 'orders' ? 'DATAKONSUMEN' : 'DAFTAR').filter(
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
  const row = columns.map((k) => (k === '_' ? '' : text(data[k])));
  if (kind !== 'we') row[3] = Number(row[3]);
  const i = s.getLastRow() + 1;
  const range = s.getRange(i, 1, 1, row.length);
  require_(range.isBlank(), 'Baris tujuan terisi. Muat ulang.');
  range.setNumberFormat('@');
  if (kind !== 'we') s.getRange(i, 4).setNumberFormat('0');
  range.setValues([row]);
}
