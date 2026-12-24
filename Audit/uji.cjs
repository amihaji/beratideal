// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
const fs = require('fs'),
  vm = require('vm'),
  a = require('assert').strict;
const headers = require('./kolom.json'),
  data = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k, [v]]));
// Menyiapkan nilai pengguna dari id, role.
const user = (id, role) => [
  id,
  id,
  'test@example.org',
  '08123456789',
  '',
  role,
  '0',
  'Y',
  'N',
  ...Array(11).fill('Y')
];
Object.assign(data, {
  TabelUser: [
    ['User ID', '', '', '', '', '', '', 'Login', 'Fit Challange'],
    user('admin1', 'admin'),
    user('coach1', 'member'),
    user('coach2', 'member'),
    user('murid1', 'peserta')
  ],
  PROGRAM: [[]],
  FEEDBACK: [[]],
  LogNotif: [[]]
});
// Mengakses sheet berdasarkan nama.
const sheet_ = (n) => {
  const d = data[n];
  a.ok(d, n);
  return {
    // Mengambil terakhir baris.
    getLastRow: () => d.length,
    // Mengambil data range.
    getDataRange: () => ({
      // Mengambil display values.
      getDisplayValues: () => d.map((r) => r.map(String)),
      // Meniru perilaku getValues untuk pengujian lokal.
      getValues: () => d
    }),
    // Meniru perilaku getRange untuk pengujian lokal.
    getRange(i, j, h = 1, w = 1) {
      if (typeof i === 'string') return { /* Meniru perilaku getValue untuk pengujian lokal. */ getValue: () => d[0][i === 'AA1' ? 26 : 24] };
      return {
        // Mengambil display values.
        getDisplayValues: () => [d[i - 1].slice(j - 1, j - 1 + w)],
        // Memeriksa kondisi blank.
        isBlank: () => !d[i - 1],
        // Mengatur nomor format.
        setNumberFormat() {
          return this;
        },
        // Meniru perilaku setValue untuk pengujian lokal.
        setValue(x) {
          this.setValues([[x]]);
        },
        // Meniru perilaku setValues untuk pengujian lokal.
        setValues([r]) {
          a.equal(r.length, w);
          let row = (d[i - 1] ??= []);
          r.forEach((v, k) => (row[j - 1 + k] = v));
        }
      };
    }
  };
};
const props = {},
  files = {};
let seq = 0;
let c = {
  sheet_,
  // Menyeragamkan nilai sebelum dibandingkan.
  norm_: (x) =>
    String(x ?? '')
      .trim()
      .toLowerCase(),
  // Menghentikan proses dengan pesan bila syarat tidak terpenuhi.
  require_: (v, m) => {
    if (!v) throw Error(m || 'ditolak');
  },
  DB: { production: 'db' },
  userDB26: 'user',
  SpreadsheetApp: { /* Meniru perilaku flush untuk pengujian lokal. */ flush() {} },
  PropertiesService: {
    // Mengambil script properties.
    getScriptProperties: () => ({
      // Mengambil property.
      getProperty: (k) => props[k],
      // Menghapus property.
      deleteProperty: (k) => delete props[k],
      // Mengatur property.
      setProperty: (k, v) => (props[k] = v)
    })
  },
  LockService: { /* Mengambil script lock. */ getScriptLock: () => ({ /* Meniru perilaku waitLock untuk pengujian lokal. */ waitLock() {}, /* Meniru perilaku releaseLock untuk pengujian lokal. */ releaseLock() {} }) },
  // Menyiapkan kumpulan soal kuis.
  bank_: () => [],
  MimeType: { PLAIN_TEXT: 'txt' },
  DriveApp: {
    Access: { PRIVATE: 1 },
    // Mengambil folder berdasarkan id.
    getFolderById: () => ({
      // Mengambil sharing akses.
      getSharingAccess: () => 1,
      // Membuat berkas.
      createFile: (name, v) => {
        const id = 'f' + ++seq;
        files[id] = v;
        return { /* Mengambil id. */ getId: () => id };
      }
    }),
    // Mengambil berkas berdasarkan id.
    getFileById: (id) => ({ /* Mengambil blob. */ getBlob: () => ({ /* Mengambil data as string. */ getDataAsString: () => files[id] }) })
  }
};
vm.runInNewContext(fs.readFileSync('AppsScript/Dashboard.gs', 'utf8'), c);
// Menentukan run melalui c.manage64_().
const run = (id = 'admin1', q = {}) =>
  c.manage64_({ userId: id, role: id === 'admin1' ? 'admin' : 'member' }, q);
const x = {
  owner: 'coach1',
  name: 'Ayu',
  phone: '08123456789',
  date: '24/12/2026',
  goal: 'Jaga Stamina',
  number: 'P001',
  amount: '250000',
  status: 'Menunggu',
  mail: 'tes@example.org',
  note: 'Catatan',
  bmi: '23',
  score: '80'
};
// Menambahkan data sesuai masukan fungsi.
const add = (kind, record = x, id) =>
  run(id, { change: 'addRecord', value: { kind, record } });
for (let kind of ['orders', 'crm', 'we']) {
  a.throws(() => add(kind, x, 'coach1'));
  a.throws(() => add(kind, { ...x, name: '=1' }));
  a.throws(() => add(kind, { ...x, owner: 'murid1' }));
  add(kind);
  a.throws(() => add(kind));
  a.equal(run().db[kind][0].phone, x.phone);
  a.equal(run('coach1').db[kind].length, 1);
  a.equal(run('coach2').db[kind].length, 0);
  console.log(kind, 'OK');
}
a.equal(data.DataWE[1][40], x.note);
a.equal(data.DAFTAR[1][20], x.status);
a.equal(data.DATAKONSUMEN[1][12], '');
a.equal(run('coach1').db.people.length, 0);
const profile = {
  name: 'Coach',
  alias: 'contoh',
  herbalife: 'https://accounts.myherbalife.com/Account/Create?SponsorId=demo'
};
run('coach1', { change: 'profiles', value: profile });
run('coach1', { change: 'profiles', value: { ...profile, name: 'Coach A' } });
a.equal(data.REFERRAL.length, 2);
a.throws(() => run('coach2', { change: 'profiles', value: profile }));
// Menyiapkan nilai snapshot dari r.
const snapshot = (r) =>
  [1, 2, 3, 4, 6, 7, 15, 19, 20, 24, 25, 26].map((i) => String(r[i] || ''));
// Memeriksa data sesuai masukan fungsi.
const check = (value, actor = 'admin1') => run(actor, { change: 'verifyOrder', value });
const v = {
  user: 'murid1',
  owner: 'coach1',
  number: 'P001',
  confirm: true,
  amount: '250000',
  snapshot: snapshot(data.DAFTAR[1])
};
a.throws(() => run('admin1', { change: 'bind', value: v }));
a.throws(() => check(v, 'coach1'));
a.throws(() => check({ ...v, amount: '249999' }));
a.throws(() => check({ ...v, confirm: false }));
a.throws(() => check({ ...v, owner: 'coach2' }));
a.throws(() => check(v), /Identitas/);
Object.assign(data.TabelUser[4], { 1: x.name, 2: x.mail, 8: 'Y' });
a.equal(data.DAFTAR[1][20], 'Menunggu');
check(v);
a.equal(data.DAFTAR[1][20], 'Lunas');
a.throws(() => check(v), /berubah/);
check({ ...v, snapshot: snapshot(data.DAFTAR[1]) });
a.equal(data.DATAKONSUMEN.length, 2);
console.log('verifikasi akun lama, duplikat, peran dan nominal OK');
a.equal(run('coach1').db.people[0].product64, profile.herbalife);
a.equal(run('coach2').db.people.length, 0);
a.equal(run('coach1', { fitOnly: true }).db.people.length, 1);
console.log('referral, bind, fitOnly OK');
let u = run().db.users.find((r) => r.id === 'coach2');
run('admin1', { change: 'users', value: { ...u, status: 'Nonaktif' } });
a.throws(() => run('coach2'));
console.log('izin OK');
for (let change of [
  'foods',
  'units',
  'products',
  'recipes',
  'plans',
  'meals',
  'quiz',
  'media',
  'follow'
]) {
  const rev = run().rev;
  for (const name of ['Data', 'Ubah', '']) {
    const value = name
      ? [{ id: 'tes', name, a: 'a', b: 'b', c: 'c', d: 'd', answer: 'A' }]
      : [];
    run('admin1', { change, value, rev: run().rev });
    a.equal(run().db[change][0]?.name || '', name);
  }
  a.throws(() => run('admin1', { change, value: [], rev }));
}
console.log('9 master dan konflik revisi OK');
(async () => {
  const e = {},
    obj = {
      value: '',
      // Menambahkan event listener.
      addEventListener() {},
      // Meniru perilaku scrollTo untuk pengujian lokal.
      scrollTo() {},
      classList: { /* Mengubah tampilan data sesuai masukan fungsi. */ toggle() {}, /* Menghapus data sesuai masukan fungsi. */ remove() {} },
      // Menutup data sesuai masukan fungsi.
      close() {},
      // Menampilkan dialog.
      showModal() {
        this.open = true;
      },
      // Meniru perilaku replaceChildren untuk pengujian lokal.
      replaceChildren() {},
      // Mengatur attribute.
      setAttribute() {},
      // Menyusun objek berisi innerHTML.
      querySelector() {
        return { innerHTML: '' };
      },
      // Meniru perilaku querySelectorAll untuk pengujian lokal.
      querySelectorAll() {
        return [];
      },
      // Meniru perilaku matchMedia untuk pengujian lokal.
      matchMedia() {
        return this;
      },
      // Mengambil element berdasarkan id.
      getElementById(id) {
        return (e[id] ??= { ...obj });
      }
    };
  obj.body = obj;
  const ctx = vm.createContext({
    console,
    structuredClone,
    performance,
    window: obj,
    document: obj,
    URL,
    crypto: require('crypto'),
    // Mengatur timeout.
    setTimeout() {},
    clearTimeout,
    // Mengirim data sesuai masukan fungsi.
    send: (q) => run('admin1', JSON.parse(JSON.stringify(q)))
  });
  // Menentukan ui melalui vm.runInContext().
  let ui = (s) => vm.runInContext(s, ctx);
  ui(fs.readFileSync('js/jsDashboard.js', 'utf8').replace(/^reload64\(\);$/m, ''));
  ui('api64=async(q={})=>send(q)');
  for (const [page, k] of [
    [5, 'orders'],
    [12, 'crm'],
    [7, 'we']
  ]) {
    await ui('page=' + page + ';tab="";load64()');
    ui('edit()');
    for (let m of e.content.innerHTML.matchAll(/id="f_(\w+)"/g)) {
      const f = m[1];
      obj.getElementById('f_' + f).value =
        { ...x, number: 'P002', name: 'Budi', phone: '08123400000' }[f] || '';
    }
    await e.editor.onsubmit({ /* Meniru perilaku preventDefault untuk pengujian lokal. */ preventDefault() {} });
    a.equal(
      run().db[k].length,
      2,
      e.error?.textContent || e.content.innerHTML.slice(0, 170)
    );
    a.equal(ui('db.' + k + '[1].name'), 'Budi');
    console.log('Form ' + k + ' OK');
  }

  // Uji baru menggunakan tiruan dependensi eksternal. Tidak menguji algoritma sandi.
  Object.assign(c, {
    Utilities: {
      // Menyusun objek berisi getBytes.
      newBlob: (v) => ({ /* Mengambil bytes. */ getBytes: () => Buffer.from(v) }),
      // Mengambil uuid.
      getUuid: () => require('crypto').randomUUID()
    },
    bcrypt30_: { /* Menyiapkan nilai encode base. */ encodeBase64: () => '', /* Meniru perilaku hashSync untuk pengujian lokal. */ hashSync: () => 'SIMULASI' },
    // Menyiapkan nilai verify.
    verify30_: () => true
  });
  const newer = {
    ...x,
    number: 'P003',
    name: 'Citra',
    phone: '08123456712',
    transfer: '250123'
  };
  add('orders', newer);
  const rec = data.DAFTAR.at(-1);
  rec[19] = 'https://drive.google.com/file/d/example/view';
  const req = {
    create: true,
    user: 'peserta3',
    pass: 'simulasi-12345',
    owner: 'coach1',
    amount: '250123',
    confirm: true,
    number: 'P003',
    snapshot: snapshot(rec)
  };
  a.throws(() => check({ ...req, amount: '250000' }));
  const flush = c.SpreadsheetApp.flush;
  let count = 0;
  // Meniru perilaku flush untuk pengujian lokal.
  c.SpreadsheetApp.flush = () => {
    if (++count === 2) throw Error('Simulasi interupsi');
  };
  a.throws(() => check(req), /interupsi/);
  c.SpreadsheetApp.flush = flush;
  a.equal(data.TabelUser.at(-1)[7], 'N');
  check({ ...req, create: false, snapshot: snapshot(rec) });
  a.equal(data.TabelUser.at(-1)[7], 'Y');
  a.equal(data.DATAKONSUMEN.filter((r) => r[1] === 'P003').length, 1);
  a.equal(rec[19], 'https://drive.google.com/file/d/example/view');
  a.equal(rec[20], 'Lunas');
  a.equal(
    run('coach1').db.people.find((p) => p.id === 'peserta3').product64,
    profile.herbalife
  );
  add('orders', { ...newer, name: 'Didi', number: 'P004', phone: '08123456713' });
  await ui('page=5;tab="";load64()');
  ui("paymentForm(data61.findIndex(r=>r.number==='P004'))");
  a.ok(e.content.innerHTML.includes('Verifikasi &amp; Aktifkan'));
  for (const [id, val] of Object.entries({
    payUser: '@new',
    payLogin: 'peserta4',
    payPass: 'simulasi-12345',
    payAmount: '250123',
    paySponsor: 'coach1'
  }))
    obj.getElementById(id).value = val;
  obj.getElementById('payConfirm').checked = true;
  e.verifyOrder.onsubmit({ /* Meniru perilaku preventDefault untuk pengujian lokal. */ preventDefault() {} });
  await new Promise((resolve) => setImmediate(resolve));
  a.equal(data.DAFTAR.at(-1)[20], 'Lunas');
  a.equal(data.DATAKONSUMEN.at(-1)[12], 'peserta4');
  a.equal(data.TabelUser.at(-1)[7], 'Y');
  console.log('Akun baru, pemulihan, form Pendaftaran OK');
})().catch((e) => {
  console.error(
    e.message,
    e.stack
      .split('\n')
      .filter((l) => l.length < 150)
      .slice(0, 5)
  );
  process.exitCode = 1;
});
