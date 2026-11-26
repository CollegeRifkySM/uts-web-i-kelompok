# UTS Pemrograman Web 1 – Sistem Informasi Petani Kopi Giri Mekar

## Cara menjalankan

1. Copy folder `uts-petani-kopi` ke `C:\xampp\htdocs\`.
2. Nyalakan Apache dan MySQL di XAMPP.
3. Buka `http://localhost/phpmyadmin` → tab SQL → jalankan isi `backend/database.sql`.
4. Buka `http://localhost/uts-petani-kopi/`.

Kalau cuma ngerjain HTML/CSS, cukup pakai Live Server di VS Code.

## Pembagian

| File | Bagian | Soal |
| --- | --- | --- |
| `index.html` | Fitri | B1 |
| `style.css` | Alinda (B2 a–c), Syifa (B2 d–e) | B2 |
| `script.js` | JS | B3 |
| `backend/` | Database | B4 |

Cari tulisan `TODO` di tiap file.

## Kontrak `id` (JANGAN diganti tanpa bilang tim)

| id | Elemen |
| --- | --- |
| `beranda`, `data-petani`, `data-panen`, `kontak` | section tujuan menu |
| `formPetani` | form |
| `namaPetani`, `idPetani`, `alamat`, `luasLahan` | input form |
| `btnSimpan` | tombol Simpan |
| `pesan` | kotak pesan berhasil/gagal |
| `inputCari` | input pencarian |
| `tabelPetani`, `tbodyPetani` | tabel dan isinya |
| `grafikLahan`, `grafikPanen` | canvas grafik |

Class siap pakai: `.container`, `.kartu`, `.konten`, `.tabel-wrap`, `.grafik-box`, `.pesan.sukses`, `.pesan.gagal`.

## API (`backend/petani.php`)

| Method | URL | Body | Respon |
| --- | --- | --- | --- |
| GET | `?cari=asep` | – | `{ status, data: [ {id, id_petani, nama, alamat, luas_lahan} ] }` |
| POST | – | `{ id_petani, nama, alamat, luas_lahan }` | `{ status, pesan }` |
| PUT | – | `{ id, ... }` | `{ status, pesan }` |
| DELETE | `?id=1` | – | `{ status, pesan }` |

## Pengumpulan

Zip dengan nama `Kelas_NIM_Nama_UTS` (html, css, javascript, database).
