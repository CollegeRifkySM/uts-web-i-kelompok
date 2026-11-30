<?php
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/koneksi.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respon(['status' => false, 'pesan' => 'Method tidak didukung'], 405);
}

try {
    // Query 1: Data luas lahan per petani (untuk grafikLahan)
    $stmtLahan = $pdo->prepare('SELECT nama, luas_lahan FROM petani ORDER BY id ASC');
    $stmtLahan->execute();
    $dataLahan = array_map(static function (array $row): array {
        return [
            'nama' => $row['nama'],
            'luas_lahan' => (float) $row['luas_lahan'],
        ];
    }, $stmtLahan->fetchAll());

    // Query 2: Total hasil panen per bulan (untuk grafikPanen)
    $stmtPanen = $pdo->prepare(
        "SELECT DATE_FORMAT(tanggal, '%Y-%m') AS bulan, SUM(berat_kg) AS total_kg
         FROM panen
         GROUP BY bulan
         ORDER BY bulan ASC"
    );
    $stmtPanen->execute();
    $dataPanen = array_map(static function (array $row): array {
        return [
            'bulan' => $row['bulan'],
            'total_kg' => (float) $row['total_kg'],
        ];
    }, $stmtPanen->fetchAll());

    respon([
        'status' => true,
        'lahan' => $dataLahan,
        'panen' => $dataPanen,
    ]);
} catch (PDOException $e) {
    respon(['status' => false, 'pesan' => 'Gagal mengambil data grafik'], 500);
}
