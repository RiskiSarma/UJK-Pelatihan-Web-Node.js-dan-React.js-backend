CREATE DATABASE IF NOT EXISTS db_siswa;
USE db_siswa;

CREATE TABLE IF NOT EXISTS siswa (
  kode_siswa    VARCHAR(20)  NOT NULL PRIMARY KEY,
  nama_siswa    VARCHAR(100) NOT NULL,
  alamat_siswa  TEXT         NOT NULL,
  tanggal_lahir DATE         NOT NULL,
  jurusan       VARCHAR(100) NOT NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);
