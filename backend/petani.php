<?php
header('Content-Type: application/json');
require __DIR__ . '/koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];
$input  = json_decode(file_get_contents('php://input'), true) ?? [];

switch ($method) {
    case 'GET':
        $cari = trim($_GET['cari'] ?? '');
        if ($cari !== '') {
            $stmt = $pdo->prepare('SELECT id, id_petani, nama, alamat, luas_lahan FROM petani WHERE nama LIKE ? ORDER BY id');
            $stmt->execute(['%' . $cari . '%']);
        } else {
            $stmt = $pdo->prepare('SELECT id, id_petani, nama, alamat, luas_lahan FROM petani ORDER BY id');
            $stmt->execute();
        }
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
        $id        = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);
        $idPetani  = trim((string) ($input['id_petani'] ?? ''));
        $nama      = trim((string) ($input['nama'] ?? ''));
        $alamat    = trim((string) ($input['alamat'] ?? ''));
        $luasLahan = $input['luas_lahan'] ?? 0;

        if (!$id || $id <= 0) {
            respon(['status' => false, 'pesan' => 'ID data petani tidak valid'], 422);
        }
        if ($nama === '' || $idPetani === '') {
            respon(['status' => false, 'pesan' => 'Nama dan ID petani wajib diisi'], 422);
        }
        if (!is_numeric($luasLahan) || $luasLahan < 0) {
            respon(['status' => false, 'pesan' => 'Luas lahan harus berupa angka minimal 0'], 422);
        }

        $ada = $pdo->prepare('SELECT COUNT(*) FROM petani WHERE id = ?');
        $ada->execute([$id]);
        if ((int) $ada->fetchColumn() === 0) {
            respon(['status' => false, 'pesan' => 'Data petani tidak ditemukan'], 404);
        }

        $cek = $pdo->prepare('SELECT COUNT(*) FROM petani WHERE id_petani = ? AND id != ?');
        $cek->execute([$idPetani, $id]);
        if ((int) $cek->fetchColumn() > 0) {
            respon(['status' => false, 'pesan' => 'ID petani sudah terdaftar'], 409);
        }

        $stmt = $pdo->prepare('UPDATE petani SET id_petani = ?, nama = ?, alamat = ?, luas_lahan = ? WHERE id = ?');
        $stmt->execute([$idPetani, $nama, $alamat, $luasLahan, $id]);
        respon(['status' => true, 'pesan' => 'Data berhasil diperbarui']);

    case 'DELETE':
        $rawId = $_GET['id'] ?? ($input['id'] ?? null);
        $id    = filter_var($rawId, FILTER_VALIDATE_INT);

        if (!$id || $id <= 0) {
            respon(['status' => false, 'pesan' => 'ID data petani tidak valid'], 422);
        }

        $stmt = $pdo->prepare('DELETE FROM petani WHERE id = ?');
        $stmt->execute([$id]);
        if ($stmt->rowCount() === 0) {
            respon(['status' => false, 'pesan' => 'Data petani tidak ditemukan'], 404);
        }
        respon(['status' => true, 'pesan' => 'Data berhasil dihapus']);

    default:
        respon(['status' => false, 'pesan' => 'Method tidak didukung'], 405);
}
