// R67.57 | 1 Januari 2027 | Uji lokal. Tidak menghubungi server atau mengubah database.
const fs = require("fs"),
  vm = require("vm"),
  a = require("assert").strict;
const headers = require("./kolom.json"),
  data = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k, [v]]));
// Menyiapkan nilai pengguna dari id, role.
const user = (id, role) => [
  id,
  id,
  "test@example.org",
  "08123456789",
  "",
  role,
  "0",
  "Y",
  "N",
  ...Array(11).fill("Y"),
];
Object.assign(data, {
  TabelUser: [
    ["User ID", "", "", "", "", "", "", "Login", "Fit Challange"],
    user("admin1", "admin"),
    user("hestiy", "member"),
    user("coach2", "member"),
    user("murid1", "peserta"),
  ],
  PROGRAM: [[]],
  FEEDBACK: [[]],
  LogNotif: [[]],
});
// Mengakses sheet berdasarkan nama.
const sheet_ = (n) => {
  const d = data[n];
  a.ok(d, n);
  return {
    // Mengambil terakhir baris.
    getLastRow: () => d.length,
    appendRow: (row) => d.push(row),
    // Mengambil data range.
    getDataRange: () => ({
      // Mengambil display values.
      getDisplayValues: () => d.map((r) => r.map(String)),
      // Meniru perilaku getValues untuk pengujian lokal.
      getValues: () => d,
    }),
    // Meniru perilaku getRange untuk pengujian lokal.
    getRange(i, j, h = 1, w = 1) {
      if (typeof i === "string")
        return {
          /* Meniru perilaku getValue untuk pengujian lokal. */ getValue: () =>
            d[0][i === "AA1" ? 26 : 24],
        };
      return {
        // Baca rentang simulasi progres kelas.
        getValues: () =>
          d.slice(i - 1, i - 1 + h).map((row) => row.slice(j - 1, j - 1 + w)),
        // Mengambil display values.
        getDisplayValues: () =>
          d
            .slice(i - 1, i - 1 + h)
            .map((row) => row.slice(j - 1, j - 1 + w).map(String)),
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
        },
      };
    },
  };
};
const props = {},
  files = {};
let seq = 0;
let c = {
  sheet_,
  // Menyeragamkan nilai sebelum dibandingkan.
  norm_: (x) =>
    String(x ?? "")
      .trim()
      .toLowerCase(),
  // Menghentikan proses dengan pesan bila syarat tidak terpenuhi.
  require_: (v, m) => {
    if (!v) throw Error(m || "ditolak");
  },
  DB: { production: "db" },
  idDatabasePengguna: "user",
  SpreadsheetApp: {
    /* Meniru perilaku flush untuk pengujian lokal. */ flush() {},
  },
  PropertiesService: {
    // Mengambil script properties.
    getScriptProperties: () => ({
      // Mengambil property.
      getProperty: (k) => props[k],
      // Menghapus property.
      deleteProperty: (k) => delete props[k],
      // Mengatur property.
      setProperty: (k, v) => (props[k] = v),
    }),
  },
  LockService: {
    /* Mengambil script lock. */ getScriptLock: () => ({
      /* Meniru perilaku waitLock untuk pengujian lokal. */ waitLock() {},
      /* Meniru perilaku releaseLock untuk pengujian lokal. */ releaseLock() {},
    }),
  },
  // Menyiapkan kumpulan soal kuis.
  bank_: () => [],
  MimeType: { PLAIN_TEXT: "txt" },
  DriveApp: {
    Access: { PRIVATE: 1 },
    // Mengambil folder berdasarkan id.
    getFolderById: () => ({
      // Mengambil sharing akses.
      getSharingAccess: () => 1,
      // Membuat berkas.
      createFile: (name, v) => {
        const id = "f" + ++seq;
        files[id] = v;
        return { /* Mengambil id. */ getId: () => id };
      },
    }),
    // Mengambil berkas berdasarkan id.
    getFileById: (id) => ({
      /* Mengambil blob. */ getBlob: () => ({
        /* Mengambil data as string. */ getDataAsString: () => files[id],
      }),
    }),
  },
};
vm.runInNewContext(fs.readFileSync("AppsScript/Dashboard.gs", "utf8"), c);
// Menentukan run melalui c.kelolaDashboard_().
const run = (id = "admin1", q = {}) =>
  c.kelolaDashboard_(
    { userId: id, role: id === "admin1" ? "admin" : "member" },
    q,
  );
// Siapkan dua pemilik dan dua peserta. Coach peserta A adalah pemilik B.
function contohPeserta(id, sponsor, coach) {
  const row = Array(27).fill("");
  row[4] = id;
  row[12] = id;
  row[23] = coach;
  row[26] = sponsor;
  return row;
}
data.DATAKONSUMEN.push(
  contohPeserta("pesertaa", "hestiy", "coach2"),
  contohPeserta("pesertab", "coach2", "coach2")
);

// Uji dashboard cepat dan lengkap. Peran permintaan tidak boleh mengganti sesi.
function periksaAkses(aktor, diizinkan) {
  for (const fitOnly of [true, false]) {
    const { db } = run(aktor, { fitOnly, role: "admin", uid: "admin1", owner: "hestiy" });
    a.equal(db.people.map(p => p.id).sort().join(","), diizinkan);
    if (!fitOnly) {
      a.equal(db.crm.map(p => p.user).sort().join(","), diizinkan);
    }
  }
  console.log("LULUS", aktor, diizinkan || "tidak ada data");
}
periksaAkses("admin1", "pesertaa,pesertab");
periksaAkses("hestiy", "pesertaa");
periksaAkses("coach2", "pesertab");

// Member tidak boleh menambahkan data CRM atas nama pemilik lain.
const awal = JSON.stringify(data.DATAKONSUMEN);
a.throws(() => run("coach2", {
  change: "addRecord",
  value: { kind: "crm", record: { owner: "hestiy" } }
}), /Akses ditolak/);
a.equal(JSON.stringify(data.DATAKONSUMEN), awal);

// Konflik pemilik harus menyembunyikan peserta A dari kedua member.
data.DATAKONSUMEN.push(contohPeserta("pesertaa", "coach2", "coach2"));
periksaAkses("hestiy", "");
periksaAkses("coach2", "pesertab");
