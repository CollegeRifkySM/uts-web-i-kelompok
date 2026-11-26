CREATE DATABASE IF NOT EXISTS db_petani_kopi;
USE db_petani_kopi;

CREATE TABLE petani (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  id_petani   VARCHAR(30)  NOT NULL UNIQUE,
  nama        VARCHAR(100) NOT NULL,
  alamat      TEXT,
  luas_lahan  DECIMAL(8,2) DEFAULT 0,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE panen (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  petani_id   INT NOT NULL,
  tanggal     DATE NOT NULL,
  berat_kg    DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (petani_id) REFERENCES petani(id) ON DELETE CASCADE
);

INSERT INTO petani (id_petani, nama, alamat, luas_lahan) VALUES
('PTN001', 'Asep Sunandar', 'Kp. Giri Mekar RT 01/02', 1.50),
('PTN002', 'Ujang Saepudin', 'Kp. Giri Mekar RT 02/02', 0.75),
('PTN003', 'Euis Komariah', 'Kp. Cikadut RT 03/01', 2.00);

INSERT INTO panen (petani_id, tanggal, berat_kg) VALUES
(1, '2026-06-15', 320), (1, '2026-07-15', 410),
(2, '2026-06-20', 150), (2, '2026-07-20', 180),
(3, '2026-06-25', 500), (3, '2026-07-25', 560);
