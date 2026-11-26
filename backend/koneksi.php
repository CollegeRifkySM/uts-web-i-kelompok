<?php
$host = 'localhost';
$db   = 'db_petani_kopi';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['status' => false, 'pesan' => 'Koneksi database gagal']);
    exit;
}

function respon($data, int $kode = 200): void
{
    http_response_code($kode);
    echo json_encode($data);
    exit;
}
