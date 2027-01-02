// R67.63 | Catatan dan foto hanya untuk akun berwenang.
// R67.55 | 31 Desember 2026 | Aktivasi UAT khusus admin tanpa pembayaran.
// R67.51 | 25 Desember 2026 | Nama deskriptif tanpa nomor revisi. Data lama tetap terbaca.
// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// R67.46 | Verifikasi pembayaran melalui Pendaftaran dan CRM.
// R67.45 | 24 Desember 2026 | Audit CRUD. Tambah satu baris relasi, validasi sponsor dan kolom.
// Pemasangan: timpa js/jsDashboard.js bersama formDashboard.html sesudah pembaruan Apps Script.
// R67.44 | 24 Desember 2026 | Tambah memakai plus dalam lingkaran. Hubungkan Akun memakai dua pengguna.
// R67.43 | 24 Desember 2026 | Ikon berdasarkan fungsi dan rincian sejajar.
// R67.42 | 24 Desember 2026 | Cek Link Sponsor dan tabel Referral sesuai akses.
// R67.41 | 24 Desember 2026 | Dashboard admin dan member. Satu sesi, satu pemuatan awal, normalisasi WhatsApp dari dashboard lama.
// R67.38 | 23 Desember 2026 | Muat Fit Tracker dulu, menu lainnya saat dibuka.
const logo =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMcAAAAmCAYAAABwHY/hAAAACXBIWXMAAAsTAAALEwEAmpwYAAALk2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNi4wLWMwMDIgNzkuMTY0NDYwLCAyMDIwLzA1LzEyLTE2OjA0OjE3ICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIiB4bWxuczpleGlmPSJodHRwOi8vbnMuYWRvYmUuY29tL2V4aWYvMS4wLyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjEuMiAoV2luZG93cykiIHhtcDpDcmVhdGVEYXRlPSIyMDI0LTA1LTAzVDE2OjM1OjMwKzA4OjAwIiB4bXA6TW9kaWZ5RGF0ZT0iMjAyNC0wNS0yMVQxMzo0MDowNyswODowMCIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAyNC0wNS0yMVQxMzo0MDowNyswODowMCIgZGM6Zm9ybWF0PSJpbWFnZS9wbmciIHBob3Rvc2hvcDpDb2xvck1vZGU9IjMiIHBob3Rvc2hvcDpJQ0NQcm9maWxlPSJzUkdCIElFQzYxOTY2LTIuMSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo4YzJiYTdlNy04MzVkLTQ4NGMtYWMzMC0zYWE2MGE4YjlhYWEiIHhtcE1NOkRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDo1MWQ4ZTQ0Mi0zMzNjLWIxNDEtYjc4OS05OTY0N2NjMDNmZDQiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDpjODAxNjdiZS1kYTU4LWMxNDctOWM3MS0yNjk4ZjkyNjI4ZWMiIHRpZmY6T3JpZW50YXRpb249IjEiIHRpZmY6WFJlc29sdXRpb249IjcyMDAwMC8xMDAwMCIgdGlmZjpZUmVzb2x1dGlvbj0iNzIwMDAwLzEwMDAwIiB0aWZmOlJlc29sdXRpb25Vbml0PSIyIiBleGlmOkNvbG9yU3BhY2U9IjEiIGV4aWY6UGl4ZWxYRGltZW5zaW9uPSIxOTkiIGV4aWY6UGl4ZWxZRGltZW5zaW9uPSIzOCI+IDxwaG90b3Nob3A6VGV4dExheWVycz4gPHJkZjpCYWc+IDxyZGY6bGkgcGhvdG9zaG9wOkxheWVyTmFtZT0iQmVyYXRpZGVhbGt1IiBwaG90b3Nob3A6TGF5ZXJUZXh0PSJCZXJhdGlkZWFsa3UiLz4gPC9yZGY6QmFnPiA8L3Bob3Rvc2hvcDpUZXh0TGF5ZXJzPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOmM4MDE2N2JlLWRhNTgtYzE0Ny05YzcxLTI2OThmOTI2MjhlYyIgc3RFdnQ6d2hlbj0iMjAyNC0wNS0wM1QxNjozNTozMCswODowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDIxLjIgKFdpbmRvd3MpIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjb252ZXJ0ZWQiIHN0RXZ0OnBhcmFtZXRlcnM9ImZyb20gaW1hZ2UvcG5nIHRvIGFwcGxpY2F0aW9uL3ZuZC5hZG9iZS5waG90b3Nob3AiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjFmZjA4OGY0LTliOWUtM2I0NC1iOTQ1LWRmNjg4ZjQ5NDE3NiIgc3RFdnQ6d2hlbj0iMjAyNC0wNS0wM1QxNjo0OToxOCswODowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDIxLjIgKFdpbmRvd3MpIiBzdEV2dDpjaGFuZ2VkPSIvIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDoxNTVlZmNkMC02MDNiLWQ2NDgtODdiMS0zMzM2YTZjMzY0NTUiIHN0RXZ0OndoZW49IjIwMjQtMDUtMjFUMTM6NDA6MDcrMDg6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCAyMS4yIChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iY29udmVydGVkIiBzdEV2dDpwYXJhbWV0ZXJzPSJmcm9tIGFwcGxpY2F0aW9uL3ZuZC5hZG9iZS5waG90b3Nob3AgdG8gaW1hZ2UvcG5nIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJkZXJpdmVkIiBzdEV2dDpwYXJhbWV0ZXJzPSJjb252ZXJ0ZWQgZnJvbSBhcHBsaWNhdGlvbi92bmQuYWRvYmUucGhvdG9zaG9wIHRvIGltYWdlL3BuZyIvPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0ic2F2ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6OGMyYmE3ZTctODM1ZC00ODRjLWFjMzAtM2FhNjBhOGI5YWFhIiBzdEV2dDp3aGVuPSIyMDI0LTA1LTIxVDEzOjQwOjA3KzA4OjAwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgMjEuMiAoV2luZG93cykiIHN0RXZ0OmNoYW5nZWQ9Ii8iLz4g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',
  template =
    'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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',
  food = [
    ['ER004', 'Apel segar', 58, 0.3],
    ['ER012', 'Buah naga merah segar', 71, 1.7],
    ['ER013', 'Buah naga putih segar', 56, 0.8],
    ['ER031', 'Jambu biji', 49, 0.9],
    ['ER039', 'Jeruk manis segar', 45, 0.9],
    ['ER054', 'Mangga segar', 52, 0.7],
    ['ER067', 'Melon segar', 37, 0.6],
    ['ER073', 'Pepaya segar', 46, 0.5],
    ['ER074', 'Pisang ambon segar', 108, 1],
    ['ER081', 'Pisang kepok segar', 109, 0.8],
    ['ER105', 'Semangka segar', 28, 0.5],
    ['AP001', 'Nasi putih', 180, 3],
    ['AP005', 'Nasi beras merah', 149, 2.8],
    ['AP010', 'Jagung muda rebus', 142, 5],
    ['AP012', 'Jagung kuning pipil rebus', 154, 3.8],
    ['BP011', 'Ubi jalar kuning kukus', 100, 0.7],
    ['BR013', 'Kentang segar', 62, 2.1],
    ['CP013', 'Kacang tanah rebus', 220, 10.6],
    ['CP061', 'Tahu mentah', 80, 10.9],
    ['CP062', 'Tahu goreng', 115, 9.7],
    ['CP076', 'Tempe kedelai murni goreng', 350, 24.5],
    ['CP077', 'Tempe kedelai murni mentah', 201, 20.8],
    ['HP001', 'Telur ayam dadar', 251, 16.3],
    ['HR002', 'Telur ayam ras segar', 154, 12.4],
    ['JR006', 'Susu sapi segar', 61, 3.2],
    ['DP031', 'Gado-gado', 137, 6.1]
  ],
  menus = [
    [
      ['Oat pisang dan susu', 'Formula 1 Shake Mix dan pisang'],
      ['Pepaya', 'Apel'],
      ['Nasi, ikan bakar dan sayur bening', 'Nasi, telur balado dan tumis labu'],
      ['Jagung kukus', 'Singkong kukus', 'Shake'],
      ['Sup ayam, wortel dan kentang', 'Nasi, pepes ikan dan lalapan', 'Shake']
    ],
    [
      ['Bubur ayam dan telur', 'Formula 1 Shake Mix dan pepaya'],
      ['Pisang', 'Buah naga'],
      ['Nasi, ayam panggang dan tumis buncis', 'Gado-gado dengan tempe dan lontong'],
      ['Yoghurt tawar', 'Yoghurt dan buah', 'Shake'],
      ['Nasi, tahu tumis dan pakcoy', 'Sup tahu, jamur dan nasi', 'Shake']
    ],
    [
      ['Roti gandum dan alpukat', 'Formula 1 Shake Mix dan apel'],
      ['Jeruk', 'Pir'],
      ['Nasi, pepes tahu dan sayur asem', 'Nasi, ayam woku dan kangkung'],
      ['Edamame', 'Jagung rebus', 'Shake'],
      ['Ikan kuah asam, nasi dan bayam', 'Nasi, telur kukus dan wortel', 'Shake']
    ],
    [
      ['Nasi uduk dan telur dadar', 'Formula 1 Shake Mix dan pir'],
      ['Melon', 'Mangga'],
      ['Kentang, ayam kukus dan brokoli', 'Nasi, ikan kembung dan urap'],
      ['Ubi kukus', 'Pisang kukus', 'Shake'],
      ['Nasi, tempe dan sayur sop', 'Kentang, ayam dan brokoli', 'Shake']
    ],
    [
      ['Ubi kukus dan telur rebus', 'Formula 1 Shake Mix dan stroberi'],
      ['Semangka', 'Jambu biji'],
      ['Nasi, ikan kuah kuning dan bayam', 'Nasi, tempe panggang dan capcai'],
      ['Kacang rebus', 'Edamame', 'Shake'],
      ['Bihun kuah ayam dan sawi', 'Nasi, ikan tim dan sayur asem', 'Shake']
    ],
    [
      ['Bubur kacang hijau', 'Formula 1 Shake Mix dan mangga'],
      ['Apel', 'Pepaya'],
      ['Nasi, telur balado dan tumis labu', 'Nasi, ayam kecap dan sawi'],
      ['Singkong kukus', 'Ubi panggang', 'Shake'],
      ['Nasi, pepes ikan dan lalapan', 'Sup jagung, tahu dan nasi', 'Shake']
    ],
    [
      ['Nasi kuning dan tempe', 'Formula 1 Shake Mix dan melon'],
      ['Buah naga', 'Jeruk'],
      ['Gado-gado dengan tempe dan lontong', 'Kentang, ikan panggang dan wortel'],
      ['Yoghurt dan buah', 'Kacang rebus', 'Shake'],
      ['Sup tahu, jamur dan nasi', 'Nasi, ayam bakar dan timun', 'Shake']
    ],
    [
      ['Omelet sayur dan roti', 'Formula 1 Shake Mix dan pisang'],
      ['Pir', 'Apel'],
      ['Nasi, ayam woku dan kangkung', 'Nasi, tahu kukus dan tumis bayam'],
      ['Jagung rebus', 'Jagung kukus', 'Shake'],
      ['Nasi, telur kukus dan wortel', 'Soto ayam, nasi dan kol', 'Shake']
    ],
    [
      ['Oat apel dan kayu manis', 'Formula 1 Shake Mix dan pepaya'],
      ['Mangga', 'Melon'],
      ['Nasi, ikan kembung dan urap', 'Nasi, ikan bakar dan lalapan'],
      ['Pisang kukus', 'Yoghurt tawar', 'Shake'],
      ['Kentang, ayam dan brokoli', 'Nasi, tempe dan sayur lodeh', 'Shake']
    ],
    [
      ['Roti isi telur dan tomat', 'Formula 1 Shake Mix dan apel'],
      ['Jambu biji', 'Pir'],
      ['Nasi, tempe panggang dan capcai', 'Nasi, ayam suwir dan buncis'],
      ['Edamame', 'Singkong kukus', 'Shake'],
      ['Nasi, ikan tim dan sayur asem', 'Sup ikan, kentang dan wortel', 'Shake']
    ],
    [
      ['Bubur Manado dan tahu', 'Formula 1 Shake Mix dan pir'],
      ['Pepaya', 'Pisang'],
      ['Nasi, ayam kecap dan sawi', 'Nasi, telur dadar dan sayur bening'],
      ['Ubi panggang', 'Ubi kukus', 'Shake'],
      ['Sup jagung, tahu dan nasi', 'Nasi, ayam panggang dan capcai', 'Shake']
    ],
    [
      ['Jagung rebus dan telur', 'Formula 1 Shake Mix dan stroberi'],
      ['Jeruk', 'Pepaya'],
      ['Kentang, ikan panggang dan wortel', 'Nasi, ikan bakar dan sayur bening'],
      ['Kacang rebus', 'Jagung kukus', 'Shake'],
      ['Nasi, ayam bakar dan timun', 'Sup ayam, wortel dan kentang', 'Shake']
    ],
    [
      ['Pisang panggang dan yoghurt', 'Formula 1 Shake Mix dan mangga'],
      ['Apel', 'Pisang'],
      ['Nasi, tahu kukus dan tumis bayam', 'Nasi, ayam panggang dan tumis buncis'],
      ['Jagung kukus', 'Yoghurt tawar', 'Shake'],
      ['Soto ayam, nasi dan kol', 'Nasi, tahu tumis dan pakcoy', 'Shake']
    ],
    [
      ['Nasi tim ayam dan wortel', 'Formula 1 Shake Mix dan melon'],
      ['Melon', 'Jeruk'],
      ['Nasi, ikan bakar dan lalapan', 'Nasi, pepes tahu dan sayur asem'],
      ['Yoghurt tawar', 'Edamame', 'Shake'],
      ['Nasi, tempe dan sayur lodeh', 'Ikan kuah asam, nasi dan bayam', 'Shake']
    ],
    [
      ['Kentang panggang dan telur', 'Formula 1 Shake Mix dan pisang'],
      ['Pir', 'Melon'],
      ['Nasi, ayam suwir dan buncis', 'Kentang, ayam kukus dan brokoli'],
      ['Singkong kukus', 'Ubi kukus', 'Shake'],
      ['Sup ikan, kentang dan wortel', 'Nasi, tempe dan sayur sop', 'Shake']
    ],
    [
      ['Lontong sayur dan tahu', 'Formula 1 Shake Mix dan pepaya'],
      ['Pisang', 'Semangka'],
      ['Nasi, telur dadar dan sayur bening', 'Nasi, ikan kuah kuning dan bayam'],
      ['Ubi kukus', 'Kacang rebus', 'Shake'],
      ['Nasi, ayam panggang dan capcai', 'Bihun kuah ayam dan sawi', 'Shake']
    ]
  ];
// Mencari elemen pada halaman.
const $ = (id) => document.getElementById(id),
  // Mengamankan teks untuk disisipkan ke HTML.
  esc = (v) =>
    String(v ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
const paths = [
  'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  'M2 20v-2q0-5 7-5t7 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 7M18 14q4 1 4 6',
  'M4 4h16v16H4zM8 9h8M8 14h5',
  'M2 12h5l3-9 4 18 3-9h5',
  'M5 3v6q0 3 3 3t3-3V3M8 3v18M19 21V3q-5 2-4 10h4',
  'M2 5h20v14H2zM2 10h20M6 15h4',
  'M9 8l6-3M9 15l6 4M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  'M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12z',
  'M3 3v18h18M7 16v-5M12 16V5M17 16V9',
  'M4 4h16v16H4zM10 8l6 4-6 4z',
  'M5 5a9 9 0 1 1-2 10M5 1v5h6M12 7v5l3 2',
  'M4 12l5 5L20 5',
  'M3 4h18v13H9l-6 4z',
  'M10 3H3v18h7M7 12h14l-5-5M21 12l-5 5'
];
// Menyiapkan ikon yang diminta.
const icon = (i) => '<svg viewBox="0 0 24 24"><path d="' + paths[i] + '"/></svg>',
  // Membentuk tombol untuk tindakan pengguna.
  btn = (t, f, c = '') => {
    const add = t.startsWith('+ ');
    const label = add
      ? '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v9M7.5 12h9"/></svg>' +
        t.slice(2)
      : t;
    return (
      '<button type=button class="' +
      (add ? 'hot addRecord' : c) +
      '" onclick="' +
      esc(f) +
      '">' +
      label +
      '</button>'
    );
  },
  // Membentuk label status ringkas.
  pill = (t, c = '') => '<span class="pill ' + c + '">' + esc(t) + '</span>',
  // Menyiapkan nilai track dari n.
  track = (n) => '<div class=track><i style="width:' + n + '%"></i></div>';
const titles = [
    'Fit Tracker',
    'User & hak akses',
    'Peserta',
    'Aktivitas 10 hari',
    'Nutrisi & Meal Plan',
    'Pendaftaran',
    'Referral',
    'FollowUp WE',
    '',
    'Materi & kuis',
    'Backup & restore',
    'Uji integrasi',
    'FollowUp CRM',
    'Log notifikasi',
    'Program',
    'Analytics'
  ],
  keys = [
    '',
    'users',
    'people',
    '',
    'foods',
    'orders',
    'refs',
    'we',
    '',
    'media',
    '',
    '',
    'crm',
    'logs',
    '',
    'follow'
  ];
const goals = ['Turun Berat Badan', 'Naik Berat Badan', 'Jaga Stamina'],
  colors = ['#2268bf', '#138773', '#ef8539'],
  times = ['Sarapan', 'Camilan pagi', 'Makan siang', 'Camilan sore', 'Makan malam'],
  tasks = [
    'Materi',
    'Meal Plan',
    'Workout',
    'Water',
    'Istirahat',
    'Tracking',
    'Tanya',
    'Selesai'
  ],
  rights = [0, 2, 3, 5, 6, 7, 12, 14, 15];
const days = Array.from(
    {
      length: 10
    },
    (_, i) => String(i + 1)
  ),
  // Menyaring aktivitas peserta dari daftar tugas.
  activity = (d) => tasks.filter((t, i) => i !== 5 || [1, 5, 10].includes(+d));
let db = {
    users: []
  },
  uid = '',
  page = 0,
  tab = '',
  search = '',
  filter = '',
  timer;
// Mencari profil akun yang sedang masuk.
const me = () => db.users.find((u) => u.id === uid && u.status === 'Aktif'),
  // Menguji kondisi me()?.role === 'Admin'.
  admin = () => me()?.role === 'Admin',
  // Memeriksa izin untuk tindakan yang diminta.
  can = (i) =>
    i !== 8 &&
    i >= 0 &&
    i < titles.length &&
    !!me() &&
    (admin() || (i === 4 && can(2) && can(3)) || (rights.includes(i) && me().rights.includes(i))),
  // Menentukan apakah data boleh ditampilkan untuk akun aktif.
  visible = (k) => db[k].filter((r) => admin() || r.owner === uid),
  // Mencari pengguna pemilik data.
  owner = (id) => db.users.find((u) => u.id === id)?.name || id || 'Tanpa sponsor',
  // Menghitung aktivitas yang sesuai.
  count = (p) =>
    p.done.filter((a, i) => activity(i + 1).every((t) => a.includes(t))).length,
  // Menyesuaikan format nilai untuk ditampilkan.
  fmt = (n) =>
    Number(n).toLocaleString('id-ID', {
      maximumFractionDigits: 2
    });
// Menampilkan pesan singkat pada layar.
function toast(s) {
  $('toast').textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => ($('toast').textContent = ''), 3000);
}
// Mengatur panel navigasi samping.
function drawer(v) {
  document.body.classList.toggle('open', v);
}
// Menutup dialog yang sedang terbuka.
function closeBox() {
  if ($('petunjukRelasi').parentNode === $('modal')) {
    document.body.append($('petunjukRelasi'));
    $('petunjukRelasi').hidden = true;
  }
  $('modal').close();
  $('content').replaceChildren();
}
// Menampilkan dialog beserta isinya.
function box(title, html) {
  $('caption').textContent = title;
  $('content').innerHTML = html + '<p id=error role=alert></p>';
  if (!$('modal').open) $('modal').showModal();
  $('content').scrollTop = 0;
}
// Menyusun pilihan untuk kolom daftar.
function options(list, v) {
  return list
    .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (x) => {
      let [a, b] = Array.isArray(x) ? x : [x, x];
      return (
        '<option value="' +
        esc(a) +
        '" ' +
        (a === v ? 'selected' : '') +
        '>' +
        esc(b) +
        '</option>'
      );
    })
    .join('');
}
let fitOnly = false;
// Berpindah ke menu yang dipilih.
async function go(i, t = '', f = '') {
  if (i !== -1 && !can(i)) return;
  if (t && i !== 3 && !Object.hasOwn(tabs[i] || {}, t)) return;
  if (fitOnly && i !== 0) {
    if (sedangMenyimpan) return;
    sedangMenyimpan = true;
    drawer(false);
    toast('Memuat data menu…');
    try {
      await muatDashboard(false);
      if (!can(i)) return;
    } catch (err) {
      toast(err.message || 'Gagal memuat menu. Silakan coba lagi.');
      return;
    } finally {
      sedangMenyimpan = false;
    }
    toast('');
  }
  pilihanBaris.clear();
  page = i;
  tab = t;
  filter = f;
  search = '';
  drawer(false);
  closeBox();
  draw();
  window.scrollTo(0, 0);
}
const layarRingkas = window.matchMedia(
  '(max-width: 1060px), (pointer: coarse) and (max-height: 600px) and (orientation: landscape)'
);
// Mengatur menu dan navigasi sesuai ukuran layar.
function aturNavigasi() {
  const mobile = layarRingkas.matches,
    shortcuts = [0, 14, 15, 1].filter(can);
  const dock = $('navigasiBawah');
  const enabled = mobile && shortcuts.length > 0;
  dock.hidden = !enabled;
  document.body.classList.toggle('dockOn', enabled);
  dock.innerHTML = enabled
    ? shortcuts
        .map(
          /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (i) =>
            '<button type="button" ' +
            (i === page ? 'aria-current="page" ' : '') +
            'onclick="go(' +
            i +
            ')"><span>' +
            icon(i === 14 ? 2 : i === 15 ? 8 : i) +
            '</span><b>' +
            (i === 1 ? 'User &amp; <wbr>hak akses' : titles[i]) +
            '</b></button>'
        )
        .join('')
    : '';
  // Memeriksa ketersediaan menu bagi pengguna.
  const inMenu = (i) => can(i) && (!mobile || !shortcuts.includes(i));
  const groups = [
    ['DASHBOARD', 0, 14, 15],
    ['FIT CHALLENGE', 2, 3, 4, 9],
    ['RELASI', 5, 6, 7, 12],
    ['SISTEM', 1, 13, 10, 11]
  ];
  $('menu').hidden = !groups.some(([, ...a]) => a.some(inMenu));
  $('nav').innerHTML =
    '<div id=brand><img src="' +
    logo +
    '" alt="Beratidealku"></div>' +
    groups
      .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ ([heading, ...a]) =>
        a.some(inMenu)
          ? '<small>' +
            heading +
            '</small>' +
            a
              .filter(inMenu)
              .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (i) =>
                btn(
                  icon(i === 14 ? 2 : i === 15 ? 8 : i === 13 ? 10 : i) + titles[i],
                  'go(' + i + ')',
                  i === page ? 'sel' : ''
                )
              )
              .join('')
          : ''
      )
      .join('');
}
// Menyesuaikan tata letak dengan ukuran layar.
function sesuaikanDashboard() {
  drawer(false);
  aturNavigasi();
}
if (layarRingkas.addEventListener) layarRingkas.addEventListener('change', sesuaikanDashboard);
else layarRingkas.addListener(sesuaikanDashboard);

// Memilih halaman berdasarkan izin sesi.
// R67.16. Menyimpan draf dan menerbitkan merupakan dua tindakan terpisah.
let statusTerbit;
// Menyiapkan kontrol untuk mengelola publikasi.
function kontrolPublikasi() {
  if (!admin()) return;
  const kind = tab === 'quiz' ? 'quiz' : 'media';
  const row = statusTerbit?.[kind];
  const label = kind === 'quiz' ? 'kuis' : 'materi';
  const note = !statusTerbit
    ? 'Publikasi belum tersedia. Periksa versi Apps Script.'
    : row
      ? 'Terbit terakhir · ' +
        row.count +
        ' ' +
        (kind === 'quiz' ? 'soal' : 'berkas') +
        ' · ' +
        new Date(row.at).toLocaleString('id-ID')
      : 'Portal masih memakai ' + label + ' bawaan.';
  const tools = statusTerbit
    ? btn('Terbitkan ' + label, call('konfirmasiPublikasi', kind, 'publish'), 'hot') +
      (row ? btn('Kembali ke bawaan', call('konfirmasiPublikasi', kind, 'reset')) : '')
    : '';
  $('view').insertAdjacentHTML(
    'afterbegin',
    '<section class="spread"><div><b>' +
      esc(note) +
      '</b><small>Simpan mengubah draf. Terbitkan memperbarui portal peserta.</small></div><div class=row>' +
      tools +
      '</div></section>'
  );
}
// Meminta konfirmasi sebelum melanjutkan tindakan.
function konfirmasiPublikasi(kind, mode) {
  const quiz = kind === 'quiz',
    reset = mode === 'reset';
  if (!reset && (!revisiMaster || (quiz ? db.quiz.length < 10 : !db.media.length))) {
    return toast(
      !revisiMaster
        ? 'Simpan draf terlebih dahulu.'
        : quiz
          ? 'Tambahkan hingga minimal 10 soal.'
          : 'Tambahkan berkas materi.'
    );
  }
  const what = quiz ? 'kuis' : 'materi';
  const picker =
    quiz && !reset
      ? '<h3 id="jumlahSoalTerpilih">Pilih 10 soal</h3><div id="daftarSoalTerbit" style="max-height:38vh;overflow:auto">' +
        db.quiz
          .map(
            /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (q, i) =>
              '<label style="display:flex;align-items:start;gap:8px"><input type="checkbox" style="width:auto;flex:none" value="' +
              i +
              '" ' +
              (db.quiz.length === 10 ? 'checked' : '') +
              '>' +
              (i + 1) +
              '. ' +
              esc(q.name) +
              '</label>'
          )
          .join('') +
        '</div>'
      : '';
  box(
    reset ? 'Kembali ke ' + what + ' bawaan?' : 'Terbitkan ' + what + '?',
    '<p>' +
      (reset
        ? 'Portal akan memakai ' + what + ' bawaan. Draf tetap tersimpan.'
        : quiz
          ? 'Seluruh peserta akan memakai 10 soal ini. Kuis yang sedang terbuka perlu dimuat ulang. Nilai lama tetap tersimpan.'
          : 'Daftar materi peserta akan diganti dengan ' +
            db.media.length +
            ' berkas draf sesuai hari yang terbuka. Video bawaan dipakai jika tidak ada video baru.') +
      '</p>' +
      picker +
      '<div class=row>' +
      btn('Batal', 'closeBox()') +
      btn(
        reset ? 'Gunakan bawaan' : 'Terbitkan',
        call('terbitkanKonten', kind, mode),
        'hot'
      ) +
      '</div>'
  );
  if (picker) {
    // Menyelaraskan data dengan kondisi terbaru.
    const sync = () => {
      const n = $('daftarSoalTerbit').querySelectorAll('input:checked').length;
      $('jumlahSoalTerpilih').textContent = n + ' dari 10 soal dipilih';
      $('content').querySelector('.hot').disabled = n !== 10;
    };
    $('daftarSoalTerbit').onchange = sync;
    sync();
  }
}
// Menyimpan perubahan publikasi setelah konfirmasi.
async function terbitkanKonten(kind, mode) {
  if (sedangMenyimpan) return;
  sedangMenyimpan = true;
  const action = $('content').querySelector('.hot');
  const text = action.textContent;
  action.disabled = true;
  action.innerHTML = '<span class=indikatorProses></span>';
  try {
    const indices = Array.from(
      document.querySelectorAll('#daftarSoalTerbit input:checked'),
      (el) => Number(el.value)
    );
    const out = await apiDashboard(
      { kind, mode, indices, rev: revisiMaster, version: statusTerbit.version },
      'publish6716'
    );
    statusTerbit = out.live;
    closeBox();
    draw();
    toast('Publikasi diperbarui. Peserta dapat masuk ulang.');
  } catch (e) {
    action.disabled = false;
    action.textContent = text;
    if (action.isConnected) $('error').textContent = e.message;
    else toast(e.message);
  } finally {
    sedangMenyimpan = false;
  }
}

// Menyusun ulang tampilan sesuai kondisi saat ini.
function draw() {
  // R67.39 | 24 Desember 2026 | Judul mengikuti level akun aktif.
  $('roleTitle').textContent = admin() ? 'DASHBOARD ADMIN' : 'DASHBOARD MEMBER';
  $('account').innerHTML = options([[uid, me().role + ' · ' + me().name]], uid);
  $('exit').innerHTML = icon(13);
  aturNavigasi();
  if (!can(page)) {
    $('app').innerHTML =
      '<section><h1>' +
      (uid ? 'Belum ada akses' : 'Masuk ke dashboard') +
      '</h1><p>Hubungi Admin untuk meminta akses.</p></section>';
    return;
  }
  $('app').innerHTML =
    '<div class=spread><div><small>' +
    me().role +
    ' / ' +
    esc(me().name) +
    '</small><h1>' +
    titles[page] +
    '</h1></div>' +
    btn('Muat ulang', 'muatUlangDashboard()') +
    '</div><div id=view></div>';
  // Member hanya mendapat tab baca. Master dan edit tetap untuk Admin.
  if (page === 4 && !admin()) {
    tab = 'meals';
    $('view').innerHTML = '<section><h3>Catatan peserta</h3>' +
      '<div class=row><input type=search aria-label="Cari" placeholder="Cari data…" oninput="search=this.value;tampilkanBaris()">' +
      '<select aria-label="Hari" onchange="filter=this.value;tampilkanBaris()">' +
      options([['', 'Semua Hari'], ...days.map(d => [d, 'Hari ' + d])], filter) +
      '</select></div><div id=rows><div id=daftarFoto>Memuat catatan…</div></div></section>';
    bacaCatatanMeal();
    return;
  }
  if (page === 14) tampilkanProgram();
  else if (page === 15) tampilkanAnalitik();
  else if ([5, 7, 12, 13].includes(page) && !tab) tampilkanRelasi();
  else if (page === 6 && !tab) tampilkanReferral();
  else if (page === 0) overview();
  else if (page === 10) backup();
  else if (page === 11) tests();
  else if (page === 3) monitor();
  else list();
  if (page === 4 && tab === 'meals') {
    $('daftarFoto').textContent = 'Memuat catatan…';
    bacaCatatanMeal();
  }
  if (page === 9) kontrolPublikasi();
  if (page === 4)
    $('view').insertAdjacentHTML(
      'afterbegin',
      '<p class=tip>Master internal. Perubahan belum diterbitkan ke portal peserta.</p>'
    );
}
// Menampilkan ringkasan dashboard.
function overview() {
  const all = visible('people'),
    a = all.filter((p) => !filter || p.goal === filter),
    n = a.length,
    finished = a.filter((p) => count(p) === 10).length,
    active = a.filter((p) => p.last !== '' && +p.last <= 7).length,
    avg = n ? Math.round(a.reduce((s, p) => s + count(p) * 10, 0) / n) : 0;
  $('view').innerHTML =
    '<div class="hero spread"><div><small>PROGRAM 10 HARI</small><b>' +
    (admin() ? 'Dashboard semua peserta' : 'Peserta binaan Anda') +
    '</b><small>FIT Challenge · Data peserta</small></div><select aria-label="Target program" onchange="filter=this.value;overview()">' +
    options([['', 'Semua target'], ...goals], filter) +
    '</select></div><div class=stats>' +
    ['Total peserta', 'Aktif 7 hari terakhir', 'Rata-rata progres', 'Program selesai']
      .map(
        /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (x, i) =>
          '<article><div class=spread><small>' +
          x +
          '</small><span class=tile>' +
          icon([1, 3, 8, 11][i]) +
          '</span></div><strong>' +
          [n, active, avg + '%', finished][i] +
          '</strong></article>'
      )
      .join('') +
    '</div><div class=grid>' +
    goals
      .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (g, i) => {
        const group = all.filter((p) => p.goal === g),
          num = group.length,
          ok = group.filter((p) => count(p) === 10).length;
        return (
          '<button class=card style="--t:' +
          colors[i] +
          ';--p:' +
          colors[i] +
          '15" onclick="detail(' +
          i +
          ')"><div class=row><span class=tile>' +
          icon([8, 3, 7][i]) +
          '</span><h3>' +
          g +
          '</h3></div><div class="spread gap"><span><b>' +
          num +
          '</b> peserta</span><span>' +
          ok +
          ' selesai</span></div>' +
          track(num ? (100 * ok) / num : 0) +
          '<div class=spread><small>Tingkat penyelesaian</small><span style="color:var(--t)">Lihat detail ›</span></div></button>'
        );
      })
      .join('') +
    '</div><div class=charts><article><h2>Aktivitas modul</h2><small>Jumlah peserta yang menuntaskan tiap hari</small><div class=bars>' +
    days
      .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (d, i) => {
        let num = a.filter((p) => p.done[i].includes('Selesai')).length;
        return btn(
          num + '<i style="height:' + (num * 72) / (n || 1) + '%"></i>H' + d,
          'detail(-1,' + i + ')'
        );
      })
      .join('') +
    '</div></article><article><h2>Distribusi program</h2>' +
    donut(a) +
    '</article></div>' +
    (can(2)
      ? '<section><div class=spread><h2>Progres peserta</h2><div class=row>' +
        btn('Download Excel', 'eksporAnalitik()', 'tombolExcel') +
        btn('Semua peserta', 'go(2)') +
        '</div></div>' +
        table(
          ['Nama', 'Target', 'Hari selesai', 'Aksi'],
          a.map((p) => [
            esc(p.name),
            p.goal,
            count(p) + '/10',
            can(3) ? btn('Pantau', call('go', 3, p.id)) : ''
          ])
        ) +
        '</section>'
      : '');
}
// Menentukan call melalui JSON.stringify().
const call = (name, ...args) =>
  name + '(' + args.map((x) => JSON.stringify(x)).join(',') + ')';
// Menggambar grafik donat.
function donut(a) {
  let end = 0,
    stops = [],
    labels = goals.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (g, i) => {
      let n = a.filter((p) => p.goal === g).length,
        start = end;
      end += (100 * n) / (a.length || 1);
      stops.push(colors[i] + ' ' + start + '% ' + end + '%');
      return (
        '<div class=spread><span><b style="color:' +
        colors[i] +
        '">●</b> ' +
        g +
        '</span><b>' +
        n +
        '</b></div>'
      );
    });
  return (
    '<div class=ring style="background:' +
    (a.length ? 'conic-gradient(' + stops + ')' : '#eef3f7') +
    '"><b>' +
    a.length +
    '<small>peserta</small></b></div>' +
    labels.join('')
  );
}
// Menampilkan rincian data dari baris terpilih.
function detail(i, d) {
  if (!can(2)) return toast('Akses detail peserta belum diberikan');
  box(
    i < 0 ? 'Selesai hari ' + (d + 1) : goals[i],
    table(
      ['Peserta', 'Hari selesai', 'Aksi'],
      visible('people')
        .filter((p) =>
          i < 0
            ? (!filter || p.goal === filter) && p.done[d].includes('Selesai')
            : p.goal === goals[i]
        )
        .map((p) => [
          esc(p.name),
          count(p) + '/10',
          can(3) ? btn('Pantau', call('go', 3, p.id)) : ''
        ])
    )
  );
}
// Membentuk tabel dari kolom dan baris yang diberikan.
function table(h, rows) {
  return actionify(
    '<div class=scroll><table><thead><tr>' +
      h.map((x) => '<th>' + x + '</th>').join('') +
      '</tr></thead><tbody>' +
      rows
        .map((a) => '<tr>' + a.map((x) => '<td>' + x + '</td>').join('') + '</tr>')
        .join('') +
      '</tbody></table>' +
      (rows.length ? '' : '<p class=tip>Belum ada data yang cocok.</p>') +
      '</div>'
  );
}
const followFields = {
    name: 'Nama',
    owner: 'Sponsor',
    note: 'Catatan',
    status: 'Status'
  },
  schema = {
    users: {
      name: 'Nama',
      role: 'Level',
      status: 'Status'
    },
    people: {
      name: 'Nama peserta',
      last: 'Hari sejak aktivitas',
      goal: 'Target',
      owner: 'Sponsor',
      status: 'Status'
    },
    orders: {
      name: 'Pemesan',
      owner: 'Sponsor',
      goal: 'Target',
      amount: 'Biaya (Rp)',
      status: 'Pembayaran'
    },
    refs: {
      name: 'Kode referral',
      owner: 'Sponsor',
      sponsorId: 'User ID sponsor',
      status: 'Status'
    },
    we: {
      name: 'Nama',
      owner: 'Sponsor',
      bmi: 'IMT',
      score: 'Skor',
      note: 'Evaluasi'
    },
    crm: followFields,
    follow: followFields,
    logs: {
      name: 'Waktu',
      note: 'Aktivitas',
      by: 'Oleh'
    },
    units: {
      name: 'Nama satuan',
      ingredient: 'Bahan',
      grams: 'Setara gram'
    },
    products: {
      name: 'Produk',
      grams: 'Gram per saji',
      e: 'Energi per saji',
      p: 'Protein per saji',
      note: 'Sumber label'
    },
    recipes: {
      name: 'Nama resep',
      ingredient: 'Bahan 1',
      grams: 'Gram 1',
      second: 'Bahan 2',
      weight: 'Gram 2',
      servings: 'Porsi'
    },
    foods: {
      name: 'Bahan per 100 g',
      e: 'Energi (kkal)',
      p: 'Protein (g)'
    },
    plans: {
      day: 'Hari',
      time: 'Waktu',
      normal: 'Tanpa Herbalife',
      combo: 'Kombinasi Herbalife',
      alt: 'Alternatif'
    },
    media: {
      name: 'Judul',
      day: 'Hari',
      type: 'Jenis',
      note: 'Keterangan'
    },
    quiz: {
      name: 'Pertanyaan',
      a: 'Pilihan A',
      b: 'Pilihan B',
      c: 'Pilihan C',
      d: 'Pilihan D',
      answer: 'Jawaban'
    },
    meals: {
      name: 'Peserta',
      day: 'Hari',
      time: 'Waktu',
      note: 'Makanan dilaporkan',
      food: 'Pemetaan bahan',
      grams: 'Berat (g)'
    }
  };
// Menyusun opsi bahan makanan untuk dipilih.
function choices(k, f, b = db) {
  if (['ingredient', 'second'].includes(f)) return b.foods.map((x) => [x.id, x.name]);
  if (k === 'logs' && f === 'status') return [...jenisNotifikasi, 'Aktivitas'];
  if (f === 'status')
    return (
      {
        users: ['Aktif', 'Nonaktif'],
        people: ['Aktif', 'Jeda'],
        orders: ['Menunggu', 'Ditolak'],
        refs: [
          ...new Set(
            visible('refs')
              .map((row) => row.status)
              .filter(Boolean)
          )
        ].sort()
      }[k] || ['Terjadwal', 'Selesai']
    );
  return {
    goal: goals,
    role: ['Member', 'Admin'],
    answer: ['A', 'B', 'C', 'D'],
    type: ['PDF', 'Video'],
    time: times,
    day: k === 'plans' ? [...days, '11', '12', '13', '14', '15', '16'] : days,
    owner: b.users
      .filter((u) => u.role === 'Member' || b.profiles?.some((r) => r.id === u.id))
      .map((u) => [u.id, u.name]),
    food: [
      ['', 'Belum diverifikasi'],
      ...b.foods.map((x) => [x.id, x.name]),
      ...b.recipes.map((x) => [x.id, 'Resep · ' + x.name]),
      ...b.products.map((x) => [x.id, 'Produk · ' + x.name])
    ]
  }[f];
}
const tabs = {
  6: {
    refs: 'Daftar kode'
  },
  7: {
    follow: 'Jadwal'
  },
  4: {
    foods: 'Bahan',
    units: 'Satuan',
    recipes: 'Resep',
    products: 'Produk Herbalife',
    plans: 'Panduan',
    meals: 'Catatan peserta'
  },
  9: {
    media: 'Materi modul',
    quiz: 'Bank soal'
  }
};
// Tabel dan editor memakai definisi kolom yang sama.
// Menampilkan daftar data dan kontrol tabel.
function list() {
  const k = tab || keys[page],
    fields = Object.keys(schema[k]),
    flt = fields.includes('day')
      ? 'day'
      : fields.includes('goal')
        ? 'goal'
        : fields.includes('status')
          ? 'status'
          : '';
  $('view').innerHTML =
    ([6, 7].includes(page)
      ? '<div class=gap>' +
        btn('Kembali ke ' + titles[page], 'go(' + page + ')') +
        '</div>'
      : '') +
    (tabs[page]
      ? '<div class="tabs row gap">' +
        Object.entries(tabs[page])
          .map(([id, title]) => btn(title, call('go', page, id), k === id ? 'sel' : ''))
          .join('') +
        '</div>'
      : '') +
    '<section><div class=spread><div class=row><input id=q type=search placeholder="Cari data…" aria-label="Cari" value="' +
    esc(search) +
    '" oninput="search=this.value;tampilkanBaris()">' +
    (flt
      ? '<select aria-label="Filter" onchange="filter=this.value;tampilkanBaris()">' +
        options(
          [
            ['', 'Semua ' + schema[k][flt]],
            ...choices(k, flt).map((v) => [v, flt === 'day' ? 'Hari ' + v : v])
          ],
          filter
        ) +
        '</select>'
      : '') +
    '</div><div class=row>' +
    (k === 'quiz'
      ? btn('Template Excel', 'downloadQuizTemplate()') +
        btn('Impor Excel', 'pickExcel()') +
        btn('Coba kuis', 'playQuiz()')
      : '') +
    (admin() && ['users', 'people'].includes(k)
      ? btn(
          '+ Tambah',
          call('buatAkunDashboard', k === 'users' ? 'member' : 'peserta'),
          'hot'
        )
      : '') +
    (admin() && daftarMaster.includes(k) ? btn('+ Tambah', 'edit()', 'hot') : '') +
    '</div></div><div id=rows></div></section>';
  tampilkanBaris();
}
// Menampilkan bagian nutrisi dan rencana makan.
function nutrition(r) {
  // Mencari bahan makanan berdasarkan identitasnya.
  const foodBy = (id) => db.foods.find((x) => x.id === id),
    recipe = r.servings ? r : db.recipes.find((x) => x.id === r.food),
    product = db.products.find((x) => x.id === r.food);
  const g = +r.grams,
    // Merangkum informasi gizi dalam bentuk teks.
    describe = (e, p) => fmt(e) + ' kkal · ' + fmt(p) + ' g protein';
  if (recipe) {
    const a = foodBy(recipe.ingredient),
      b = foodBy(recipe.second),
      scale = r.servings ? 1 / +recipe.servings : g / (+recipe.grams + +recipe.weight);
    if (!a || !b || !scale) return 'Belum dihitung';
    // Menjumlahkan nilai yang diberikan.
    const sum = (f) => ((a[f] * recipe.grams + b[f] * recipe.weight) * scale) / 100;
    return describe(sum('e'), sum('p'));
  }
  if (product && +product.grams > 0 && product.e && product.p && g > 0)
    return describe((product.e * g) / product.grams, (product.p * g) / product.grams);
  const f = foodBy(r.food);
  return !f || !g ? 'Belum dihitung' : describe((f.e * g) / 100, (f.p * g) / 100);
}
// Catatan PROGRAM hanya dibaca. Jangan gabungkan dengan data master atau backup.
// Menampilkan catatan makan peserta.
// Muat catatan satu kali setiap masuk tab. Pencarian cukup memakai data yang sudah diterima.
let daftarMeal = [];
let urutanMeal = 0;

async function bacaCatatanMeal() {
  const urutan = ++urutanMeal;
  daftarMeal = [];
  try {
    const hasil = await apiDashboard({}, 'catatanMeal');
    if (urutan !== urutanMeal || page !== 4 || tab !== 'meals') return;
    daftarMeal = hasil.daftar;
    tampilkanBaris();
  } catch (err) {
    if (urutan === urutanMeal && $('daftarFoto')) {
      $('daftarFoto').textContent = 'Gagal mengambil catatan. Pilih Muat ulang.';
    }
  }
}

// Filter tidak mengubah indeks yang dipakai tombol Lihat Foto.
function participantMeals() {
  const rows = [];
  const query = search.trim().toLowerCase();
  daftarMeal.forEach((item, index) => {
    if (filter && String(item.hari) !== filter) return;
    const fields = [item.nama, String(item.hari), item.waktu, item.catatan];
    if (!fields.join(' ').toLowerCase().includes(query)) return;
    const aksi = item.tersedia
      ? '<button data-tip="Lihat Foto" aria-label="Lihat Foto" onclick="lihatMeal(' + index + ')">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v16H3z M3 17l5-5 4 4 4-5 5 6 M9 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/></svg></button>'
      : 'Belum ada';
    rows.push([...fields.map(esc), aksi]);
  });
  return '<div id="daftarFoto"><h3>Catatan FIT Challenge · ' + rows.length + '</h3>' +
    table(['Peserta', 'Hari', 'Waktu', 'Makanan dilaporkan', 'Aksi'], rows) +
    '</div>' + (admin() ? '<h3>Pemetaan bahan manual</h3>' : '');
}

// Ambil satu foto saat dibuka. Jangan letakkan tautan WhatsApp di dashboard.
async function lihatMeal(index) {
  const item = daftarMeal[index];
  if (!item?.tersedia) return;
  box('Lihat Foto', '<div id="fotoPeserta">Memuat foto…</div>');
  const panel = $('fotoPeserta');
  try {
    const data = await apiDashboard({
      buka: true,
      id: item.id,
      hari: item.hari,
      slot: item.slot
    }, 'catatanMeal');
    if (!panel.isConnected) return;
    panel.innerHTML = '<strong>' + esc(item.nama) + '</strong><p>' +
      esc(item.waktu) + ' | Hari ke-' + item.hari + '</p><p>' + esc(item.catatan) +
      '</p><div style="overflow:auto"><img alt="Foto makanan" style="width:100%;cursor:zoom-in"></div>';
    const foto = panel.querySelector('img');
    foto.src = 'data:image/jpeg;base64,' + data.foto;
    foto.onclick = () => {
      const besar = foto.style.width === '100%';
      foto.style.width = besar ? '180%' : '100%';
      foto.style.maxWidth = 'none';
      foto.style.cursor = besar ? 'zoom-out' : 'zoom-in';
    };
  } catch (err) {
    panel.textContent = 'Foto tidak tersedia untuk akun ini.';
  }
}
// Mengambil baris data yang akan diproses.
function tampilkanBaris() {
  if (page === 4 && !admin()) {
    $('rows').innerHTML = participantMeals();
    return;
  }
  const k = tab || keys[page],
    fields = Object.keys(schema[k]),
    data = visible(k).filter(
      /* Mempertahankan elemen yang memenuhi kondisi berikut. */ (r) =>
        (!filter || [r.day, r.goal, r.status].includes(filter)) &&
        fields.some((f) =>
          String(f === 'owner' ? owner(r[f]) : r[f])
            .toLowerCase()
            .includes(search.toLowerCase())
        )
    );
  // Menentukan isi sel tabel.
  function cell(r, f) {
    const v = r[f];
    if (f === 'owner') return esc(owner(v));
    if (['food', 'ingredient', 'second'].includes(f))
      return esc(
        [...db.foods, ...db.recipes, ...db.products].find((x) => x.id === v)?.name ||
          'Belum dipetakan'
      );
    if (f === 'amount') return fmt(v);
    if (['ingredient', 'second'].includes(f)) return b.foods.map((x) => [x.id, x.name]);
    if (k === 'logs' && f === 'status') return [...jenisNotifikasi, 'Aktivitas'];
    if (f === 'status')
      return pill(
        v,
        ['Aktif', 'AKTIF', 'Selesai', 'Bergabung', 'Lunas'].includes(v) ? '' : 'wait'
      );
    return esc(v || ' ');
  }
  $('rows').innerHTML =
    (k === 'meals' ? participantMeals() : '') +
    '<p>' +
    data.length +
    ' data</p>' +
    (k === 'recipes'
      ? '<small>Contoh resep dua bahan. Estimasi per porsi memakai berat bahan sebelum dimasak.</small>'
      : k === 'products'
        ? '<small>Isi nilai per sajian sesuai label produk. Kosongkan jika belum terverifikasi.</small>'
        : k === 'plans'
          ? '<small>Hari 10 sampai 16 adalah tujuh contoh hari lanjutan. Pilih Edit untuk mengubah menu.</small>'
          : '') +
    table(
      [
        ...Object.values(schema[k]),
        ...(k === 'recipes' ? ['Per porsi'] : k === 'meals' ? ['Estimasi'] : []),
        'Aksi'
      ],
      data.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r) => [
        ...fields.map((f) => cell(r, f)),
        ...(['recipes', 'meals'].includes(k) ? [nutrition(r)] : []),
        (k === 'we' && admin() ? btn('Tindak lanjut', call('followWE', r.id)) : '') +
          (k === 'people' ? btn('Cek Link Sponsor', call('cekLinkSponsor', r.id)) : '') +
          (k === 'people' && can(3) ? btn('Pantau', call('go', 3, r.id)) : '') +
          (k === 'media' ? btn('Lihat', call('preview', r.id)) : '') +
          (k === 'orders' && admin() && !pesananUat(r) && r.status !== 'Lunas'
            ? btn('Verifikasi', call('edit', r.id))
            : '') +
          (admin() && (daftarMaster.includes(k) || (k === 'users' && r.id !== uid))
            ? btn('Edit', call('edit', r.id))
            : k !== 'logs'
              ? btn('Detail', call('readRow', r.id))
              : '')
      ])
    );
}
// Menyusun tampilan tindak lanjut WE.
function followWE(id) {
  const r = db.we.find((x) => x.id === id);
  if (!r || !admin()) return;
  if (
    !db.follow.some(
      (x) => x.owner === r.owner && x.name === r.name && x.status === 'Terjadwal'
    )
  ) {
    db.follow.unshift({
      id: crypto.randomUUID(),
      name: r.name,
      owner: r.owner,
      status: 'Terjadwal',
      note: 'Tinjau hasil WETools · ' + r.note
    });
    return save('Tindak lanjut dijadwalkan', 'follow');
  }
  go(7, 'follow');
}
// Membaca nilai dari baris terpilih.
function readRow(id) {
  const k = tab || keys[page],
    r = visible(k).find((x) => x.id === id);
  if (r)
    box(
      'Rincian',
      '<dl class="recordDetails">' +
        Object.entries(schema[k])
          .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ ([f, t]) => {
            const value = f === 'owner' ? owner(r[f]) : r[f];
            return (
              '<dt>' +
              esc(t) +
              '</dt><dd>' +
              (value == null || String(value).trim() === ''
                ? 'Belum tercatat'
                : esc(value)) +
              '</dd>'
            );
          })
          .join('') +
        '</dl>'
    );
}
// Membuka data terpilih untuk diubah.
function edit(id) {
  const k = tab || keys[page],
    r = id
      ? visible(k).find((x) => x.id === id)
      : {
          id: crypto.randomUUID()
        };
  if (!r || (!admin() && !(['crm', 'follow'].includes(k) && id))) return;
  const manual = ['orders', 'crm', 'we'].includes(k);
  if (manual && (id || !admin())) return;
  const fields = Object.keys(schema[k]).filter(
    /* Mempertahankan elemen yang memenuhi kondisi berikut. */ (f) =>
      !manual ||
      !(
        k === 'crm'
          ? ['user', 'sphone', 'smail', 'level', 'status', 'note']
          : k === 'we'
            ? ['status', 'sphone']
            : ['paid']
      ).includes(f)
  );
  const form = fields
    .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (f) => {
      const label = schema[k][f];
      const items =
          manual && f === 'owner'
            ? [
                ['', 'Pilih sponsor aktif'],
                ...db.users
                  .filter((u) => u.status === 'Aktif')
                  .map((u) => [u.id, u.name + ' · ' + u.id])
              ]
            : choices(k, f),
        v = r[f] ?? '',
        numeric = [
          'last',
          'bmi',
          'score',
          'e',
          'p',
          'grams',
          'weight',
          'servings',
          'amount'
        ].includes(f),
        optional =
          (manual &&
            ![
              'date',
              'number',
              'phone',
              'name',
              'owner',
              'goal',
              'amount',
              'status'
            ].includes(f)) ||
          (k === 'products' && ['e', 'p'].includes(f)) ||
          ['alt', 'food', 'grams', 'note'].includes(f),
        attrs =
          ' id="f_' +
          f +
          '" ' +
          (optional ? '' : 'required ') +
          ((k === 'users' && ['role', 'name'].includes(f)) ||
          ((!admin() || r.refAlias) && f === 'owner') ||
          (id && k === 'plans' && ['day', 'time'].includes(f)) ||
          (r.person && k === 'orders' && f !== 'status')
            ? 'disabled '
            : '');
      return (
        '<label>' +
        label +
        (items
          ? '<select ' + attrs + '>' + options(items, v) + '</select>'
          : f === 'note'
            ? '<textarea ' + attrs + '>' + esc(v) + '</textarea>'
            : '<input ' +
              attrs +
              ' maxlength=350 ' +
              (numeric ? 'type=number min=0 step=any' : '') +
              ' value="' +
              esc(v) +
              '">') +
        '</label>'
      );
    })
    .join('');
  box(
    (id ? 'Edit' : 'Tambah') + ' · ' + (tabs[page]?.[k] || titles[page]),
    '<form id=editor>' +
      form +
      (k === 'users'
        ? '<div id=permissions><b>Akses Member</b><div class=pair>' +
          rights
            .map(
              /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (i) =>
                '<label><input type=checkbox id="r' +
                i +
                '" ' +
                ((r.rights || [0, 2, 3]).includes(i) ? 'checked' : '') +
                '>' +
                titles[i] +
                '</label>'
            )
            .join('') +
          '</div></div>'
        : '') +
      (k === 'media'
        ? '<label>Unggah PDF atau video MP4 (maks. 20 MB)<input id=upload type=file accept=".pdf,.mp4"></label><small>' +
          esc(r.filename || 'Berkas disimpan di Drive privat') +
          '</small>'
        : '') +
      (k === 'crm'
        ? '<div class=tip>Gunakan nomor, nama, program dan sponsor yang sama dengan Pendaftaran. Hubungkan akun setelah menyimpan.</div>'
        : k === 'orders'
          ? '<div class=tip>Simpan dengan status Menunggu. Setelah dana masuk, pilih Verifikasi di kolom Aksi.</div>'
          : '') +
      '<div class=actions>' +
      (id && admin() && daftarMaster.includes(k) && uid !== id
        ? btn('Hapus', call('removeRow', id), 'danger')
        : '') +
      btn('Batal', 'closeBox()') +
      '<button class=hot>Simpan</button></div></form>'
  );
  if (k === 'meals') {
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Konversi porsi');
    $('f_grams').after(select);
    // Menangani perubahan masukan.
    const change = () => {
      const choices = db.units.filter((u) => u.ingredient === $('f_food').value);
      select.hidden = !choices.length;
      select.innerHTML = options(
        [
          ['', 'Isikan berat dari satuan'],
          ...choices.map((u) => [u.grams, u.name + ' (' + u.grams + ' g)'])
        ],
        ''
      );
    };
    $('f_food').onchange = change;
    // Memproses perubahan pilihan atau nilai.
    select.onchange = () => {
      if (select.value) $('f_grams').value = select.value;
    };
    change();
  }
  if (k === 'users') {
    // Memproses perubahan pilihan atau nilai.
    $('r2').onchange = () => ($('r3').checked = $('r2').checked);
    // Memproses perubahan pilihan atau nilai.
    $('r3').onchange = () => ($('r2').checked = $('r3').checked);
    // Menangani perubahan masukan.
    const change = () => ($('permissions').hidden = $('f_role').value === 'Admin');
    $('f_role').onchange = change;
    change();
  }
  // Menangani pengiriman formulir.
  $('editor').onsubmit = async (ev) => {
    ev.preventDefault();
    const x = {
      ...r
    };
    for (const f of fields) x[f] = $('f_' + f).value.trim();
    try {
      if (x.name !== undefined && !x.name) throw Error('Nama atau judul wajib diisi.');
      if (
        ['refs', 'foods', 'quiz'].includes(k) &&
        db[k].some((a) => a.id !== id && a.name.toLowerCase() === x.name.toLowerCase())
      )
        throw Error('Data yang sama sudah tersedia.');
      if (k === 'recipes' && !(+x.grams > 0 && +x.weight > 0 && +x.servings > 0))
        throw Error('Masukkan berat dan porsi lebih dari nol.');
      if (k === 'units' && !(+x.grams > 0)) throw Error('Masukkan berat satuan.');
      if (k === 'users') {
        x.rights = rights.filter((i) => $('r' + i).checked);
        if (
          r.role === 'Member' &&
          x.role === 'Admin' &&
          Object.values(db).some(
            (a) => Array.isArray(a) && a.some((z) => z.owner === x.id)
          )
        )
          throw Error('Alihkan binaan sebelum mengganti level sponsor.');
      }
      if (k === 'media') {
        const file = $('upload').files[0];
        if (file) {
          if (
            file.size > 20971520 ||
            file.type !== (x.type === 'PDF' ? 'application/pdf' : 'video/mp4')
          )
            throw Error('Periksa jenis dan ukuran file.');
          x.filename = file.name;
          x.file = await new Promise((yes, no) => {
            const fr = new FileReader();
            // Menangani selesainya pemuatan.
            fr.onload = () => yes(fr.result);
            // Menangani kegagalan pemuatan atau permintaan.
            fr.onerror = () => no(Error('File gagal dibaca'));
            fr.readAsDataURL(file);
          });
        } else if (x.type !== r.type) {
          delete x.asset;
          x.filename = '';
        }
      }
      if (manual)
        return await save(titles[page] + ' disimpan', 'addRecord', {
          kind: k,
          record: x
        });
      if (id) Object.assign(r, x);
      else db[k].unshift(x);
      await save(titles[page] + ' disimpan', k, k === 'users' ? x : db[k]);
    } catch (e) {
      $('error').textContent = e.message;
    }
  };
}
// Memproses penghapusan baris terpilih.
function removeRow(id) {
  if (!admin() || id === uid) return;
  const k = tab || keys[page];
  if (!daftarMaster.includes(k)) return;
  if (
    Object.values(db).some(
      (a) =>
        Array.isArray(a) &&
        a.some((x) => [x.owner, x.person, x.food, x.ingredient, x.second].includes(id))
    )
  )
    return ($('error').textContent =
      'Data masih digunakan. Periksa hubungan data terlebih dahulu.');
  box(
    'Hapus data?',
    '<p>Data akan dihapus dari master dashboard.</p><div class=actions>' +
      btn('Batal', 'closeBox()') +
      '<button id=deleteNow class=danger>Hapus</button></div>'
  );
  // Menangani klik pada elemen ini.
  $('deleteNow').onclick = () => {
    db[k] = db[k].filter((x) => x.id !== id);
    save('Data dihapus');
  };
}
// Menampilkan pemantauan aktivitas peserta.
function monitor() {
  const a = visible('people'),
    p = a.find((z) => z.id === tab) || a[0];
  if (!p) {
    $('view').innerHTML = '<p>Belum ada peserta.</p>';
    return;
  }
  const points = p.done.flat().reduce(
    (n, t) =>
      n +
      ({
        Workout: 15,
        'Meal Plan': 15,
        Water: 5,
        Istirahat: 15
      }[t] || 0),
    0
  );
  $('view').innerHTML =
    '<section><div class=spread><select aria-label="Peserta" onchange="go(3,this.value)">' +
    options(
      a.map((x) => [x.id, x.name]),
      p.id
    ) +
    '</select><b>' +
    points +
    ' / 500 poin</b></div><p>' +
    p.goal +
    ' · ' +
    count(p) +
    ' dari 10 hari selesai</p>' +
    track(count(p) * 10) +
    table(
      [
        'Modul',
        'Progres',
        'Materi',
        'Tracking',
        'Meal Plan',
        'Workout',
        'Water',
        'Istirahat',
        'Tanya',
        'Selesai',
        'Aksi'
      ],
      days.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (d, i) => [
        'Hari ' + d,
        p.done[i].length + '/' + activity(d).length,
        ...[0, 5, 1, 2, 3, 4, 6, 7].map((j) =>
          !activity(d).includes(tasks[j])
            ? ''
            : p.done[i].includes(tasks[j])
              ? pill('Ya')
              : pill('Belum', 'wait')
        ),
        btn('Detail', call('daily', p.id, i))
      ])
    ) +
    '</section>';
}
// Menyajikan aktivitas untuk hari yang dipilih.
function daily(id, i) {
  const p = visible('people').find((x) => x.id === id),
    a = activity(i + 1);
  box(
    'Hari ' + (i + 1) + ' · ' + p.name,
    a
      .map(
        (t) =>
          '<label><input type=checkbox disabled ' +
          (p.done[i].includes(t) ? 'checked' : '') +
          '>' +
          t +
          '</label>'
      )
      .join('') +
      (p.notes?.[i + 1] || [])
        .map((v, j) => '<p><b>' + times[j] + '</b><br>' + esc(v) + '</p>')
        .join('')
  );
}
// Gunakan jalur unduhan yang sama dengan ekspor Fit Tracker.
// Mengunduh kuis template.
function downloadQuizTemplate() {
  const bytes = Uint8Array.from(atob(template.split(',')[1]), (c) => c.charCodeAt(0));
  download(
    'Template-Kuis.xlsx',
    bytes,
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
}
// Mengunduh berkas yang dipilih.
function download(name, data, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([data], {
      type
    })
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
// Menyusun ringkasan hasil pemantauan.
function ringkasanAnalitik(a) {
  const n = a.length,
    // Menyiapkan nilai aktif dari p.
    active = (p) => p.last !== '' && +p.last <= 7;
  const modules = days.map(
    (d, i) => a.filter((p) => p.done[i].includes('Selesai')).length
  );
  const gaps = modules.map((v, i) => (i ? modules[i - 1] - v : 0)),
    gap = Math.max(...gaps),
    i = gaps.indexOf(gap);
  const groups = goals
    .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (g) => {
      const rows = a.filter((p) => p.goal === g);
      return {
        name: g,
        n: rows.length,
        avg: rows.reduce((s, p) => s + count(p) * 10, 0) / (rows.length || 1),
        active: rows.filter(active).length
      };
    })
    .filter((g) => g.n)
    .sort((a, b) => b.avg - a.avg || b.active - a.active);
  const best = groups[0],
    empty = 'Belum ada data',
    waiting = a.filter((p) => !active(p));
  // Menyusun kartu ringkasan berisi judul, nilai dan keterangan.
  function card(title, value, desc, extra = '') {
    return (
      '<div class=kartuMetrik><small>' +
      title +
      '</small><strong>' +
      (n ? value : empty) +
      '</strong><small>' +
      (n ? desc : 'Coba pilih target lain.') +
      '</small>' +
      (n ? extra : '') +
      '</div>'
    );
  }
  // Membentuk kartu ringkasan modul.
  function moduleCard(title, amount) {
    const matches = days.filter((_, j) => modules[j] === amount);
    return card(
      title,
      matches.length === 10 ? 'Semua modul' : 'Modul ' + matches.join(', '),
      amount +
        ' peserta (' +
        pct(amount, n) +
        '%) menuntaskan ' +
        (matches.length > 1 ? 'masing-masing modul.' : 'modul ini.')
    );
  }
  return (
    '<div class="charts ringkasanAnalitik"><article><h2>Insight &amp; Rekomendasi</h2><div class=pair>' +
    card(
      'Retensi Tengah Program',
      modules[4] + ' peserta',
      pct(modules[4], n) + '% peserta telah menyelesaikan Modul 5.'
    ) +
    card(
      'Peserta Perlu Follow Up',
      waiting.length + ' peserta',
      'Tidak aktif dalam 7 hari terakhir.',
      waiting.length && can(2) ? btn('Lihat peserta', 'daftarFollowUp()') : ''
    ) +
    card(
      'Program dengan Performa Terbaik',
      best?.name || empty,
      best
        ? 'Rata-rata progres ' +
            fmt(best.avg) +
            '% dengan ' +
            best.active +
            ' peserta aktif.' +
            (groups.length === 1 ? ' Hanya satu target berisi data.' : '')
        : ''
    ) +
    card(
      'Titik Drop-Off Terbesar',
      gap
        ? 'Modul ' + days.filter((_, j) => gaps[j] === gap).join(', ')
        : 'Tidak ada penurunan',
      gap
        ? 'Turun ' +
            gap +
            ' peserta dibandingkan modul sebelumnya. Cek materi dan tindak lanjut.'
        : 'Jumlah penyelesaian tidak turun antarmodul.'
    ) +
    '</div></article><article><h2>Sorotan Modul</h2><div class=sorotanData>' +
    moduleCard('Modul Paling Banyak Diselesaikan', Math.max(...modules)) +
    moduleCard('Modul Paling Berat', Math.min(...modules)) +
    '</div></article></div>'
  );
}
// Menampilkan daftar tindak lanjut.
function daftarFollowUp() {
  if (!can(2) || !can(15)) return;
  box(
    'Peserta Perlu Follow Up',
    table(
      ['Nama', 'Aktivitas terakhir', 'Aksi'],
      visible('people')
        .filter((p) => (!filter || p.goal === filter) && (p.last === '' || +p.last > 7))
        .map((p) => [
          esc(p.name),
          p.last === '' ? 'Belum tercatat' : esc(p.last) + ' hari lalu',
          can(3) ? btn('Pantau', call('go', 3, p.id)) : ''
        ])
    )
  );
}
// Susun arsip XLSX lokal tanpa layanan eksternal.
// Mengemas berkas menjadi arsip ZIP untuk ekspor.
function arsipExcel(files) {
  const chunks = [],
    central = [],
    encoder = new TextEncoder();
  // Menentukan pack melalui Array.from().
  const pack = (...a) =>
    new Uint8Array(
      a.flatMap(([size, v]) =>
        Array.from(
          {
            length: size
          },
          (_, i) => (v >>> (8 * i)) & 255
        )
      )
    );
  let offset = 0,
    length = 0;
  for (const [path, xml] of Object.entries(files)) {
    const name = encoder.encode(path),
      data = encoder.encode(xml);
    let crc = -1;
    for (const byte of data) {
      crc ^= byte;
      for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
    const common = pack(
      [2, 20],
      [2, 0],
      [2, 0],
      [2, 0],
      [2, 33],
      [4, ~crc],
      [4, data.length],
      [4, data.length],
      [2, name.length],
      [2, 0]
    );
    chunks.push(pack([4, 0x04034b50]), common, name, data);
    central.push(
      pack([4, 0x02014b50], [2, 20]),
      common,
      pack([2, 0], [2, 0], [2, 0], [4, 0], [4, offset]),
      name
    );
    offset += 30 + name.length + data.length;
    length += 46 + name.length;
  }
  const n = Object.keys(files).length;
  return new Blob([
    ...chunks,
    ...central,
    pack([4, 0x06054b50], [4, 0], [2, n], [2, n], [4, length], [4, offset], [2, 0])
  ]);
}
// Mengekspor data sesuai masukan fungsi.
function eksporAnalitik() {
  if (page !== 0 || !can(0) || !can(2)) return;
  const participants = visible('people').filter((p) => !filter || p.goal === filter);
  if (!participants.length) return toast('Tidak ada peserta untuk diunduh.');
  const files = {
      'docProps/app.xml':
        '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Excel Compatible / Openpyxl 3.1.5</Application><AppVersion>3.1</AppVersion></Properties>',
      'docProps/core.xml':
        '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"><dc:creator xmlns:dc="http://purl.org/dc/elements/1.1/">openpyxl</dc:creator><dcterms:created xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="dcterms:W3CDTF">2026-12-22T03:49:07Z</dcterms:created><dcterms:modified xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="dcterms:W3CDTF">2026-12-22T03:49:07Z</dcterms:modified></cp:coreProperties>',
      'xl/theme/theme1.xml':
        '<?xml version="1.0"?>\n<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">\n  <a:themeElements>\n    <a:clrScheme name="Office">\n      <a:dk1>\n        <a:sysClr val="windowText" lastClr="000000"/>\n      </a:dk1>\n      <a:lt1>\n        <a:sysClr val="window" lastClr="FFFFFF"/>\n      </a:lt1>\n      <a:dk2>\n        <a:srgbClr val="1F497D"/>\n      </a:dk2>\n      <a:lt2>\n        <a:srgbClr val="EEECE1"/>\n      </a:lt2>\n      <a:accent1>\n        <a:srgbClr val="4F81BD"/>\n      </a:accent1>\n      <a:accent2>\n        <a:srgbClr val="C0504D"/>\n      </a:accent2>\n      <a:accent3>\n        <a:srgbClr val="9BBB59"/>\n      </a:accent3>\n      <a:accent4>\n        <a:srgbClr val="8064A2"/>\n      </a:accent4>\n      <a:accent5>\n        <a:srgbClr val="4BACC6"/>\n      </a:accent5>\n      <a:accent6>\n        <a:srgbClr val="F79646"/>\n      </a:accent6>\n      <a:hlink>\n        <a:srgbClr val="0000FF"/>\n      </a:hlink>\n      <a:folHlink>\n        <a:srgbClr val="800080"/>\n      </a:folHlink>\n    </a:clrScheme>\n    <a:fontScheme name="Office">\n      <a:majorFont>\n        <a:latin typeface="Cambria"/>\n        <a:ea typeface=""/>\n        <a:cs typeface=""/>\n        <a:font script="Jpan" typeface="&#xFF2D;&#xFF33; &#xFF30;&#x30B4;&#x30B7;&#x30C3;&#x30AF;"/>\n        <a:font script="Hang" typeface="&#xB9D1;&#xC740; &#xACE0;&#xB515;"/>\n        <a:font script="Hans" typeface="&#x5B8B;&#x4F53;"/>\n        <a:font script="Hant" typeface="&#x65B0;&#x7D30;&#x660E;&#x9AD4;"/>\n        <a:font script="Arab" typeface="Times New Roman"/>\n        <a:font script="Hebr" typeface="Times New Roman"/>\n        <a:font script="Thai" typeface="Tahoma"/>\n        <a:font script="Ethi" typeface="Nyala"/>\n        <a:font script="Beng" typeface="Vrinda"/>\n        <a:font script="Gujr" typeface="Shruti"/>\n        <a:font script="Khmr" typeface="MoolBoran"/>\n        <a:font script="Knda" typeface="Tunga"/>\n        <a:font script="Guru" typeface="Raavi"/>\n        <a:font script="Cans" typeface="Euphemia"/>\n        <a:font script="Cher" typeface="Plantagenet Cherokee"/>\n        <a:font script="Yiii" typeface="Microsoft Yi Baiti"/>\n        <a:font script="Tibt" typeface="Microsoft Himalaya"/>\n        <a:font script="Thaa" typeface="MV Boli"/>\n        <a:font script="Deva" typeface="Mangal"/>\n        <a:font script="Telu" typeface="Gautami"/>\n        <a:font script="Taml" typeface="Latha"/>\n        <a:font script="Syrc" typeface="Estrangelo Edessa"/>\n        <a:font script="Orya" typeface="Kalinga"/>\n        <a:font script="Mlym" typeface="Kartika"/>\n        <a:font script="Laoo" typeface="DokChampa"/>\n        <a:font script="Sinh" typeface="Iskoola Pota"/>\n        <a:font script="Mong" typeface="Mongolian Baiti"/>\n        <a:font script="Viet" typeface="Times New Roman"/>\n        <a:font script="Uigh" typeface="Microsoft Uighur"/>\n      </a:majorFont>\n      <a:minorFont>\n        <a:latin typeface="Calibri"/>\n        <a:ea typeface=""/>\n        <a:cs typeface=""/>\n        <a:font script="Jpan" typeface="&#xFF2D;&#xFF33; &#xFF30;&#x30B4;&#x30B7;&#x30C3;&#x30AF;"/>\n        <a:font script="Hang" typeface="&#xB9D1;&#xC740; &#xACE0;&#xB515;"/>\n        <a:font script="Hans" typeface="&#x5B8B;&#x4F53;"/>\n        <a:font script="Hant" typeface="&#x65B0;&#x7D30;&#x660E;&#x9AD4;"/>\n        <a:font script="Arab" typeface="Arial"/>\n        <a:font script="Hebr" typeface="Arial"/>\n        <a:font script="Thai" typeface="Tahoma"/>\n        <a:font script="Ethi" typeface="Nyala"/>\n        <a:font script="Beng" typeface="Vrinda"/>\n        <a:font script="Gujr" typeface="Shruti"/>\n        <a:font script="Khmr" typeface="DaunPenh"/>\n        <a:font script="Knda" typeface="Tunga"/>\n        <a:font script="Guru" typeface="Raavi"/>\n        <a:font script="Cans" typeface="Euphemia"/>\n        <a:font script="Cher" typeface="Plantagenet Cherokee"/>\n        <a:font script="Yiii" typeface="Microsoft Yi Baiti"/>\n        <a:font script="Tibt" typeface="Microsoft Himalaya"/>\n        <a:font script="Thaa" typeface="MV Boli"/>\n        <a:font script="Deva" typeface="Mangal"/>\n        <a:font script="Telu" typeface="Gautami"/>\n        <a:font script="Taml" typeface="Latha"/>\n        <a:font script="Syrc" typeface="Estrangelo Edessa"/>\n        <a:font script="Orya" typeface="Kalinga"/>\n        <a:font script="Mlym" typeface="Kartika"/>\n        <a:font script="Laoo" typeface="DokChampa"/>\n        <a:font script="Sinh" typeface="Iskoola Pota"/>\n        <a:font script="Mong" typeface="Mongolian Baiti"/>\n        <a:font script="Viet" typeface="Arial"/>\n        <a:font script="Uigh" typeface="Microsoft Uighur"/>\n      </a:minorFont>\n    </a:fontScheme>\n    <a:fmtScheme name="Office">\n      <a:fillStyleLst>\n        <a:solidFill>\n          <a:schemeClr val="phClr"/>\n        </a:solidFill>\n        <a:gradFill rotWithShape="1">\n          <a:gsLst>\n            <a:gs pos="0">\n              <a:schemeClr val="phClr">\n                <a:tint val="50000"/>\n                <a:satMod val="300000"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos="35000">\n              <a:schemeClr val="phClr">\n                <a:tint val="37000"/>\n                <a:satMod val="300000"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos="100000">\n              <a:schemeClr val="phClr">\n                <a:tint val="15000"/>\n                <a:satMod val="350000"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:lin ang="16200000" scaled="1"/>\n        </a:gradFill>\n        <a:gradFill rotWithShape="1">\n          <a:gsLst>\n            <a:gs pos="0">\n              <a:schemeClr val="phClr">\n                <a:shade val="51000"/>\n                <a:satMod val="130000"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos="80000">\n              <a:schemeClr val="phClr">\n                <a:shade val="93000"/>\n                <a:satMod val="130000"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos="100000">\n              <a:schemeClr val="phClr">\n                <a:shade val="94000"/>\n                <a:satMod val="135000"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:lin ang="16200000" scaled="0"/>\n        </a:gradFill>\n      </a:fillStyleLst>\n      <a:lnStyleLst>\n        <a:ln w="9525" cap="flat" cmpd="sng" algn="ctr">\n          <a:solidFill>\n            <a:schemeClr val="phClr">\n              <a:shade val="95000"/>\n              <a:satMod val="105000"/>\n            </a:schemeClr>\n          </a:solidFill>\n          <a:prstDash val="solid"/>\n        </a:ln>\n        <a:ln w="25400" cap="flat" cmpd="sng" algn="ctr">\n          <a:solidFill>\n            <a:schemeClr val="phClr"/>\n          </a:solidFill>\n          <a:prstDash val="solid"/>\n        </a:ln>\n        <a:ln w="38100" cap="flat" cmpd="sng" algn="ctr">\n          <a:solidFill>\n            <a:schemeClr val="phClr"/>\n          </a:solidFill>\n          <a:prstDash val="solid"/>\n        </a:ln>\n      </a:lnStyleLst>\n      <a:effectStyleLst>\n        <a:effectStyle>\n          <a:effectLst>\n            <a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0">\n              <a:srgbClr val="000000">\n                <a:alpha val="38000"/>\n              </a:srgbClr>\n            </a:outerShdw>\n          </a:effectLst>\n        </a:effectStyle>\n        <a:effectStyle>\n          <a:effectLst>\n            <a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0">\n              <a:srgbClr val="000000">\n                <a:alpha val="35000"/>\n              </a:srgbClr>\n            </a:outerShdw>\n          </a:effectLst>\n        </a:effectStyle>\n        <a:effectStyle>\n          <a:effectLst>\n            <a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0">\n              <a:srgbClr val="000000">\n                <a:alpha val="35000"/>\n              </a:srgbClr>\n            </a:outerShdw>\n          </a:effectLst>\n          <a:scene3d>\n            <a:camera prst="orthographicFront">\n              <a:rot lat="0" lon="0" rev="0"/>\n            </a:camera>\n            <a:lightRig rig="threePt" dir="t">\n              <a:rot lat="0" lon="0" rev="1200000"/>\n            </a:lightRig>\n          </a:scene3d>\n          <a:sp3d>\n            <a:bevelT w="63500" h="25400"/>\n          </a:sp3d>\n        </a:effectStyle>\n      </a:effectStyleLst>\n      <a:bgFillStyleLst>\n        <a:solidFill>\n          <a:schemeClr val="phClr"/>\n        </a:solidFill>\n        <a:gradFill rotWithShape="1">\n          <a:gsLst>\n            <a:gs pos="0">\n              <a:schemeClr val="phClr">\n                <a:tint val="40000"/>\n                <a:satMod val="350000"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos="40000">\n              <a:schemeClr val="phClr">\n                <a:tint val="45000"/>\n                <a:shade val="99000"/>\n                <a:satMod val="350000"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos="100000">\n              <a:schemeClr val="phClr">\n                <a:shade val="20000"/>\n                <a:satMod val="255000"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:path path="circle">\n            <a:fillToRect l="50000" t="-80000" r="50000" b="180000"/>\n          </a:path>\n        </a:gradFill>\n        <a:gradFill rotWithShape="1">\n          <a:gsLst>\n            <a:gs pos="0">\n              <a:schemeClr val="phClr">\n                <a:tint val="80000"/>\n                <a:satMod val="300000"/>\n              </a:schemeClr>\n            </a:gs>\n            <a:gs pos="100000">\n              <a:schemeClr val="phClr">\n                <a:shade val="30000"/>\n                <a:satMod val="200000"/>\n              </a:schemeClr>\n            </a:gs>\n          </a:gsLst>\n          <a:path path="circle">\n            <a:fillToRect l="50000" t="50000" r="50000" b="50000"/>\n          </a:path>\n        </a:gradFill>\n      </a:bgFillStyleLst>\n    </a:fmtScheme>\n  </a:themeElements>\n  <a:objectDefaults/>\n  <a:extraClrSchemeLst/>\n</a:theme>\n',
      'xl/worksheets/sheet1.xml':
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><outlinePr summaryBelow="1" summaryRight="1"/><pageSetUpPr/></sheetPr><dimension ref="A1:ILAST_ROW"/><sheetViews><sheetView workbookViewId="0"><pane xSplit="1" ySplit="1" topLeftCell="B2" activePane="bottomRight" state="frozen"/><selection pane="topRight"/><selection pane="bottomLeft"/><selection pane="bottomRight" activeCell="A1" sqref="A1"/></sheetView></sheetViews><sheetFormatPr baseColWidth="8" defaultRowHeight="15"/><cols><col width="8" customWidth="1" min="1" max="1"/><col width="30" customWidth="1" min="2" max="2"/><col width="28" customWidth="1" min="3" max="3"/><col width="22" customWidth="1" min="4" max="4"/><col width="18" customWidth="1" min="5" max="5"/><col width="15" customWidth="1" min="6" max="6"/><col width="12" customWidth="1" min="7" max="7"/><col width="24" customWidth="1" min="8" max="8"/><col width="20" customWidth="1" min="9" max="9"/></cols><sheetData><row r="1" ht="29" customHeight="1"><c r="A1" s="1" t="inlineStr"><is><t>No</t></is></c><c r="B1" s="1" t="inlineStr"><is><t>Nama peserta</t></is></c><c r="C1" s="1" t="inlineStr"><is><t>Target program</t></is></c><c r="D1" s="1" t="inlineStr"><is><t>Sponsor</t></is></c><c r="E1" s="1" t="inlineStr"><is><t>Hari selesai</t></is></c><c r="F1" s="1" t="inlineStr"><is><t>Progres</t></is></c><c r="G1" s="1" t="inlineStr"><is><t>Poin</t></is></c><c r="H1" s="1" t="inlineStr"><is><t>Hari sejak aktivitas</t></is></c><c r="I1" s="1" t="inlineStr"><is><t>Status aktivitas</t></is></c></row>DATA_ROWS</sheetData><autoFilter ref="A1:ILAST_ROW"/><pageMargins left="0.75" right="0.75" top="1" bottom="1" header="0.5" footer="0.5"/></worksheet>',
      'xl/styles.xml':
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="0"/><fonts count="2"><font><name val="Calibri"/><family val="2"/><color theme="1"/><sz val="11"/><scheme val="minor"/></font><font><b val="1"/><color rgb="00FFFFFF"/></font></fonts><fills count="3"><fill><patternFill/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="0014365B"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" pivotButton="0" quotePrefix="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" applyAlignment="1" pivotButton="0" quotePrefix="0" xfId="0"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" applyAlignment="1" pivotButton="0" quotePrefix="0" xfId="0"><alignment vertical="center"/></xf><xf numFmtId="9" fontId="0" fillId="0" borderId="0" applyAlignment="1" pivotButton="0" quotePrefix="0" xfId="0"><alignment vertical="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0" hidden="0"/></cellStyles><tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleLight16"/><colors><indexedColors><rgbColor rgb="00000000"/><rgbColor rgb="00FFFFFF"/><rgbColor rgb="00FF0000"/><rgbColor rgb="0000FF00"/><rgbColor rgb="000000FF"/><rgbColor rgb="00FFFF00"/><rgbColor rgb="00FF00FF"/><rgbColor rgb="0000FFFF"/><rgbColor rgb="00000000"/><rgbColor rgb="00FFFFFF"/><rgbColor rgb="00FF0000"/><rgbColor rgb="0000FF00"/><rgbColor rgb="000000FF"/><rgbColor rgb="00FFFF00"/><rgbColor rgb="00FF00FF"/><rgbColor rgb="0000FFFF"/><rgbColor rgb="00800000"/><rgbColor rgb="00008000"/><rgbColor rgb="00000080"/><rgbColor rgb="00808000"/><rgbColor rgb="00800080"/><rgbColor rgb="00008080"/><rgbColor rgb="00C0C0C0"/><rgbColor rgb="00808080"/><rgbColor rgb="009999FF"/><rgbColor rgb="00993366"/><rgbColor rgb="00FFFFCC"/><rgbColor rgb="00CCFFFF"/><rgbColor rgb="00660066"/><rgbColor rgb="00FF8080"/><rgbColor rgb="000066CC"/><rgbColor rgb="00CCCCFF"/><rgbColor rgb="00000080"/><rgbColor rgb="00FF00FF"/><rgbColor rgb="00FFFF00"/><rgbColor rgb="0000FFFF"/><rgbColor rgb="00800080"/><rgbColor rgb="00800000"/><rgbColor rgb="00008080"/><rgbColor rgb="000000FF"/><rgbColor rgb="0000CCFF"/><rgbColor rgb="00CCFFFF"/><rgbColor rgb="00CCFFCC"/><rgbColor rgb="00FFFF99"/><rgbColor rgb="0099CCFF"/><rgbColor rgb="00FF99CC"/><rgbColor rgb="00CC99FF"/><rgbColor rgb="00FFCC99"/><rgbColor rgb="003366FF"/><rgbColor rgb="0033CCCC"/><rgbColor rgb="0099CC00"/><rgbColor rgb="00FFCC00"/><rgbColor rgb="00FF9900"/><rgbColor rgb="00FF6600"/><rgbColor rgb="00666699"/><rgbColor rgb="00969696"/><rgbColor rgb="00003366"/><rgbColor rgb="00339966"/><rgbColor rgb="00003300"/><rgbColor rgb="00333300"/><rgbColor rgb="00993300"/><rgbColor rgb="00993366"/><rgbColor rgb="00333399"/><rgbColor rgb="00333333"/></indexedColors></colors></styleSheet>',
      '_rels/.rels':
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml" Id="rId1"/><Relationship Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml" Id="rId2"/><Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml" Id="rId3"/></Relationships>',
      'xl/workbook.xml':
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><workbookPr/><workbookProtection/><bookViews><workbookView visibility="visible" minimized="0" showHorizontalScroll="1" showVerticalScroll="1" showSheetTabs="1" tabRatio="600" firstSheet="0" activeTab="0" autoFilterDateGrouping="1"/></bookViews><sheets><sheet xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" name="Progres Peserta" sheetId="1" state="visible" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">\'Progres Peserta\'!$A$1:$I$2</definedName></definedNames><calcPr calcId="124519" fullCalcOnLoad="1"/></workbook>',
      'xl/_rels/workbook.xml.rels':
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="/xl/worksheets/sheet1.xml" Id="rId1"/><Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml" Id="rId2"/><Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml" Id="rId3"/></Relationships>',
      '[Content_Types].xml':
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/></Types>'
    },
    rows = participants.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (p, i) => [
      i + 1,
      p.name,
      p.goal,
      owner(p.owner),
      count(p),
      count(p) / 10,
      skorPeserta(p),
      p.last === '' ? 'Belum tercatat' : +p.last,
      +p.last <= 7 && p.last !== '' ? 'Aktif' : 'Tidak aktif'
    ]);
  const xml = rows
    .map(
      /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (row, i) =>
        '<row r="' +
        (i + 2) +
        '" ht="22" customHeight="1">' +
        row
          .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (v, j) => {
            const col = String.fromCharCode(65 + j),
              ref = col + (i + 2),
              attrs = ' r="' + ref + '" s="' + (j === 5 ? 3 : 2) + '"';
            return typeof v === 'number' && Number.isFinite(v)
              ? '<c' + attrs + ' t="n"><v>' + v + '</v></c>'
              : '<c' +
                  attrs +
                  ' t="inlineStr"><is><t>' +
                  esc(v).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '') +
                  '</t></is></c>';
          })
          .join('') +
        '</row>'
    )
    .join('');
  const key = 'xl/worksheets/sheet1.xml';
  files[key] = files[key]
    .replace('DATA_ROWS', () => xml)
    .replaceAll('LAST_ROW', String(rows.length + 1));
  download(
    'FitTracker-' + (filter || 'Semua-target').replaceAll(' ', '-') + '.xlsx',
    arsipExcel(files),
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
}

// Baca sheet1 dari template XLSX. Tidak mengeksekusi formula.
// Membaca struktur berkas Excel untuk memuat soal kuis.
async function excel(file) {
  if (!file || file.size > 3000000) throw Error('Gunakan template XLSX maksimal 3 MB.');
  const bytes = new Uint8Array(await file.arrayBuffer()),
    v = new DataView(bytes.buffer),
    // Membaca bilangan 16 bit dari data ZIP.
    u = (i) => v.getUint16(i, true),
    // Membaca bilangan 32 bit dari data ZIP.
    n = (i) => v.getUint32(i, true),
    // Menyiapkan nilai decode dari b.
    decode = (b) => new TextDecoder().decode(b);
  let pos = bytes.length - 22;
  while (pos >= 0 && n(pos) !== 0x06054b50) pos--;
  if (pos < 0) throw Error('Format XLSX tidak dikenali.');
  const files = {},
    num = u(pos + 10);
  pos = n(pos + 16);
  for (let i = 0; i < num; i++) {
    if (n(pos) !== 0x02014b50) throw Error('Arsip rusak');
    const name = decode(bytes.slice(pos + 46, pos + 46 + u(pos + 28))),
      offset = n(pos + 42),
      start = offset + 30 + u(offset + 26) + u(offset + 28);
    if (['xl/worksheets/sheet1.xml', 'xl/sharedStrings.xml'].includes(name)) {
      if (n(pos + 24) > 5000000) throw Error('Sheet terlalu besar.');
      let b = bytes.slice(start, start + n(pos + 20));
      if (u(pos + 10) === 8) {
        const stream = new Blob([b])
            .stream()
            .pipeThrough(new DecompressionStream('deflate-raw')),
          reader = stream.getReader(),
          chunks = [];
        let size = 0;
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          size += value.length;
          if (size > 5000000) {
            reader.cancel();
            throw Error('Sheet terlalu besar.');
          }
          chunks.push(value);
        }
        b = new Uint8Array(await new Blob(chunks).arrayBuffer());
      }
      files[name] = decode(b);
    }
    pos += 46 + u(pos + 28) + u(pos + 30) + u(pos + 32);
  }
  return parseQuiz(files);
}
// Membaca soal dan pilihan jawaban dari data impor.
function parseQuiz(files) {
  // Menyiapkan nilai xml dari k.
  const xml = (k) =>
      new DOMParser().parseFromString(files[k] || '<empty/>', 'application/xml'),
    // Mengambil data sesuai masukan fungsi.
    get = (el, t) => Array.from(el.getElementsByTagNameNS('*', t)),
    // Menentukan txt melalui get().
    txt = (el) =>
      get(el, 't')
        .map((x) => x.textContent)
        .join('');
  const dict = get(xml('xl/sharedStrings.xml'), 'si').map(txt),
    lines = get(xml('xl/worksheets/sheet1.xml'), 'row')
      .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (row) => {
        let a = Array(6).fill('');
        for (const c of get(row, 'c')) {
          if (get(c, 'f').length) throw Error('Gunakan teks tanpa rumus.');
          const col = (c.getAttribute('r') || '').replace(/[0-9]/g, ''),
            j = ['A', 'B', 'C', 'D', 'E', 'F'].indexOf(col),
            t = c.getAttribute('t'),
            val = get(c, 'v')[0]?.textContent ?? '';
          if (j >= 0)
            a[j] = String(
              t === 's' ? (dict[+val] ?? '') : t === 'inlineStr' ? txt(c) : val
            ).trim();
        }
        return a;
      })
      .filter((r) => r.some(Boolean));
  if (
    lines.shift()?.join('|') !== 'Pertanyaan|A|B|C|D|Kunci' ||
    !lines.length ||
    lines.length > 500
  )
    throw Error('Gunakan template dengan 1 sampai 500 soal.');
  const names = new Set(db.quiz.map((q) => q.name.toLowerCase()));
  return lines.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ ([name, a, b, c, d, key], i) => {
    const answer = key.toUpperCase();
    if (
      ![name, a, b, c, d].every(Boolean) ||
      !/^[ABCD]$/.test(answer) ||
      names.has(name.toLowerCase())
    )
      throw Error('Soal ' + (i + 1) + ' kosong, duplikat atau kuncinya tidak valid.');
    names.add(name.toLowerCase());
    return {
      id: crypto.randomUUID(),
      name,
      a,
      b,
      c,
      d,
      answer
    };
  });
}
// Memilih berkas Excel untuk diimpor.
function pickExcel() {
  box(
    'Impor soal Excel',
    '<p>Gunakan file .xlsx dari Template Excel. Kolom terakhir berisi A, B, C atau D. Soal lama dipertahankan.</p><input type=file accept=".xlsx" id=xls><div id=sample></div>'
  );
  // Memproses perubahan pilihan atau nilai.
  $('xls').onchange = async (e) => {
    const el = $('sample');
    el.innerHTML = '';
    $('error').textContent = '';
    try {
      const rows = await excel(e.target.files[0]);
      el.innerHTML =
        table(
          ['Soal', 'Kunci'],
          rows.map((q) => [esc(q.name), q.answer])
        ) +
        '<button class=hot id=importNow>Impor ' +
        rows.length +
        ' soal</button>';
      // Menangani klik pada elemen ini.
      el.querySelector('button').onclick = () => {
        db.quiz.push(...rows);
        save('Soal berhasil diimpor');
      };
    } catch (err) {
      $('error').textContent = err.message;
    }
  };
}
// Membuka simulasi kuis.
function playQuiz() {
  if (!db.quiz.length) return toast('Belum ada soal');
  box(
    'Pratinjau kuis',
    '<form id=trial>' +
      db.quiz
        .map(
          /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (q, i) =>
            '<p><b>' +
            (i + 1) +
            '. ' +
            esc(q.name) +
            '</b></p>' +
            ['A', 'B', 'C', 'D']
              .map(
                /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (t) =>
                  '<label><input type=radio required name=q' +
                  i +
                  ' value=' +
                  t +
                  '>' +
                  t +
                  '. ' +
                  esc(q[t.toLowerCase()]) +
                  '</label>'
              )
              .join('')
        )
        .join('') +
      '<button class=hot>Periksa jawaban</button></form>'
  );
  // Menangani pengiriman formulir.
  $('trial').onsubmit = (e) => {
    e.preventDefault();
    const a = new FormData(e.target);
    box(
      'Hasil simulasi',
      '<h2>' +
        db.quiz.filter((q, i) => a.get('q' + i) === q.answer).length +
        ' / ' +
        db.quiz.length +
        ' benar</h2>'
    );
  };
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') drawer(false);
});
const actionIcons = Object.freeze({
  'Hubungkan Akun':
    'M11 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M1 20v-2q0-5 6.5-5t6.5 5v2M20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M16 14q7 0 7 5v1',
  'Cek Link Sponsor':
    'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.8 1.8 M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.8-1.8',
  Pantau: 'M2 12h5l3-9 4 18 3-9h5',
  Edit: 'M4 16L16 4l4 4L8 20H4zM13 7l4 4',
  Detail: 'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  Lihat: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6',
  Verifikasi: 'M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6',
  Hapus: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
  'Tindak lanjut': 'M3 4h18v13H9l-6 4zM7 9h10M7 13h6'
});
// Menyiapkan kontrol tindakan pada tabel.
function actionify(html) {
  return html.replace(/<button ([^>]+)>([^<>]+)<\/button>/g, (original, attr, t) => {
    if (!Object.hasOwn(actionIcons, t)) return original;
    const symbol =
      '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
      actionIcons[t] +
      '"/></svg>';
    return (
      '<button ' +
      attr +
      ' data-tip="' +
      t +
      '" aria-label="' +
      t +
      '">' +
      symbol +
      (attr.includes('refDetail') ? ' Detail' : '') +
      '</button>'
    );
  });
}
// Mengatur visibilitas petunjuk pada layar.
function tip(e) {
  const b = e.target.closest('[data-tip]'),
    t = $('petunjukRelasi');
  if (!b) {
    t.hidden = true;
    return;
  }
  const root = b.closest('dialog') || document.body;
  if (t.parentNode !== root) root.append(t);
  const r = b.getBoundingClientRect();
  t.textContent = b.dataset.tip;
  t.hidden = false;
  t.style.left =
    Math.max(
      5,
      Math.min(innerWidth - t.offsetWidth - 6, r.left + (r.width - t.offsetWidth) / 2)
    ) + 'px';
  t.style.top = (r.top < 45 ? r.bottom + 5 : r.top - 35) + 'px';
}
document.addEventListener('mouseout', (e) => {
  if (
    e.target.closest('[data-tip]') &&
    !e.target.closest('[data-tip]').contains(e.relatedTarget)
  )
    $('petunjukRelasi').hidden = true;
});
for (const ev of ['mouseover', 'focusin', 'touchstart'])
  document.addEventListener(ev, tip);
for (const ev of ['scroll', 'click', 'focusout'])
  document.addEventListener(ev, () => ($('petunjukRelasi').hidden = true), true);
// Menghitung skor berdasarkan data masukan.
const skorPeserta = (p) =>
    p.done.flat().reduce(
      (n, t) =>
        n +
        ({
          Workout: 15,
          'Meal Plan': 15,
          Water: 5,
          Istirahat: 15
        }[t] || 0),
      0
    ),
  // Memformat nilai sebagai persentase.
  pct = (a, n) => Math.round((a * 100) / (n || 1));
// Statistik mengikuti cakupan peserta akun yang sedang masuk.
// Menampilkan ringkasan program.
function tampilkanProgram() {
  const people = visible('people');
  const descriptions = [
    'Pengaturan pola makan dan aktivitas untuk menurunkan berat badan.',
    'Peningkatan massa tubuh dengan pola makan dan aktivitas terarah.',
    'Pemeliharaan stamina dan kebugaran harian.'
  ];
  const symbols = [
    'M3 6l7 7 4-4 7 9m-7 0h7v-7',
    'M3 18l7-7 4 4 7-9m-7 0h7v7',
    'M2 12h5l3-8 4 16 3-8h5'
  ];
  $('view').innerHTML =
    '<div class="programPrograms">' +
    goals
      .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (goal, i) => {
        const group = people.filter((p) => p.goal === goal);
        const total = group.length;
        const finished = group.filter((p) => count(p) === 10).length;
        const active = group.filter((p) => p.last !== '' && +p.last <= 7).length;
        const average = pct(
          group.reduce((sum, p) => sum + count(p), 0),
          10 * total
        );
        const rate = total ? pct(finished, total) + '%' : '—';
        const bars = days
          .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (day, j) => {
            const completed = group.filter((p) => p.done[j].includes('Selesai')).length;
            const percent = pct(completed, total);
            return `<div class="programModule">
        <span>Modul ${day}</span>
        <span class="programRail" aria-hidden="true"><i style="width:${percent}%"></i></span>
        <span aria-label="${completed} dari ${total} peserta">${completed}/${total}</span>
        <b>${percent}%</b></div>`;
          })
          .join('');
        return `<section class="programGoal" style="--tone:${colors[i]}" aria-labelledby="programGoal-${i}">
      <div class="programTitle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${symbols[i]}"/></svg>
        <h2 id="programGoal-${i}">${goal}</h2></div>
      <p>${descriptions[i]}</p>
      <div class="programSummary"><div><small>Tingkat penyelesaian</small><strong>${rate}</strong></div>
        <span>${finished} dari ${total} peserta selesai</span></div>
      <div class="programStats"><div><small>Rata-rata progres</small><b>${total ? average + '%' : '—'}</b></div>
        <div><small>Peserta aktif</small><b>${active}</b></div></div>
      <h3>Penyelesaian modul</h3>
      ${total ? '<small>Selesai / total peserta</small>' + bars : '<p>Belum ada peserta untuk program ini.</p>'}
      ${can(2) ? btn('Lihat peserta', call('go', 2, '', goal), 'programView') : ''}
    </section>`;
      })
      .join('') +
    '</div>';
}
// Menampilkan hasil analisis peserta.
function tampilkanAnalitik() {
  const a = visible('people').filter((p) => !filter || p.goal === filter),
    n = a.length,
    active = a.filter((p) => p.last !== '' && +p.last <= 7).length,
    levels = [1, 5, 10].map((d) => a.filter((p) => count(p) >= d).length);
  const trend = Array.from(
    {
      length: 6
    },
    (_, i) =>
      new Date(
        new Date().getFullYear(),
        new Date().getMonth() - 5 + i,
        1
      ).toLocaleString('id-ID', {
        month: 'short'
      })
  ).map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (m, i) => {
    const group = a.filter((p) => +(p.month || 5) === i);
    return [
      m,
      pct(
        group.reduce((s, p) => s + count(p), 0),
        group.length * 10
      )
    ];
  });
  const pts = trend.map(([, v], i) => [30 + i * 88, 155 - v * 1.25]);
  $('view').innerHTML =
    '<div class=gap><select aria-label="Target analisis" onchange="filter=this.value;tampilkanAnalitik()">' +
    options([['', 'Semua target'], ...goals], filter) +
    '</select></div><div class=stats>' +
    ['Mulai Modul', 'Tembus Modul 5', 'Lulus Modul 10', 'Rata-rata poin']
      .map(
        /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (t, i) =>
          '<article><small>' +
          t +
          '</small><strong>' +
          (levels[i] ?? fmt(a.reduce((s, p) => s + skorPeserta(p), 0) / (n || 1))) +
          '</strong></article>'
      )
      .join('') +
    '</div><div class=charts><article><h2>Tren progres bulanan</h2><small>Rata-rata progres menurut bulan aktivitas terakhir</small><svg style="width:100%;height:auto;stroke:none;fill:#335472;font-size:13px" viewBox="0 0 500 195"><polygon fill="#e1efff" points="30,155 ' +
    pts.join(' ') +
    ' 470,155"/><polyline fill="none" stroke="#216abc" stroke-width="3" points="' +
    pts.join(' ') +
    '"/>' +
    pts
      .map(
        /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ ([x, y], i) =>
          '<circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="4" fill="#216abc"/><text text-anchor="middle" x="' +
          x +
          '" y="' +
          (y - 12) +
          '">' +
          trend[i][1] +
          '%</text><text text-anchor="middle" x="' +
          x +
          '" y="181">' +
          trend[i][0] +
          '</text>'
      )
      .join('') +
    '</svg></article><article><h2>Top Performers</h2>' +
    a
      .sort((p, q) => skorPeserta(q) - skorPeserta(p))
      .slice(0, 5)
      .map(
        /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (p, i) =>
          '<div class="spread gap"><span>' +
          (i + 1) +
          '. ' +
          esc(p.name) +
          '<small>' +
          count(p) +
          '/10 modul · ' +
          skorPeserta(p) +
          ' poin</small></span>' +
          pill(count(p) * 10 + '%') +
          '</div>'
      )
      .join('') +
    '</article><article><h2>Funnel penyelesaian eCourse</h2>' +
    [n, ...levels]
      .map(
        /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (v, i) =>
          '<div class="spread gap"><span>' +
          ['Total peserta', 'Modul 1', 'Modul 5', 'Modul 10'][i] +
          '</span><b>' +
          v +
          '</b></div>' +
          track(pct(v, n))
      )
      .join('') +
    '</article><article><h2>Status aktivitas peserta</h2><div class=ring style="background:conic-gradient(#148973 ' +
    pct(active, n) +
    '%,#df6273 0)"><b>' +
    n +
    '<small>peserta</small></b></div><div class=spread>' +
    pill(active + ' aktif') +
    pill(n - active + ' tidak aktif', 'wait') +
    '</div></article></div>' +
    ringkasanAnalitik(a);
}
const kolomAlamat = {
    address: 'Alamat',
    phone: 'Telp',
    mail: 'Email',
    village: 'Kelurahan',
    sub: 'Kecamatan',
    city: 'Kota',
    province: 'Provinsi'
  },
  kolomDasar = {
    date: 'Tanggal',
    number: 'No Pesanan',
    goal: 'Program',
    amount: 'Harga',
    name: 'Nama',
    ...kolomAlamat
  };
schema.orders = {
  ...kolomDasar,
  date: 'Tgl Daftar',
  bank: 'Pembayaran',
  receiver: 'Nama Penerima',
  account: 'AC Penerima',
  transfer: 'Nominal Transfer',
  wa: 'Status WA',
  emailStatus: 'Status Email',
  paid: 'Tgl Bayar',
  status: 'Status Bayar',
  received: 'Tgl Terima',
  receivedState: 'Status Terima',
  owner: 'Sponsor'
};
schema.crm = {
  ...kolomDasar,
  user: 'User ID',
  gender: 'Jenis kelamin',
  birth: 'Tgl lahir',
  story: 'Testimoni',
  feedback: 'Feedback',
  cert: 'Sertifikat',
  course: 'Status eCourse',
  owner: 'Sponsor',
  sphone: 'HP Sponsor',
  level: 'Level Sponsor',
  smail: 'Email Sponsor',
  coach: 'Nama Coach',
  coachPhone: 'WA Coach',
  note: 'Catatan',
  status: 'Status'
};
schema.we = {
  date: 'Tanggal',
  name: 'Nama',
  phone: 'Nomor HP',
  mail: 'Email',
  owner: 'Sponsor',
  sphone: 'HP Sponsor',
  bmi: 'IMT',
  score: 'Skor',
  note: 'Evaluasi',
  status: 'Tindak lanjut'
};
const jenisNotifikasi = ['Aktifasi', 'Tereset', 'Terkunci'];
schema.logs = {
  name: 'Waktu',
  userid: 'User ID',
  by: 'Nama',
  mail: 'Email',
  phone: 'No HP',
  status: 'Status',
  note: 'Keterangan'
};
let pilihanBaris = new Set(),
  dataRelasi = [];
// Menampilkan daftar data sesuai menu relasi.
function tampilkanRelasi() {
  const k = keys[page],
    logs = k === 'logs',
    title = {
      orders: 'List Pendaftaran',
      we: 'Daftar Prospek WE',
      crm: 'Daftar Konsumen',
      logs: 'Log Notifikasi'
    }[k];
  $('view').innerHTML =
    (k === 'we'
      ? '<div class="row tabs gap">' +
        btn('Prospek & hasil WE', 'go(7)', 'sel') +
        btn('Jadwal tindak lanjut', "go(7,'follow')") +
        '</div>'
      : '') +
    '<section><div class=row><input type=search id=keyword placeholder="Filter berdasarkan nama" value="' +
    esc(search) +
    '" oninput="search=this.value;pilihanBaris.clear();directoryRows()">' +
    btn('Filter', 'directoryRows()') +
    (logs
      ? '<select aria-label="Filter status" onchange="filter=this.value;pilihanBaris.clear();directoryRows()">' +
        options([['', 'Semua'], ...jenisNotifikasi, 'Aktivitas'], filter) +
        '</select>'
      : btn(
          {
            orders: 'Follow Pendaftar',
            we: 'Follow WE',
            crm: 'Follow CRM'
          }[k],
          'tulisPesanRelasi()',
          'hot'
        )) +
    btn('Ekspor', 'eksporRelasi()') +
    (admin() && !logs ? btn('+ Tambah', 'edit()') : '') +
    '</div></section><section><h2>' +
    title +
    '</h2><div id=dirRows></div></section>';
  directoryRows();
}
// Mengisi tabel relasi dengan baris yang sudah dipilih.
function directoryRows() {
  const k = keys[page],
    fields = Object.keys(schema[k]),
    logs = k === 'logs';
  dataRelasi = visible(k).filter(
    (r) =>
      (logs ? r.by : r.name).toLowerCase().includes(search.trim().toLowerCase()) &&
      (!filter || r.status === filter)
  );
  $('dirRows').innerHTML =
    '<small id=selCount>' +
    dataRelasi.length +
    ' data · ' +
    pilihanBaris.size +
    ' dipilih</small>' +
    table(
      ['Pilih', ...Object.values(schema[k]), 'Aksi'],
      dataRelasi.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r, i) => [
        '<input aria-label="Pilih baris ' +
          (i + 1) +
          '" type=checkbox class=pilihanRelasi ' +
          (pilihanBaris.has(r.id) ? 'checked' : '') +
          ' onchange="pilihRelasi(' +
          i +
          ',this.checked)">',
        ...fields.map((f) => esc(f === 'owner' ? owner(r[f]) : r[f] || '') || '·'),
        btn('Detail', call('readRow', r.id)) +
          (admin() && k === 'orders' ? aksiPendaftaran(r, i) : '') +
          (admin() && k === 'crm' && r.number && (!r.bound || !r.user || r.user === '-')
            ? btn('Hubungkan Akun', call('hubungkanAkun', i))
            : '') +
          (k === 'we' && admin() ? btn('Tindak lanjut', call('followWE', r.id)) : '')
      ])
    );
  const th = $('dirRows').querySelector('th');
  th.innerHTML =
    '<input type=checkbox id=pilihSemuaRelasi aria-label="Pilih semua hasil" onchange="pilihanBaris=this.checked?new Set(dataRelasi.map(x=>x.id)):new Set();directoryRows()" ' +
    (dataRelasi.length && pilihanBaris.size === dataRelasi.length ? 'checked' : '') +
    '>';
}
// Memilih data sesuai masukan fungsi.
function pilihRelasi(i, state) {
  pilihanBaris[state ? 'add' : 'delete'](dataRelasi[i].id);
  $('pilihSemuaRelasi').checked = pilihanBaris.size === dataRelasi.length;
  $('selCount').textContent =
    dataRelasi.length + ' data · ' + pilihanBaris.size + ' dipilih';
}
// Mengambil baris yang dipilih pada tabel.
const relasiTerpilih = () => dataRelasi.filter((r) => pilihanBaris.has(r.id));
// Mengekspor data sesuai masukan fungsi.
function eksporRelasi() {
  const k = keys[page],
    rows = pilihanBaris.size ? relasiTerpilih() : dataRelasi;
  const csv = [
    Object.values(schema[k]),
    ...rows.map((r) =>
      Object.keys(schema[k]).map((f) => (f === 'owner' ? owner(r[f]) : r[f]))
    )
  ]
    .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (a) =>
      a
        .map(
          (v) =>
            '"' +
            String(v ?? '')
              .replace(/^\s*[=+@-]/, "'$&")
              .replaceAll('"', '""') +
            '"'
        )
        .join(';')
    )
    .join('\r\n');
  download(k + '.csv', '\ufeff' + csv, 'text/csv');
}
// Menyeragamkan peserta whats app nomor.
function normalizePesertaWhatsAppNumber(phoneNumber) {
  const digitsOnly = String(phoneNumber || '').replace(/\D/g, '');

  if (!digitsOnly) return '';
  if (digitsOnly.startsWith('62')) return digitsOnly;
  if (digitsOnly.startsWith('0')) return `62${digitsOnly.slice(1)}`;

  return digitsOnly;
}

// Memproses compose dengan memanggil relasiTerpilih().
function tulisPesanRelasi() {
  // Jangan kirim pesan ke nomor simulasi.
  const a = relasiTerpilih().filter((r) => !pesananUat(r));
  if (!a.length) return toast('Pilih penerima terlebih dahulu');
  box(
    'FollowUp · ' + a.length + ' penerima',
    '<small>Periksa pesan lalu buka WhatsApp untuk setiap penerima.</small><label>Pesan<textarea rows=4 id=message>Halo {nama}, saya ingin menindaklanjuti ' +
      (page === 5
        ? 'pendaftaran Anda.'
        : page === 7
          ? 'hasil evaluasi WE Anda.'
          : 'perkembangan program Anda.') +
      '</textarea></label><small>Gunakan {nama} dan {sponsor} untuk personalisasi.</small><div id=msgPreview class=tip></div><div class=actions>' +
      btn('Batal', 'closeBox()') +
      '<button class=hot id=kirimPesanRelasi>Siapkan WhatsApp</button></div>'
  );
  // Menampilkan pratinjau sebelum melanjutkan.
  const preview = () => {
    $('msgPreview').innerHTML = a
      .map(
        /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r) =>
          '<b>' +
          esc(r.name) +
          '</b><p>' +
          esc(
            $('message')
              .value.replaceAll('{nama}', r.name)
              .replaceAll('{sponsor}', owner(r.owner))
          ) +
          '</p>'
      )
      .join('');
  };
  $('message').oninput = preview;
  preview();
  // Menangani klik pada elemen ini.
  $('kirimPesanRelasi').onclick = () => {
    if (!$('message').value.trim())
      return ($('error').textContent = 'Tulis pesan terlebih dahulu.');
    box(
      'Pilih penerima',
      a
        .map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (r) => {
          const hp = normalizePesertaWhatsAppNumber(r.phone).replace(/^8/, '628');
          const msg = $('message')
            .value.replaceAll('{nama}', r.name)
            .replaceAll('{sponsor}', owner(r.owner));
          return (
            '<p>' +
            esc(r.name) +
            ' · ' +
            (/^62[0-9]{8,13}$/.test(hp)
              ? '<a target="_blank" rel="noopener noreferrer" href="https://wa.me/' +
                hp +
                '?text=' +
                encodeURIComponent(msg) +
                '">Buka WhatsApp</a>'
              : 'Periksa nomor HP') +
            '</p>'
          );
        })
        .join('')
    );
  };
}
const profileFields = {
  user: 'User ID',
  name: 'Nama lengkap',
  gender: 'Jenis kelamin',
  birth: 'Tanggal lahir',
  ...kolomAlamat,
  holder: 'Atas nama rekening 1',
  bank: 'Nama bank 1',
  number: 'Nomor rekening 1',
  holder2: 'Atas nama rekening 2',
  bank2: 'Nama bank 2',
  number2: 'Nomor rekening 2',
  alias: 'Kode referral',
  herbalife: 'Link Member Herbalife'
};
// Profil milik pemilik sesi aktif.
// Menampilkan daftar referral sesuai hak akses pengguna.
function tampilkanReferral(mode = '') {
  if (!can(6)) return;
  if (!mode || mode === 'children' || mode === 'directory') {
    const children = mode === 'children' || (!mode && !admin());
    const items = children ? db.refChildren : db.refDirectory;
    $('view').innerHTML =
      '<section class="row gap"><input type=search id=refFind aria-label="Cari referral" placeholder="Cari nama, ID, atau kode">' +
      btn(
        children ? 'Daftar sponsor' : 'Peserta binaan',
        children ? "tampilkanReferral('directory')" : "tampilkanReferral('children')"
      ) +
      btn(
        db.profiles.length ? 'Profil saya' : '+ Input profil saya',
        "tampilkanReferral('profile')",
        'hot'
      ) +
      '</section><section><h2>' +
      (children
        ? 'Peserta binaan'
        : admin()
          ? 'Semua referral'
          : 'Sponsor binaan langsung') +
      '</h2><div id=refRows></div></section>';
    if (!items) {
      $('refRows').textContent =
        'Perbarui deployment Dashboard.gs untuk memuat tabel referral.';
      return;
    }
    // Merespons perubahan isi kolom.
    $('refFind').oninput = () => {
      const q = $('refFind').value.trim().toLowerCase();
      const rows = [];
      items.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (r, i) => {
        if (
          ![r.user, r.name, r.sponsor, r.alias, r.parent].some((x) =>
            String(x || '')
              .toLowerCase()
              .includes(q)
          )
        )
          return;
        rows.push([
          esc(r.user),
          esc(r.name),
          esc(children ? r.sponsor : r.status),
          esc(r.alias || '-'),
          linkStatus(r.url, r.usable),
          btn('Detail', call('refDetail', children, i), 'refDetail')
        ]);
      });
      $('refRows').innerHTML =
        '<p>' +
        rows.length +
        ' data</p>' +
        table(
          [
            'User ID',
            children ? 'Nama peserta' : 'Nama sponsor',
            children ? 'Sponsor' : 'Status profil',
            'Kode referral',
            'Link Herbalife',
            'Aksi'
          ],
          rows
        );
    };
    $('refFind').oninput();
    return;
  }
  if (mode === 'profile') mode = '';

  const saved = db.profiles.find((x) => x.id === uid),
    r = mode === 'new' ? {} : saved || {},
    locked = !!saved && !mode;
  $('view').innerHTML =
    '<div class="row gap">' +
    btn('Kembali ke daftar', 'tampilkanReferral()') +
    '</div><section><div class=spread><h2>Setup Data Referral</h2><div class=row>' +
    btn('+ Input', "tampilkanReferral('new')") +
    btn('Edit', "tampilkanReferral('edit')") +
    btn(
      'Panduan Referral',
      call(
        'box',
        'Panduan Referral',
        '<p>Isi profil dan rekening. Gunakan kode unik dengan huruf, angka, garis bawah atau tanda hubung. Tempel Link Member Herbalife milik Anda, buat tautan lalu simpan. Pastikan nama sponsor sesuai di halaman Herbalife.</p>'
      )
    ) +
    '</div></div><div class=tip>Pratinjau link referral <b id=refLink></b></div><small>Isi Link Member Herbalife Anda sendiri. Kode referral dan link Herbalife wajib diisi. Satu profil per akun. Input baru mengganti profil akun ini saat disimpan.</small><form id=refForm>' +
    [0, 11, 17]
      .map(
        /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ (n, i) =>
          '<h3 class=gap>' +
          ['Data profil', 'Data perbankan', 'Link referral'][i] +
          '</h3><div class=pair>' +
          Object.entries(profileFields)
            .slice(n, [11, 17, 19][i])
            .map(
              /* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ ([k, t]) =>
                '<label>' +
                t +
                (k === 'gender'
                  ? '<select id=pgender ' +
                    (locked ? 'disabled' : '') +
                    '>' +
                    options(['', 'Pria', 'Wanita'], r.gender) +
                    '</select>'
                  : '<input id="p' +
                    k +
                    '" type="' +
                    (k === 'birth'
                      ? 'date'
                      : k === 'mail'
                        ? 'email'
                        : k === 'herbalife'
                          ? 'url'
                          : 'text') +
                    '" ' +
                    (locked || k === 'user' ? 'readonly ' : '') +
                    (['name', 'alias', 'herbalife'].includes(k) ? 'required ' : '') +
                    ' value="' +
                    esc(r[k] ?? (k === 'user' ? uid : k === 'name' ? me().name : '')) +
                    '">') +
                '</label>'
            )
            .join('') +
          '</div>'
      )
      .join('') +
    '<p id=pesanRelasi></p><div class=actions>' +
    btn('Buat link referral', 'buatLinkReferral()') +
    btn('Salin link', 'salinReferral()') +
    (locked ? '' : '<button class=hot>Simpan</button>') +
    '</div></form></section>';
  $('pherbalife').placeholder = 'https://accounts.myherbalife.com/Account/Create?...';
  // Merespons perubahan isi kolom.
  $('pherbalife').oninput = () => ($('refLink').textContent = '');
  if (r.alias) buatLinkReferral();
  // Merespons perubahan isi kolom.
  $('palias').oninput = () => ($('refLink').textContent = '');
  // Menangani pengiriman formulir.
  $('refForm').onsubmit = (e) => {
    e.preventDefault();
    if (locked || !buatLinkReferral()) return;
    const x = {
      id: uid
    };
    Object.keys(profileFields).forEach((k) => (x[k] = $('p' + k).value.trim()));
    db.profiles = db.profiles.filter((z) => z.id !== uid);
    db.profiles.push(x);
    save('Profil referral disimpan', 'profiles', x);
  };
}
// Menampilkan rincian referral yang dipilih.
function refDetail(children, i) {
  if (!can(6)) return;
  const r = (children ? db.refChildren : db.refDirectory)[i];
  if (!r) return;
  const fields = [
    ['User ID', r.user],
    [children ? 'Nama peserta' : 'Nama sponsor', r.name],
    ...(children
      ? [
          ['Program', r.goal],
          ['Sponsor', r.sponsor],
          ['ID sponsor', r.parent]
        ]
      : [
          ['Status profil', r.status],
          ['Link referral', r.link]
        ]),
    ['Kode referral', r.alias]
  ];
  box(
    'Detail Referral',
    '<dl class=recordDetails>' +
      fields
        .map(([k, v]) => '<dt>' + k + '</dt><dd>' + esc(v || '-') + '</dd>')
        .join('') +
      sponsorInfo(r.url, r.usable)
  );
}
// Menyusun tautan referral dari kode pengguna.
function buatLinkReferral() {
  const a = $('palias').value.trim();
  if (
    !/^[a-z0-9_-]{2,40}$/i.test(a) ||
    db.profiles.some((r) => r.id !== uid && r.alias.toLowerCase() === a.toLowerCase())
  ) {
    $('pesanRelasi').textContent = 'Gunakan kode unik 2 sampai 40 karakter tanpa spasi.';
    return false;
  }
  if (!linkHerbalifeValid($('pherbalife').value.trim())) {
    $('pesanRelasi').textContent =
      'Masukkan URL pendaftaran accounts.myherbalife.com dengan satu SponsorId. Gunakan link milik Anda.';
    return false;
  }
  $('pesanRelasi').textContent = '';
  $('refLink').textContent = 'https://www.beratidealku.com/?ref=' + a;
  return true;
}
// Menyalin teks untuk digunakan kembali.
async function salinReferral() {
  if (!buatLinkReferral()) return;
  try {
    await navigator.clipboard.writeText($('refLink').textContent);
    toast('Tautan disalin');
  } catch {
    box(
      'Salin secara manual',
      '<input readonly value="' +
        esc($('refLink').textContent) +
        '" onfocus="this.select()">'
    );
  }
}
// Memeriksa apakah masukan memenuhi syarat.
function linkHerbalifeValid(link) {
  try {
    if (typeof link !== 'string' || /[\s\\]/.test(link)) return false;
    const u = new URL(link),
      ids = [...u.searchParams.keys()].filter((k) => k.toLowerCase() === 'sponsorid');
    return (
      u.origin === 'https://accounts.myherbalife.com' &&
      !u.username &&
      !u.password &&
      u.pathname === '/Account/Create' &&
      !u.hash &&
      ids.length === 1 &&
      !!u.searchParams.get('SponsorId')?.trim()
    );
  } catch {
    return false;
  }
}
// Menentukan status format tautan Herbalife.
function linkStatus(raw, usable = true) {
  if (!String(raw || '').trim()) return 'Belum tersedia';
  return usable && linkHerbalifeValid(raw) ? 'Format valid' : 'Format tidak valid';
}
// Menyiapkan informasi sponsor peserta.
function sponsorInfo(raw, usable = true) {
  const status = linkStatus(raw, usable);
  return (
    '<dt>URL Herbalife</dt><dd>' +
    esc(raw || 'Belum tersedia') +
    '</dd><dt>Status link</dt><dd>' +
    status +
    '</dd></dl>' +
    (status === 'Format valid'
      ? '<a class=tombolUjiSponsor href="' +
        esc(raw) +
        '" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Uji Link Herbalife ↗</a><small>Periksa nama sponsor di halaman Herbalife. Pemeriksaan ini hanya memvalidasi format URL.</small>'
      : '<button disabled>Uji Link Herbalife</button>')
  );
}
// Menampilkan tautan Herbalife sponsor untuk diperiksa.
function cekLinkSponsor(id) {
  const p = visible('people').find((x) => x.id === id);
  if (!p || !can(2)) return;
  box(
    'Cek Link Sponsor',
    '<dl class=recordDetails><dt>Nama peserta</dt><dd>' +
      esc(p.name) +
      '</dd><dt>Sponsor</dt><dd>' +
      esc(p.sponsorName || owner(p.owner)) +
      '</dd>' +
      (p.ambiguous
        ? '<dt>Catatan</dt><dd>Lebih dari satu profil aktif. Periksa data Referral.</dd>'
        : '') +
      sponsorInfo(p.checkUrl || p.product64, !!p.product64)
  );
}

// Komunikasi dengan deployment yang sama seperti halaman login.
const daftarMaster = [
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
let revisiMaster = '',
  sedangMenyimpan = false,
  dataAwalDashboard;
// Mengirim permintaan ke layanan aplikasi.
async function apiDashboard(data = {}, op = 'manage64') {
  const token = sessionStorage.getItem('dash64');
  if (!token) {
    location.replace('./loginBeratideal.html');
    throw Error('Silakan login kembali.');
  }
  if (!isBeratidealkuScriptUrl(URL_loginBeratideal))
    throw Error('Periksa konfigurasi URL login.');
  const response = await fetch(URL_loginBeratideal, {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(90000),
    headers: {
      'Content-Type': 'text/plain;charset=UTF-8'
    },
    body: JSON.stringify({
      client: 'web36',
      op,
      token,
      ...data
    })
  });
  const out = await response.json();
  if (!out.ok) {
    if (/Sesi berakhir/i.test(out.message)) {
      sessionStorage.removeItem('dash64');
      location.replace('./loginBeratideal.html');
    }
    throw Error(out.message || 'Permintaan ditolak.');
  }
  return out;
}
// Mengakhiri sesi pengguna.
async function logout() {
  try {
    await apiDashboard({}, 'logout');
  } finally {
    sessionStorage.removeItem('dash64');
    location.replace('./loginBeratideal.html');
  }
}
// Memuat data yang dibutuhkan tampilan.
async function muatDashboard(quick = false) {
  const start = performance.now();
  const result = await apiDashboard(quick ? { fitOnly: true } : {});
  const received = performance.now();
  fitOnly = result.fitOnly === true;
  uid = result.uid;
  statusTerbit = result.live;
  db = result.db;
  // REFERRAL berisi profil pemilik kode. Nama pemilik tetap dipakai saat mengaitkan sponsor.
  for (const row of db.refs) row.sponsorId = row.owner;
  if (!fitOnly && !result.rev && admin()) {
    db.foods = food.map(([id, name, e, p]) => ({
      id,
      name,
      e: String(e),
      p: String(p)
    }));
    db.plans = menus.flatMap((m, d) =>
      m.map((c, i) => ({
        id: 'm' + d + '-' + i,
        day: String(d + 1),
        time: times[i],
        normal: c[0],
        combo: c[1],
        alt: c[2] || ''
      }))
    );
  }
  dataAwalDashboard = structuredClone(db);
  revisiMaster = result.rev;
  if (!can(page)) {
    page = titles.findIndex((_, i) => can(i));
    tab = '';
  }
  pilihanBaris.clear();
  draw();
  console.info('Dashboard', fitOnly ? 'Fit Tracker' : 'Lengkap', {
    permintaanMs: Math.round(received - start),
    tampilanMs: Math.round(performance.now() - received)
  });
}
// Memuat ulang data yang sedang ditampilkan.
async function muatUlangDashboard() {
  if (sedangMenyimpan) return;
  sedangMenyimpan = true;
  $('app').textContent = 'Memuat dashboard…';
  try {
    await muatDashboard(page === 0);
  } catch (e) {
    $('app').innerHTML =
      '<section><h2>Dashboard belum dapat dimuat</h2><p>' +
      esc(e.message) +
      '</p>' +
      btn('Coba lagi', 'muatUlangDashboard()') +
      '</section>';
    $('exit').textContent = 'Keluar';
  } finally {
    sedangMenyimpan = false;
  }
}
// Menyimpan perubahan data.
async function save(note, key = tab || keys[page], value) {
  if (sedangMenyimpan) return;
  sedangMenyimpan = true;
  const change = key === 'refs' ? 'profiles' : key;
  if (!value)
    value = change === 'profiles' ? db.profiles.find((x) => x.id === uid) : db[change];
  document.body.inert = true;
  const button = document.querySelector(
    '#formUat button.hot,#verifyOrder button.hot,#editor button.hot,#formAkunBaru button.hot,#formHubungAkun button.hot,#refForm button.hot,#importNow,#deleteNow'
  );
  if (button) button.innerHTML = '<span class=indikatorProses></span>';
  let committed = false;
  try {
    await apiDashboard(
      !revisiMaster && daftarMaster.includes(change)
        ? {
            change: 'restore',
            value: Object.fromEntries(daftarMaster.map((k) => [k, db[k]])),
            rev: ''
          }
        : {
            change,
            value,
            rev: revisiMaster
          }
    );
    committed = true;
    await muatDashboard();
    closeBox();
    toast(note);
  } catch (e) {
    db = structuredClone(dataAwalDashboard);
    closeBox();
    draw();
    box(
      'Periksa penyimpanan',
      '<p>' +
        esc(
          committed
            ? 'Perubahan disimpan. Muat ulang untuk melihat data terbaru.'
            : e.message
        ) +
        '</p>' +
        btn('Muat ulang', 'closeBox();muatUlangDashboard()')
    );
  } finally {
    document.body.inert = false;
    sedangMenyimpan = false;
  }
}
// Menampilkan pratinjau sebelum melanjutkan.
async function preview(id) {
  const r = db.media.find((x) => x.id === id);
  box(r.name, '<p>' + esc(r.note) + '</p><div id=pemutarMateri>Memuat berkas…</div>');
  const node = $('pemutarMateri');
  if (!r.asset) {
    node.textContent = 'Belum ada berkas.';
    return;
  }
  try {
    const out = await apiDashboard({
      asset: r.asset
    });
    node.innerHTML = out.file.startsWith('data:application/pdf;')
      ? '<iframe title="Materi PDF"></iframe>'
      : '<video controls></video>';
    node.firstChild.src = out.file;
  } catch (e) {
    node.textContent = e.message;
  }
}
// Menyiapkan cadangan data.
function backup() {
  $('view').innerHTML =
    '<section><h2>Master dashboard</h2><p>Mencakup nutrisi, materi, soal dan jadwal. Berkas media tetap di Drive. Data transaksi dan akun tidak ikut disalin.</p>' +
    btn('Download JSON', 'unduhCadangan()', 'hot') +
    '<label>Pulihkan dari file JSON<input id=restore type=file accept=".json"></label></section>';
  // Memproses perubahan pilihan atau nilai.
  $('restore').onchange = async (e) => {
    try {
      const x = JSON.parse(await e.target.files[0].text());
      if (x.version !== 64 || !daftarMaster.every((k) => Array.isArray(x.data[k])))
        throw Error();
      box(
        'Ganti master dashboard?',
        '<p>Seluruh data master saat ini akan diganti dengan isi cadangan.</p>' +
          btn('Batal', 'closeBox()') +
          '<button id=pulihkanMaster class=danger>Pulihkan</button>'
      );
      // Menangani klik pada elemen ini.
      $('pulihkanMaster').onclick = () => save('Master dipulihkan', 'restore', x.data);
    } catch {
      toast('Format file cadangan tidak sesuai.');
    }
  };
}
// Mengunduh berkas yang dipilih.
function unduhCadangan() {
  const data = Object.fromEntries(daftarMaster.map((k) => [k, db[k]]));
  download(
    'Master-Dashboard.json',
    JSON.stringify({
      version: 64,
      data
    }),
    'application/json'
  );
}
// Menampilkan pemeriksaan integrasi.
function tests() {
  $('view').innerHTML =
    '<section><h2>Pemeriksaan data sesi</h2>' +
    table(
      ['Sumber', 'Hasil'],
      [
        ['Sesi', esc(uid)],
        ['PROGRAM', db.people.length + ' peserta'],
        ['DATAKONSUMEN', db.crm.length + ' baris'],
        ['DAFTAR', db.orders.length + ' pesanan'],
        ['DataWE', db.we.length + ' prospek'],
        ['Referral', db.refs.length + ' profil'],
        [
          'Peserta tanpa link sponsor',
          db.people.filter((p) => !p.product64).length + ' peserta'
        ]
      ]
    ) +
    '<p>Gunakan Muat ulang untuk membaca ulang server.</p></section>';
}
window.addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload();
});
muatUlangDashboard();

// Menghubungkan data peserta ke akun yang dipilih.
function hubungkanAkun(i) {
  if (!admin() || page !== 12 || !dataRelasi[i]) return;
  const orders = db.orders.filter((r) => r.number === dataRelasi[i].number);
  if (orders.length !== 1) return toast('Periksa nomor pesanan di Pendaftaran.');
  paymentForm(-1, orders[0]);
}
// Revisi 31 Desember 2026. Pisahkan simulasi dari konfirmasi dana.
function pesananUat(r) {
  return r.number === 'UAT-311226-ABDULLAH' || r.bank === 'UAT - tanpa transaksi';
}

// Ambil keadaan pesanan saat formulir dibuka untuk diperiksa kembali oleh server.
function dataPesananAktivasi(r) {
  return [
    r.number,
    r.goal,
    r.amount,
    r.name,
    r.phone,
    r.mail,
    r.transfer,
    r.proof,
    r.status,
    r.sponsor,
    r.sponsorPhone,
    r.bound
  ].map((v) => v || '');
}

// Tampilkan tindakan sesuai jenis dan status pesanan.
function aksiPendaftaran(r, i) {
  if (!pesananUat(r)) return btn('Verifikasi', call('paymentForm', i));
  if (r.status === 'UAT' && !r.lanjutUat) return '<strong>UAT</strong>';
  return btn('Aktivasi UAT', call('paymentForm', i));
}

// Buat akun uji tanpa memasukkan nominal atau mengonfirmasi transfer.
function formAktivasiUat(r) {
  if (!admin()) return;
  if (r.status === 'UAT' && !r.lanjutUat) return toast('Simulasi sudah diproses.');
  box(
    'Aktivasi UAT',
    '<form id=formUat>' +
      '<p>testAbdullah · Jaga Stamina · Sponsor hestiy</p>' +
      '<p>User ID <strong>testabdullah</strong></p>' +
      (r.lanjutUat
        ? '<p>Lanjutkan dengan kata sandi yang telah dibuat sebelumnya.</p>'
        : '<label>Kata sandi uji<input id=sandiUat type=password required minlength=12 maxlength=72 autocomplete=new-password placeholder="Minimal 12 karakter"></label>') +
      '<label><input id=setujuUat type=checkbox required> Aktifkan akun uji tanpa transaksi. Status menjadi UAT dan nilai CRM Rp0.</label>' +
      '<div class=actions>' + btn('Batal', 'closeBox()') +
      '<button type=submit class=hot>Aktivasi UAT</button></div></form>'
  );
  // Kirim permintaan khusus UAT. Jangan simpan kata sandi di halaman.
  $('formUat').onsubmit = (event) => {
    event.preventDefault();
    if (!$('setujuUat').checked) return;
    const value = {
      number: r.number,
      user: 'testabdullah',
      owner: r.bound,
      confirmUat: true,
      snapshot: dataPesananAktivasi(r)
    };
    if (!r.lanjutUat) {
      value.pass = $('sandiUat').value;
      $('sandiUat').value = '';
    }
    save('Akun UAT aktif tanpa transaksi', 'activateUat', value);
  };
}

// Formulir pembayaran reguler juga dapat dibuka dari CRM.
function paymentForm(i, fromCRM) {
  if (!admin()) return;
  const r = fromCRM || (page === 5 && dataRelasi[i]);
  if (!r) return;
  if (pesananUat(r)) return formAktivasiUat(r);
  const customer = db.crm.find((c) => c.number === r.number);
  const linked =
    customer?.user && customer.user !== '-'
      ? customer.user.replace(/^r32\./i, '').toLowerCase()
      : '';
  const fixed = r.bound || customer?.bound || '';
  const list = db.refs
    .filter((x) => x.status.toUpperCase() === 'AKTIF' && (!fixed || x.owner === fixed))
    .map((x) => [x.owner, x.prospect + ' · ' + x.owner]);
  const accounts = db.candidates.filter(([id]) => !linked || id === linked);
  const rows = [
    ['No Pesanan', r.number],
    ['Nama', r.name],
    ['Program', r.goal],
    ['HP', r.phone],
    ['Email', r.mail],
    ['Rekening tujuan', [r.bank, r.receiver, r.account].filter(Boolean).join(' · ')],
    ['Harga', r.amount],
    ['Tagihan', r.transfer && r.transfer !== '-' ? r.transfer : r.amount],
    ['Status bayar', r.status],
    ['Sponsor tercatat', r.sponsor || fixed]
  ];
  let proof = 'Bukti belum tersedia. Periksa mutasi rekening.';
  try {
    const u = new URL(r.proof);
    if (u.origin === 'https://drive.google.com' && !u.username && !u.password)
      proof =
        '<a target="_blank" rel="noopener noreferrer" href="' +
        esc(u.href) +
        '">Lihat bukti transfer</a>';
  } catch {}
  box(
    'Verifikasi & aktivasi peserta',
    '<dl class="recordDetails">' +
      rows
        .map(([k, v]) => '<dt>' + k + '</dt><dd>' + esc(v || '-') + '</dd>')
        .join('') +
      '</dl>' +
      proof +
      '<form id=verifyOrder><label>Sponsor<select required id=paySponsor>' +
      options([['', 'Pilih sponsor'], ...list], fixed) +
      '</select></label>' +
      '<label>Akun peserta<select required id=payUser>' +
      options(
        [
          ['', 'Pilih akun'],
          ...accounts,
          ...(linked ? [] : [['@new', 'Buat akun peserta baru']])
        ],
        linked
      ) +
      '</select></label>' +
      '<fieldset id=payNew hidden disabled><label>User ID baru<input id=payLogin required minlength=6 maxlength=30 autocomplete=off></label><label>Kata sandi awal<input type=password required id=payPass minlength=12 maxlength=72 autocomplete=new-password></label><small>Minimal 12 karakter. Sampaikan kredensial secara pribadi.</small></fieldset>' +
      '<label>Nominal yang diterima (Rp)<input id=payAmount required inputmode=numeric pattern="[0-9]+" placeholder="Angka tanpa pemisah"></label>' +
      '<label><input type=checkbox id=payConfirm required> Saya sudah mencocokkan mutasi, nomor pesanan, peserta dan sponsor.</label>' +
      '<div class=actions>' +
      btn('Batal', 'closeBox()') +
      '<button class=hot>Verifikasi &amp; Aktifkan</button></div></form>'
  );
  // Memproses perubahan pilihan atau nilai.
  $('payUser').onchange = () => {
    const off = $('payUser').value !== '@new';
    $('payNew').hidden = off;
    $('payNew').disabled = off;
    if (off) $('payPass').value = '';
  };
  // Menangani pengiriman formulir.
  $('verifyOrder').onsubmit = (e) => {
    e.preventDefault();
    const create = $('payUser').value === '@new';
    const value = {
      number: r.number,
      owner: $('paySponsor').value,
      create,
      user: create ? $('payLogin').value.trim() : $('payUser').value,
      amount: $('payAmount').value.trim(),
      confirm: $('payConfirm').checked,
      snapshot: dataPesananAktivasi(r)
    };
    if (create) value.pass = $('payPass').value;
    $('payPass').value = '';
    save('Pembayaran terverifikasi dan akun peserta aktif', 'verifyOrder', value);
  };
}
// Menyiapkan pembuatan akun peserta.
function buatAkunDashboard(role) {
  if (!admin()) return;
  const participant = role === 'peserta';
  box(
    participant ? 'Tambah akun peserta' : 'Tambah user',
    '<form id=formAkunBaru><label>User ID<input name=login required pattern="[a-z][a-z0-9._\\-]{5,29}" placeholder="6 sampai 30 karakter, mulai dengan huruf kecil"></label><label>Nama lengkap<input name=name required maxlength=100></label><label>Email<input type=email name=mail required></label><label>WhatsApp<input type=tel name=phone required pattern="[0-9]{9,15}"></label><label>Kata sandi<input name=pass type=password required minlength=12 maxlength=72 autocomplete=new-password placeholder="Minimal 12 karakter"></label><label>Level<select name=role>' +
      (participant
        ? '<option value=peserta>Peserta</option>'
        : '<option value=member>Member</option><option value=admin>Admin</option>') +
      '</select></label><p>' +
      (participant
        ? 'Login peserta baru belum aktif. Verifikasi dana di Pendaftaran untuk mengaktifkan akun.'
        : 'Member baru mendapat akses Fit Tracker, Peserta, Aktivitas dan Referral. Admin memiliki akses penuh.') +
      '</p><div class=actions><button class=hot>Simpan</button></div></form>'
  );
  // Menangani pengiriman formulir.
  $('formAkunBaru').onsubmit = (e) => {
    e.preventDefault();
    const x = Object.fromEntries(new FormData(e.currentTarget));
    save(
      participant ? 'Akun menunggu verifikasi pembayaran' : 'Akun dibuat',
      'newUser',
      x
    );
  };
}
