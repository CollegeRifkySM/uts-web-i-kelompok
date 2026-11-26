<?php
header('Content-Type: application/json');
require __DIR__ . '/koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];
$input  = json_decode(file_get_contents('php://input'), true) ?? [];

switch ($method) {
    case 'GET':
        // TODO (B4d): SELECT, filter nama LIKE ?cari, ORDER BY id
        respon(['status' => true, 'data' => []]);

    case 'POST':
        // TODO (B4a-c): validasi nama & id_petani, cek duplikat id_petani, INSERT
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
