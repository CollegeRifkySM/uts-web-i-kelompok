<?php
header('Content-Type: application/json');
require __DIR__ . '/koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];
$input  = json_decode(file_get_contents('php://input'), true) ?? [];

switch ($method) {
    case 'GET':
        $cari = trim($_GET['cari'] ?? '');
        // TODO Muha (B4d): filter nama LIKE $cari
        $stmt = $pdo->prepare('SELECT id, id_petani, nama, alamat, luas_lahan FROM petani ORDER BY id');
        $stmt->execute();
        respon(['status' => true, 'data' => $stmt->fetchAll()]);

    case 'POST':
        $idPetani  = trim($input['id_petani'] ?? '');
        $nama      = trim($input['nama'] ?? '');
        $alamat    = trim($input['alamat'] ?? '');
        $luasLahan = $input['luas_lahan'] ?? 0;

        if ($nama === '' || $idPetani === '') {
            respon(['status' => false, 'pesan' => 'Nama dan ID petani wajib diisi'], 422);
        }
        if (!is_numeric($luasLahan) || $luasLahan < 0) {
            respon(['status' => false, 'pesan' => 'Luas lahan harus berupa angka minimal 0'], 422);
        }

        $cek = $pdo->prepare('SELECT COUNT(*) FROM petani WHERE id_petani = ?');
        $cek->execute([$idPetani]);
        if ($cek->fetchColumn() > 0) {
            respon(['status' => false, 'pesan' => 'ID petani sudah terdaftar'], 409);
        }

        $stmt = $pdo->prepare('INSERT INTO petani (id_petani, nama, alamat, luas_lahan) VALUES (?, ?, ?, ?)');
        $stmt->execute([$idPetani, $nama, $alamat, $luasLahan]);
        respon(['status' => true, 'pesan' => 'Data berhasil ditambahkan'], 201);

    case 'PUT':
        // TODO: UPDATE berdasarkan id
        respon(['status' => false, 'pesan' => 'Belum diimplementasi'], 501);

    case 'DELETE':
        // TODO: DELETE berdasarkan ?id
        respon(['status' => false, 'pesan' => 'Belum diimplementasi'], 501);

    default:
        respon(['status' => false, 'pesan' => 'Method tidak didukung'], 405);
}
