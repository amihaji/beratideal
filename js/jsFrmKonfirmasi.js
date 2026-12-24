// R67.47 | Penulisan bertahap dan catatan fungsi untuk belajar. Logika sumber dipertahankan.
// ============================================================
// FRM KONFIRMASI PEMBAYARAN - KHUSUS PEMESANAN PRODUK BERATIDEAL
// ============================================================
// Alur:
//  1. Ambil noPesanan dari query string ?noPesanan=INV-xxx
//  2. Prefill data dari localStorage.lastOrderData (backup dari jsEstihTools.js)
//     Jika kosong, fallback: JSONP URL_dbEstihtools action=getDataPesananByInvoice
//  3. Ambil data Nama Penerima + AC Penerima + QR Code Image dari sheet TabelBank
//     berdasarkan namaSponsor. Fallback ke Bank Admin jika tak ketemu.
//  4. Toggle tampilan QR Code saat user pilih opsi "QR Code".
//  5. Submit: upload bukti transfer base64 ke backend action=konfirmasiBayarProduk.
//     Backend diharapkan mengirim 3 WA: Admin, Konsumen, Sponsor.
// ============================================================

document.addEventListener('DOMContentLoaded', /* Menangani peristiwa DOMContentLoaded saat dipicu pengguna atau halaman. */ function () {
  // ---- Inisialisasi Tooltip Bootstrap (sesuai pola pesanProduk.html) ----
  try {
    const tooltipTriggerList = [].slice.call(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    tooltipTriggerList.map(/* Mengubah setiap elemen menjadi nilai baru untuk daftar hasil. */ function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl, {
        container: 'body',
        trigger: 'hover focus',
        placement: 'top',
        boundary: 'clippingParents',
        fallbackPlacements: ['top', 'bottom', 'right', 'left']
      });
    });
  } catch (err) {
    console.warn('Gagal init tooltip frmKonfirmasi:', err);
  }

  const params = new URLSearchParams(window.location.search);
  const noPesanan = params.get('noPesanan');
  const konfirmasiBtn = document.getElementById('btnKonfirmasi');
  const formBayar = document.getElementById('formBayar');

  if (!noPesanan) {
    tampilPesan('error', '❌ No. Pesanan tidak ditemukan. Silakan buat pesanan ulang.');
    return;
  }

  let currentOrderData = null;

  prefillFromBackupOrBackend(noPesanan)
    .then((orderData) => {
      currentOrderData = orderData;
      applyOrderDataToForm(orderData);
      return loadBankData(orderData);
    })
    .then((bankInfo) => {
      applyBankInfo(bankInfo);
      bindSystemBayarToggle(bankInfo);
    })
    .catch(/* Menangani kesalahan dari proses sebelumnya. */ (err) => {
      console.error('init frmKonfirmasi error:', err);
      tampilPesan(
        'warning',
        '⚠️ Sebagian data gagal dimuat otomatis. Anda tetap bisa submit bukti transfer.'
      );
    });

  // Preview gambar bukti transfer
  document.getElementById('buktiTransfer').addEventListener('change', /* Menangani peristiwa change saat dipicu pengguna atau halaman. */ function () {
    const file = this.files[0];
    const preview = document.getElementById('preview');
    preview.innerHTML = '';
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      // Menangani selesainya pemuatan.
      reader.onload = function (e) {
        preview.innerHTML = `<img src="${e.target.result}" class="img-fluid rounded border" style="max-height:250px;" alt="Preview">`;
      };
      reader.readAsDataURL(file);
    }
  });

  // Submit konfirmasi
  if (formBayar) {
    formBayar.addEventListener('submit', /* Menangani peristiwa submit saat dipicu pengguna atau halaman. */ function (e) {
      e.preventDefault();

      // ---- VALIDASI CUSTOM (menghindari double tooltip native HTML5) ----
      // (Atribut `required` di HTML sudah dihapus, validasi hanya lewat sini + Bootstrap Tooltip)
      const bukti = document.getElementById('buktiTransfer').files[0];
      const sistemBayar = document.getElementById('sistemBayar').value || '';
      const namaBankRaw = document.getElementById('namaBank')
        ? document.getElementById('namaBank').value
        : '';
      const namaBank = String(namaBankRaw || '').split('|||')[0] || '';

      if (!bukti) {
        tampilPesan('error', 'Silakan upload bukti transfer terlebih dahulu.');
        return;
      }
      if (!sistemBayar) {
        tampilPesan('error', 'Silakan pilih metode pembayaran terlebih dahulu.');
        return;
      }
      if (!namaBank) {
        tampilPesan(
          'error',
          'Silakan pilih nama bank tujuan transfer terlebih dahulu.'
        );
        return;
      }
      // --- end validasi ---

      konfirmasiBtn.disabled = true;
      konfirmasiBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';

      const reader = new FileReader();
      // Menangani selesainya pemuatan.
      reader.onload = function (e) {
        const base64Data = e.target.result.split(',')[1];
        const namaPenerima = document.getElementById('namaPenerima').value;
        const acPenerima = document.getElementById('acPenerima').value;
        const nominalRaw = document.getElementById('nominal').value || '0';
        const nominal = parseInt(String(nominalRaw).replace(/[^\d]/g, ''), 10) || 0;

        const itemsText =
          currentOrderData && currentOrderData.items && currentOrderData.items.length
            ? currentOrderData.items.map((it) => `${it.nama} x${it.qty}`).join(', ')
            : '';

        const payload = {
          action: 'konfirmasiBayarProduk',
          // identitas
          noPesanan: noPesanan,
          tanggal:
            currentOrderData && currentOrderData.tanggal
              ? currentOrderData.tanggal
              : '',
          // data sponsor / bank
          namaSponsor:
            currentOrderData && currentOrderData.namaSponsor
              ? currentOrderData.namaSponsor
              : '',
          hpSponsor:
            currentOrderData && currentOrderData.hpSponsor
              ? currentOrderData.hpSponsor
              : '',
          namaBank: namaBank,
          namaPenerima: namaPenerima,
          acPenerima: acPenerima,
          // data konsumen
          namaKonsumen:
            currentOrderData && currentOrderData.namaKonsumen
              ? currentOrderData.namaKonsumen
              : '',
          hpKonsumen:
            currentOrderData && currentOrderData.hpKonsumen
              ? currentOrderData.hpKonsumen
              : '',
          emailKonsumen:
            currentOrderData && currentOrderData.emailKonsumen
              ? currentOrderData.emailKonsumen
              : '',
          alamat:
            currentOrderData && currentOrderData.alamat ? currentOrderData.alamat : '',
          kelurahan:
            currentOrderData && currentOrderData.kelurahan
              ? currentOrderData.kelurahan
              : '',
          kecamatan:
            currentOrderData && currentOrderData.kecamatan
              ? currentOrderData.kecamatan
              : '',
          kota: currentOrderData && currentOrderData.kota ? currentOrderData.kota : '',
          propensi:
            currentOrderData && currentOrderData.propensi
              ? currentOrderData.propensi
              : '',
          // produk & harga
          produkText: itemsText || '',
          items: JSON.stringify(
            currentOrderData && currentOrderData.items ? currentOrderData.items : []
          ),
          metodeBayar: sistemBayar,
          grandTotal: nominal,
          byKirim:
            currentOrderData && currentOrderData.byKirim ? currentOrderData.byKirim : 0,
          voucher:
            currentOrderData && currentOrderData.voucher ? currentOrderData.voucher : 0,
          diskon:
            currentOrderData && currentOrderData.diskon ? currentOrderData.diskon : 0,
          pajak:
            currentOrderData && currentOrderData.pajak ? currentOrderData.pajak : 0,
          // bukti
          buktiTransferBase64: base64Data
        };

        fetch(URL_dbEstihtools, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(payload)
        })
          .then((response) =>
            response.json().catch(() => ({ success: true, message: 'Terkirim' }))
          )
          .then(/* Mengolah hasil setelah proses asinkron berhasil. */ (res) => {
            if (res && res.success !== false) {
              konfirmasiBtn.innerHTML =
                '<i class="fas fa-check"></i> Berhasil Terkirim';
              tampilPesan(
                'success',
                `✅ ${res.message || 'Pembayaran berhasil dikonfirmasi. Admin & Sponsor segera memproses pesanan Anda.'}`
              );
              setTimeout(function () {
                window.location.href = 'index.html';
              }, 3500);
            } else {
              tampilPesan(
                'error',
                res.message || '❌ Gagal mengirim konfirmasi pembayaran.'
              );
              konfirmasiBtn.disabled = false;
              konfirmasiBtn.innerHTML =
                '<i class="fas fa-paper-plane"></i> Konfirmasi Pembayaran';
            }
          })
          .catch(/* Menangani kesalahan dari proses sebelumnya. */ (error) => {
            console.error('Error submit:', error);
            tampilPesan('error', '❌ Gagal koneksi ke server: ' + error.message);
            konfirmasiBtn.disabled = false;
            konfirmasiBtn.innerHTML =
              '<i class="fas fa-paper-plane"></i> Konfirmasi Pembayaran';
          });
      };
      reader.readAsDataURL(bukti);
    });
  }
});

// ============================================================
// Helper: Prefill dari localStorage.lastOrderData dulu
// (backup disimpan jsEstihTools.js saat user klik SIMPAN),
// jika kosong fallback ke JSONP URL_dbEstihtools action=getDataPesananByInvoice
// ============================================================
// Menentukan prefill dari backup or backend melalui localStorage.getItem().
function prefillFromBackupOrBackend(noPesanan) {
  return new Promise((resolve, reject) => {
    let backup = null;
    try {
      const raw = localStorage.getItem('lastOrderData');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (!parsed.noPesanan || parsed.noPesanan === noPesanan)) {
          backup = parsed;
        }
      }
    } catch (e) {
      backup = null;
    }

    if (backup && backup.noPesanan) {
      resolve(backup);
      return;
    }

    // Fallback ke backend URL_dbEstihtools via JSONP (action=getDataPesananByInvoice)
    try {
      const cbName = 'cb_inv_' + Date.now();
      const script = document.createElement('script');
      const url =
        URL_dbEstihtools +
        '?action=getDataPesananByInvoice' +
        '&invoice=' +
        encodeURIComponent(noPesanan) +
        '&callback=' +
        cbName;

      const timeoutId = setTimeout(/* Menjalankan langkah berikut setelah jeda. */ () => {
        try {
          document.head.removeChild(script);
        } catch (e) {}
        delete window[cbName];
        // backend belum siap, biarkan form tetap bisa berjalan
        resolve({ noPesanan: noPesanan });
      }, 5000);

      // Menangani respons JSONP dari layanan yang dipanggil.
      window[cbName] = function (resp) {
        clearTimeout(timeoutId);
        try {
          document.head.removeChild(script);
        } catch (e) {}
        delete window[cbName];
        if (!resp || resp.status === 'error') {
          resolve({ noPesanan: noPesanan });
          return;
        }
        resolve({
          noPesanan: resp.mInvoice || noPesanan,
          tanggal: resp.mDate || '',
          namaSponsor: resp.mDistributorName || '',
          hpSponsor: resp.mDistributorPhone || '',
          namaKonsumen: resp.mConsumerName || '',
          hpKonsumen: resp.mConsumerPhone || '',
          emailKonsumen: resp.mConsumerEmail || '',
          alamat: resp.mAlamat || '',
          kelurahan: resp.mKelurahan || '',
          kecamatan: resp.mKecamatan || '',
          kota: resp.mKota || '',
          propensi: resp.mPropensi || '',
          byKirim: resp.mByKirim || 0,
          diskon: resp.mDiskon || '',
          voucher: resp.mVoucher || 0,
          pajak: resp.mPajak || 0,
          grandTotal: resp.mTotalPrice || 0,
          items: Array.isArray(resp.items) ? resp.items : []
        });
      };
      script.src = url;
      // Menangani kegagalan pemuatan atau permintaan.
      script.onerror = function () {
        clearTimeout(timeoutId);
        try {
          document.head.removeChild(script);
        } catch (e) {}
        delete window[cbName];
        resolve({ noPesanan: noPesanan });
      };
      document.head.appendChild(script);
    } catch (err) {
      resolve({ noPesanan: noPesanan });
    }
  });
}

// ============================================================
// Helper: Isi form field dengan orderData
// ============================================================
// Menerapkan pesanan data ke formulir.
function applyOrderDataToForm(orderData) {
  // ringkasan
  safeSetText('ringkasanNoPesanan', orderData.noPesanan || '-');
  safeSetText('ringkasanNama', orderData.namaKonsumen || '-');
  safeSetText('ringkasanSponsor', orderData.namaSponsor || '-');
  const alamatLengkap =
    [
      orderData.alamat,
      orderData.kelurahan,
      orderData.kecamatan,
      orderData.kota,
      orderData.propensi
    ]
      .filter(Boolean)
      .join(', ') || '-';
  safeSetText('ringkasanAlamat', alamatLengkap);
  const produkText =
    orderData.items && orderData.items.length
      ? orderData.items.map((it) => `${it.nama} x${it.qty}`).join(', ')
      : '-';
  safeSetText('ringkasanProduk', produkText);
  const totalItem =
    orderData.items && orderData.items.length ? orderData.items.length : 0;
  safeSetText('ringkasanTotalItem', String(totalItem));
  const grand = parseInt(orderData.grandTotal, 10) || 0;
  safeSetText('ringkasanGrandTotal', formatRupiah(grand));

  // nominal awal (bisa di-overlay nanti bila loadBank sukses)
  document.getElementById('nominal').value = formatRupiah(grand);
}

// ============================================================
// Helper: Load data bank sponsor dari URL_dbEstihtools
// action=getBankBySponsor?namaSponsor=xxx via JSONP
// ============================================================
// Memuat bank data.
function loadBankData(orderData) {
  return new Promise((resolve) => {
    const namaSponsor =
      orderData && orderData.namaSponsor ? String(orderData.namaSponsor).trim() : '';
    try {
      const cbName = 'cb_bank_' + Date.now();
      const script = document.createElement('script');
      const url =
        URL_dbEstihtools +
        '?action=getBankBySponsor' +
        '&namaSponsor=' +
        encodeURIComponent(namaSponsor) +
        '&callback=' +
        cbName;

      const timeoutId = setTimeout(() => {
        try {
          document.head.removeChild(script);
        } catch (e) {}
        delete window[cbName];
        resolve(defaultBankAdmin(orderData));
      }, 5000);

      // Menangani respons JSONP dari layanan yang dipanggil.
      window[cbName] = function (resp) {
        clearTimeout(timeoutId);
        try {
          document.head.removeChild(script);
        } catch (e) {}
        delete window[cbName];
        if (!resp || resp.status === 'error') {
          resolve(defaultBankAdmin(orderData));
          return;
        }
        const banks = Array.isArray(resp.banks) ? resp.banks : [];
        resolve({
          banks: banks,
          namaBank: resp.namaBank || '',
          namaPenerima: resp.namaPenerima || 'HESTY HUSAIN',
          acPenerima: resp.acPenerima || '',
          qrCodeUrl: resp.qrCodeUrl || resp.qr || ''
        });
      };
      script.src = url;
      // Menangani kegagalan pemuatan atau permintaan.
      script.onerror = function () {
        clearTimeout(timeoutId);
        try {
          document.head.removeChild(script);
        } catch (e) {}
        delete window[cbName];
        resolve(defaultBankAdmin(orderData));
      };
      document.head.appendChild(script);
    } catch (err) {
      resolve(defaultBankAdmin(orderData));
    }
  });
}

// Menyusun objek berisi banks, namaBank, namaPenerima, acPenerima.
function defaultBankAdmin(orderData) {
  return {
    banks: [],
    namaBank: '',
    namaPenerima: '',
    acPenerima: '',
    qrCodeUrl: 'images/qris_club_kita.jpeg'
  };
}

// ============================================================
// Helper: Terapkan data bank ke field Nama Penerima / AC
// ============================================================
// Menerapkan bank info.
function applyBankInfo(bankInfo) {
  const bankSelectEl = document.getElementById('namaBank');
  const banks = bankInfo && Array.isArray(bankInfo.banks) ? bankInfo.banks : [];
  if (bankSelectEl) {
    bankSelectEl.innerHTML = '';
    if (banks.length) {
      banks.forEach(/* Menjalankan langkah berikut untuk setiap elemen dalam daftar. */ (b, idx) => {
        const namaBank = String(b.namaBank || '').trim();
        const acPenerima = String(b.acPenerima || '').trim();
        const opt = document.createElement('option');
        opt.value = `${namaBank}|||${acPenerima}`;
        opt.textContent = namaBank;
        bankSelectEl.appendChild(opt);
        if (idx === 0 && opt.value) bankSelectEl.value = opt.value;
      });
    } else if (bankInfo && bankInfo.namaBank) {
      const namaBank = String(bankInfo.namaBank || '').trim();
      const acPenerima = String(bankInfo.acPenerima || '').trim();
      const opt = document.createElement('option');
      opt.value = `${namaBank}|||${acPenerima}`;
      opt.textContent = namaBank;
      bankSelectEl.appendChild(opt);
      bankSelectEl.value = opt.value;
    } else {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = '-';
      bankSelectEl.appendChild(opt);
      bankSelectEl.value = '';
    }
  }

  // Menerapkan terpilih bank.
  const applySelectedBank = () => {
    const namaPenerimaEl = document.getElementById('namaPenerima');
    const acPenerimaEl = document.getElementById('acPenerima');
    if (!namaPenerimaEl || !acPenerimaEl) return;
    if (!bankSelectEl) return;

    const raw = String(bankSelectEl.value || '');
    const [selectedNamaBank, selectedAc] = raw.split('|||');
    const match = banks.find(
      (b) =>
        String(b.namaBank || '').trim() === String(selectedNamaBank || '').trim() &&
        String(b.acPenerima || '').trim() === String(selectedAc || '').trim()
    );
    const namaPenerima = match
      ? String(match.namaPenerima || '')
      : bankInfo && bankInfo.namaPenerima
        ? String(bankInfo.namaPenerima)
        : '';
    const acPenerima = match
      ? String(match.acPenerima || '')
      : bankInfo && bankInfo.acPenerima
        ? String(bankInfo.acPenerima)
        : '';

    namaPenerimaEl.value = namaPenerima;
    acPenerimaEl.value = acPenerima;
  };

  applySelectedBank();
  if (bankSelectEl) bankSelectEl.onchange = applySelectedBank;
  // tampilkan gambar QR
  const img = document.getElementById('qrCodeImg');
  const dlBtn = document.getElementById('btnDownloadQr');
  const qrUrl =
    bankInfo && bankInfo.qrCodeUrl ? bankInfo.qrCodeUrl : 'images/qris_club_kita.jpeg';
  if (img) {
    img.style.display = '';
    img.setAttribute('src', qrUrl);
  }
  if (dlBtn) dlBtn.setAttribute('href', qrUrl);
}

// ============================================================
// Helper: Bind event onchange dropdown Metode
// => Toggle tampilan #qrCodeBox
// ============================================================
// Menghubungkan system bayar toggle.
function bindSystemBayarToggle(bankInfo) {
  const sel = document.getElementById('sistemBayar');
  const box = document.getElementById('qrCodeBox');
  if (!sel || !box) return;

  // Menerapkan data sesuai masukan fungsi.
  function apply() {
    const val = sel.value;
    if (val === 'QR Code') {
      box.style.display = 'block';
      const qrUrl =
        bankInfo && bankInfo.qrCodeUrl
          ? bankInfo.qrCodeUrl
          : 'images/qris_club_kita.jpeg';
      const img = document.getElementById('qrCodeImg');
      const dlBtn = document.getElementById('btnDownloadQr');
      if (img) {
        img.style.display = '';
        img.setAttribute('src', qrUrl);
      }
      if (dlBtn) dlBtn.setAttribute('href', qrUrl);
    } else {
      box.style.display = 'none';
    }
  }
  sel.addEventListener('change', apply);
  apply();
}

// ============================================================
// Util
// ============================================================
// Memperbarui el.textContent saat memproses safe set teks.
function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text != null ? String(text) : '';
}

// Menampilkan angka dalam format rupiah.
function formatRupiah(num) {
  const n = parseInt(num, 10) || 0;
  return 'Rp. ' + n.toLocaleString('id-ID');
}

// Memperbarui msg.innerHTML saat memproses tampil pesan.
function tampilPesan(tipe, pesan) {
  const msg = document.getElementById('formMessage');
  if (!msg) return;
  const alertClass = tipe === 'error' ? 'alert alert-danger' : 'alert alert-success';
  msg.innerHTML = `<div class="${alertClass}">${pesan}</div>`;
}
