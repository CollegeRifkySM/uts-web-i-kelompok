const API_URL = 'backend/petani.php';

const form = document.getElementById('formPetani');
const tbody = document.getElementById('tbodyPetani');
const inputCari = document.getElementById('inputCari');
const pesan = document.getElementById('pesan');

let dataPetani = [];

function tampilkanPesan(teks, tipe = 'sukses') {
  if (!pesan) return;
  pesan.textContent = teks;
  pesan.className = `pesan ${tipe}`;
  setTimeout(() => (pesan.className = 'pesan'), 3000);
}

function renderTabel(data) {
  if (!tbody) return;
  tbody.textContent = '';

  if (data.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.textContent = 'Belum ada data';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  data.forEach((petani, index) => {
    const tr = document.createElement('tr');
    const isi = [index + 1, petani.id_petani, petani.nama, petani.alamat, petani.luas_lahan];
    isi.forEach((nilai) => {
      const td = document.createElement('td');
      td.textContent = nilai ?? '';
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

function validasi(nama, idPetani) {
  if (nama === '' || idPetani === '') {
    tampilkanPesan('Nama dan ID petani tidak boleh kosong', 'gagal');
    return false;
  }
  return true;
}

async function muatData(cari = '') {
  try {
    const res = await fetch(`${API_URL}?cari=${encodeURIComponent(cari)}`);
    const hasil = await res.json();
    dataPetani = hasil.status ? hasil.data : [];
  } catch (err) {
    dataPetani = [];
    tampilkanPesan('Gagal memuat data dari server', 'gagal');
  }
  renderTabel(dataPetani);
}

function ambilNilai(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

async function simpanData(event) {
  event.preventDefault();

  const nama = ambilNilai('namaPetani');
  const idPetani = ambilNilai('idPetani');
  const alamat = ambilNilai('alamat');
  const luasLahan = ambilNilai('luasLahan');

  if (!validasi(nama, idPetani)) return;

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id_petani: idPetani,
        nama: nama,
        alamat: alamat,
        luas_lahan: luasLahan === '' ? 0 : Number(luasLahan),
      }),
    });
    const hasil = await res.json();

    if (hasil.status) {
      tampilkanPesan(hasil.pesan, 'sukses');
      form.reset();
      muatData();
    } else {
      tampilkanPesan(hasil.pesan, 'gagal');
    }
  } catch (err) {
    tampilkanPesan('Tidak dapat terhubung ke server', 'gagal');
  }
}

function cariData() {
  // TODO (B3d): filter berdasarkan nama (bisa lokal dari dataPetani atau panggil muatData)
}

function initGrafik() {
  const canvasLahan = document.getElementById("grafikLahan");
  const canvasPanen = document.getElementById("grafikPanen");
  if (!canvasLahan || !canvasPanen) return;

  // Warna sesuai tema (hijau & cokelat)
  const hijau = "#2f5d3a";
  const cokelat = "#6f4e37";

  // Data dummy: luas lahan per petani (hektare)
  new Chart(canvasLahan, {
    type: "bar",
    data: {
      labels: ["Pak Asep", "Bu Entin", "Pak Dedi", "Bu Siti", "Pak Ujang"],
      datasets: [
        {
          label: "Luas Lahan (ha)",
          data: [1.5, 2.0, 0.8, 1.2, 2.5],
          backgroundColor: hijau,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } },
    },
  });

  // Data dummy: hasil panen kopi per bulan (kg)
  new Chart(canvasPanen, {
    type: "line",
    data: {
      labels: ["Mei", "Jun", "Jul", "Agu", "Sep", "Okt"],
      datasets: [
        {
          label: "Hasil Panen (kg)",
          data: [120, 250, 400, 380, 300, 180],
          borderColor: cokelat,
          backgroundColor: cokelat,
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } },
    },
  });
}

if (form) form.addEventListener('submit', simpanData);
if (inputCari) inputCari.addEventListener('input', cariData);

muatData();
initGrafik();
