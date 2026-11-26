const API_URL = 'backend/petani.php';

const form = document.getElementById('formPetani');
const tbody = document.getElementById('tbodyPetani');
const inputCari = document.getElementById('inputCari');
const pesan = document.getElementById('pesan');

let dataPetani = [];

function tampilkanPesan(teks, tipe = 'sukses') {
  pesan.textContent = teks;
  pesan.className = `pesan ${tipe}`;
  setTimeout(() => (pesan.className = 'pesan'), 3000);
}

function renderTabel(data) {
  // TODO (B3b): isi tbody dari array data
}

function validasi(nama, idPetani) {
  // TODO (B3a): nama dan ID tidak boleh kosong, return true/false
}

async function muatData(cari = '') {
  // TODO (B4d): GET `${API_URL}?cari=...`, simpan ke dataPetani, renderTabel
}

async function simpanData(event) {
  event.preventDefault();
  // TODO (B3a-c, B4a-c): ambil nilai input, validasi, POST ke API, tampilkanPesan, muatData, form.reset
}

function cariData() {
  // TODO (B3d): filter berdasarkan nama (bisa lokal dari dataPetani atau panggil muatData)
}

function initGrafik() {
  // TODO Syifa (B2e): new Chart untuk #grafikLahan dan #grafikPanen
}

if (form) form.addEventListener('submit', simpanData);
if (inputCari) inputCari.addEventListener('input', cariData);

muatData();
initGrafik();
