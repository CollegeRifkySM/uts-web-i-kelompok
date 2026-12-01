const API_URL = 'backend/petani.php';

const form = document.getElementById('formPetani');
const tbody = document.getElementById('tbodyPetani');
const inputCari = document.getElementById('inputCari');
const pesan = document.getElementById('pesan');

let dataPetani = [];
let chartLahanInstance = null;
let chartPanenInstance = null;

function tampilkanPesan(teks, tipe = 'sukses') {
  if (!pesan) return;
  pesan.textContent = teks;
  pesan.className = `pesan ${tipe}`;
  setTimeout(() => (pesan.className = 'pesan'), 3000);
}

function buatTombolAksi(teks, warnaBg, onClick) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = teks;
  btn.style.background = warnaBg;
  btn.style.color = 'var(--krem)';
  btn.style.border = 'none';
  btn.style.padding = '6px 10px';
  btn.style.borderRadius = '6px';
  btn.style.fontSize = '12px';
  btn.style.fontWeight = '600';
  btn.style.cursor = 'pointer';
  btn.addEventListener('click', onClick);
  return btn;
}

function renderTabel(data) {
  if (!tbody) return;
  tbody.textContent = '';

  const theadRow = document.querySelector('#tabelPetani thead tr');
  if (theadRow && !theadRow.querySelector('th[data-aksi]')) {
    const thAksi = document.createElement('th');
    thAksi.dataset.aksi = 'true';
    thAksi.textContent = 'Aksi';
    theadRow.appendChild(thAksi);
  }

  if (data.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = theadRow ? theadRow.children.length : 6;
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

    const tdAksi = document.createElement('td');
    const wrapAksi = document.createElement('div');
    wrapAksi.style.display = 'flex';
    wrapAksi.style.gap = '6px';
    wrapAksi.appendChild(buatTombolAksi('Edit', 'var(--cokelat)', () => editData(petani)));
    wrapAksi.appendChild(buatTombolAksi('Hapus', 'var(--gagal)', () => hapusData(petani.id, petani.nama)));
    tdAksi.appendChild(wrapAksi);
    tr.appendChild(tdAksi);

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
      initGrafik();
    } else {
      tampilkanPesan(hasil.pesan, 'gagal');
    }
  } catch (err) {
    tampilkanPesan('Tidak dapat terhubung ke server', 'gagal');
  }
}

async function kirimPerubahan(url, opsi) {
  try {
    const res = await fetch(url, opsi);
    const hasil = await res.json();

    if (hasil.status) {
      tampilkanPesan(hasil.pesan, 'sukses');
      muatData(inputCari ? inputCari.value.trim() : '');
      if (typeof initGrafik === 'function') initGrafik();
    } else {
      tampilkanPesan(hasil.pesan, 'gagal');
    }
  } catch (err) {
    tampilkanPesan('Tidak dapat terhubung ke server', 'gagal');
  }
}

async function editData(petani) {
  const namaBaru = prompt('Edit Nama Petani:', petani.nama ?? '');
  if (namaBaru === null) return;

  const idPetaniBaru = prompt('Edit NIK / ID Petani:', petani.id_petani ?? '');
  if (idPetaniBaru === null) return;

  const alamatBaru = prompt('Edit Alamat:', petani.alamat ?? '');
  if (alamatBaru === null) return;

  const luasLahanBaru = prompt('Edit Luas Lahan (hektare):', String(petani.luas_lahan ?? 0));
  if (luasLahanBaru === null) return;

  const nama = namaBaru.trim();
  const idPetani = idPetaniBaru.trim();
  const alamat = alamatBaru.trim();
  const luasTeks = luasLahanBaru.trim();
  const luasAngka = luasTeks === '' ? 0 : Number(luasTeks);

  if (!validasi(nama, idPetani)) return;
  if (Number.isNaN(luasAngka) || luasAngka < 0) {
    tampilkanPesan('Luas lahan harus berupa angka minimal 0', 'gagal');
    return;
  }

  await kirimPerubahan(API_URL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: petani.id,
      id_petani: idPetani,
      nama: nama,
      alamat: alamat,
      luas_lahan: luasAngka,
    }),
  });
}

async function hapusData(id, nama) {
  if (!confirm(`Yakin ingin menghapus data petani "${nama}"?`)) return;

  await kirimPerubahan(`${API_URL}?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

function cariData() {
  if (!inputCari) return;
  muatData(inputCari.value.trim());
}

async function initGrafik() {
  const canvasLahan = document.getElementById("grafikLahan");
  const canvasPanen = document.getElementById("grafikPanen");
  if (!canvasLahan || !canvasPanen || typeof Chart === "undefined") return;

  let data;
  try {
    const res = await fetch("backend/grafik.php");
    if (!res.ok) return;
    data = await res.json();
    if (!data || !data.status) return;
  } catch (err) {
    console.error("Gagal memuat data grafik:", err);
    return;
  }

  const dataLahan = Array.isArray(data.lahan) ? data.lahan : [];
  const dataPanen = Array.isArray(data.panen) ? data.panen : [];

  // Warna sesuai tema (hijau & cokelat)
  const hijau = "#2f5d3a";
  const cokelat = "#6f4e37";

  if (chartLahanInstance) {
    chartLahanInstance.destroy();
  }
  // Data luas lahan per petani (hektare)
  chartLahanInstance = new Chart(canvasLahan, {
    type: "bar",
    data: {
      labels: dataLahan.map((item) => item.nama),
      datasets: [
        {
          label: "Luas Lahan (ha)",
          data: dataLahan.map((item) => Number(item.luas_lahan)),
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

  if (chartPanenInstance) {
    chartPanenInstance.destroy();
  }
  // Data hasil panen kopi per bulan (kg)
  chartPanenInstance = new Chart(canvasPanen, {
    type: "line",
    data: {
      labels: dataPanen.map((item) => item.bulan),
      datasets: [
        {
          label: "Hasil Panen (kg)",
          data: dataPanen.map((item) => Number(item.total_kg)),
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

document.addEventListener('DOMContentLoaded', () => {
  muatData();
  initGrafik();
});
