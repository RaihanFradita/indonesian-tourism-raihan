/* ==========================================================================
   Indonesian Tourism - Transaction Processing Script
   ========================================================================== */

const DATA_WISATA = {
  "bali":       { nama: "Pulau Dewata Bali (Uluwatu & Ubud)", harga: 1200000 },
  "borobudur":  { nama: "Candi Borobudur, Magelang",          harga: 750000 },
  "bromo":      { nama: "Taman Nasional Bromo Tengger",       harga: 950000 },
  "raja-ampat": { nama: "Kepulauan Raja Ampat, Papua",        harga: 3500000 },
  "komodo":     { nama: "Taman Nasional Komodo, NTT",         harga: 2400000 },
  "toba":       { nama: "Danau Toba & Pulau Samosir",         harga: 1100000 }
};

const DATA_HOTEL = {
  "tanpa-hotel":        { nama: "Tanpa Pemesanan Hotel",                      harga: 0 },
  "padma-ubud":         { nama: "Padma Resort Ubud (Bali)",                   harga: 2850000 },
  "plataran-borobudur": { nama: "Plataran Heritage Borobudur (Magelang)",     harga: 1950000 },
  "jiwa-jawa-bromo":    { nama: "Jiwa Jawa Resort Bromo (Probolinggo)",       harga: 1450000 },
  "ayana-komodo":       { nama: "AYANA Komodo Waecicu Beach (Labuan Bajo)",   harga: 3400000 },
  "marianna-toba":      { nama: "Marianna Resort & Convention (Danau Toba)",  harga: 1350000 },
  "meridian-raja-ampat":{ nama: "Meridian Adventure Dive Resort (Raja Ampat)",harga: 2200000 }
};

const HARGA_PEMANDU_PER_HARI = 350000;
const TARIF_PAJAK = 0.11; // PPN 11%
const STORAGE_KEY = "indonesian_tourism_transactions";

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function isiOtomatisDariUrl() {
  const params = new URLSearchParams(window.location.search);
  const wisataParam = params.get("wisata");
  const hotelParam = params.get("hotel");

  const wisataSelect = document.getElementById("wisata");
  const hotelSelect = document.getElementById("hotel");

  if (wisataParam && DATA_WISATA[wisataParam] && wisataSelect) {
    wisataSelect.value = wisataParam;
  }
  if (hotelParam && DATA_HOTEL[hotelParam] && hotelSelect) {
    hotelSelect.value = hotelParam;
  }
}

/**
 * Menghitung rincian biaya transaksi wisata + hotel + pemandu + diskon + pajak.
 */
function hitungTotalTransaksi() {
  const wisataKey = document.getElementById("wisata").value;
  const hotelKey = document.getElementById("hotel").value;
  const jumlahWisatawan = Math.max(1, parseInt(document.getElementById("jumlahWisatawan").value, 10) || 1);
  const jumlahMalam = Math.max(1, parseInt(document.getElementById("jumlahMalam").value, 10) || 1);
  const pakaiPemandu = document.getElementById("pemandu").checked;

  const wisataObj = DATA_WISATA[wisataKey];
  const hotelObj = DATA_HOTEL[hotelKey];

  const biayaWisata = wisataObj.harga * jumlahWisatawan;
  const biayaHotel = hotelObj.harga * jumlahMalam;
  const biayaPemandu = pakaiPemandu ? HARGA_PEMANDU_PER_HARI * jumlahMalam : 0;

  const subtotal = biayaWisata + biayaHotel + biayaPemandu;
  // Diskon rombongan 10% jika wisatawan >= 5 orang
  const diskon = jumlahWisatawan >= 5 ? Math.round(subtotal * 0.10) : 0;
  const setelahDiskon = subtotal - diskon;
  const pajak = Math.round(setelahDiskon * TARIF_PAJAK);
  const totalAkhir = setelahDiskon + pajak;

  // Perbarui ringkasan biaya secara langsung
  document.getElementById("sumWisata").textContent = formatRupiah(biayaWisata);
  document.getElementById("sumHotel").textContent = formatRupiah(biayaHotel);
  document.getElementById("sumPemandu").textContent = formatRupiah(biayaPemandu);
  document.getElementById("sumDiskon").textContent = "-" + formatRupiah(diskon);
  document.getElementById("sumPajak").textContent = formatRupiah(pajak);
  document.getElementById("sumTotal").textContent = formatRupiah(totalAkhir);

  return {
    wisataNama: wisataObj.nama,
    hotelNama: hotelObj.nama,
    jumlahWisatawan,
    jumlahMalam,
    pakaiPemandu,
    biayaWisata,
    biayaHotel,
    biayaPemandu,
    diskon,
    pajak,
    totalAkhir
  };
}

/**
 * Memproses form transaksi wisatawan, memvalidasi input, menyimpan ke riwayat, dan menampilkan struk.
 */
function prosesTransaksi(event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const kewarganegaraan = document.getElementById("kewarganegaraan").value.trim();
  const tanggal = document.getElementById("tanggal").value;
  const metode = document.getElementById("metodePembayaran").value;
  const catatan = document.getElementById("catatan").value.trim();
  const alertBox = document.getElementById("formAlert");

  if (!nama || !email || !telepon || !tanggal) {
    alertBox.className = "alert alert-error";
    alertBox.textContent = "Harap lengkapi seluruh data wajib (Nama, Email, Telepon, dan Tanggal Kunjungan).";
    alertBox.style.display = "block";
    return;
  }

  const rincian = hitungTotalTransaksi();
  const kodeTransaksi = "IDTOUR-" + Date.now().toString().slice(-6);
  const waktuTransaksi = new Date().toLocaleString("id-ID");

  const dataTransaksi = {
    kodeTransaksi,
    waktuTransaksi,
    nama,
    email,
    telepon,
    kewarganegaraan: kewarganegaraan || "Indonesia",
    tanggal,
    metode,
    catatan: catatan || "-",
    ...rincian
  };

  simpanTransaksi(dataTransaksi);
  tampilkanStruk(dataTransaksi);
  muatRiwayatTransaksi();

  alertBox.className = "alert alert-success";
  alertBox.textContent = "Transaksi berhasil diproses! Kode booking Anda: " + kodeTransaksi;
  alertBox.style.display = "block";
}

function tampilkanStruk(trx) {
  const container = document.getElementById("receiptContainer");
  container.innerHTML = `
    <div class="receipt-box">
      <h3>Bukti Transaksi Resmi</h3>
      <p style="font-size:0.9rem;color:#64748b;margin-bottom:14px;">
        Kode Booking: <strong>${trx.kodeTransaksi}</strong> • ${trx.waktuTransaksi}
      </p>
      <div class="summary-row"><span>Nama Pemesan</span><strong>${trx.nama} (${trx.kewarganegaraan})</strong></div>
      <div class="summary-row"><span>Kontak</span><span>${trx.email} / ${trx.telepon}</span></div>
      <div class="summary-row"><span>Tanggal Kunjungan</span><span>${trx.tanggal}</span></div>
      <div class="summary-row"><span>Destinasi Wisata</span><span>${trx.wisataNama} (${trx.jumlahWisatawan} org)</span></div>
      <div class="summary-row"><span>Akomodasi Hotel</span><span>${trx.hotelNama} (${trx.jumlahMalam} mlm)</span></div>
      <div class="summary-row"><span>Pemandu Lokal</span><span>${trx.pakaiPemandu ? "Ya (" + formatRupiah(trx.biayaPemandu) + ")" : "Tidak"}</span></div>
      <div class="summary-row"><span>Metode Pembayaran</span><span>${trx.metode}</span></div>
      <div class="summary-row"><span>Diskon Rombongan</span><span>-${formatRupiah(trx.diskon)}</span></div>
      <div class="summary-row"><span>PPN (11%)</span><span>${formatRupiah(trx.pajak)}</span></div>
      <div class="summary-row total"><span>Total Dibayar</span><span>${formatRupiah(trx.totalAkhir)}</span></div>
      <div class="no-print" style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-green" onclick="window.print()">Cetak Bukti Transaksi</button>
      </div>
    </div>
  `;
}

function simpanTransaksi(data) {
  const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  list.unshift(data);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 10)));
}

function muatRiwayatTransaksi() {
  const listEl = document.getElementById("historyList");
  if (!listEl) return;

  const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (!list.length) {
    listEl.innerHTML = `<p style="color:#64748b;font-size:0.92rem;">Belum ada riwayat transaksi tersimpan.</p>`;
    return;
  }

  listEl.innerHTML = list.map(function (item) {
    return `
      <div class="history-item">
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
          <strong>${item.kodeTransaksi} — ${item.nama}</strong>
          <strong style="color:#0f5132;">${formatRupiah(item.totalAkhir)}</strong>
        </div>
        <div style="font-size:0.86rem;color:#64748b;">
          ${item.wisataNama} • ${item.jumlahWisatawan} wisatawan • ${item.jumlahMalam} malam (${item.tanggal})
        </div>
      </div>
    `;
  }).join("");
}

function hapusRiwayatTransaksi() {
  localStorage.removeItem(STORAGE_KEY);
  muatRiwayatTransaksi();
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("transactionForm");
  if (!form) return;

  // Set tanggal minimal hari ini
  const tanggalInput = document.getElementById("tanggal");
  if (tanggalInput) {
    const today = new Date().toISOString().split("T")[0];
    tanggalInput.min = today;
    tanggalInput.value = today;
  }

  isiOtomatisDariUrl();
  hitungTotalTransaksi();
  muatRiwayatTransaksi();

  ["wisata", "hotel", "jumlahWisatawan", "jumlahMalam", "pemandu"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("change", hitungTotalTransaksi);
      el.addEventListener("input", hitungTotalTransaksi);
    }
  });

  form.addEventListener("submit", prosesTransaksi);

  const clearBtn = document.getElementById("clearHistoryBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", hapusRiwayatTransaksi);
  }
});
