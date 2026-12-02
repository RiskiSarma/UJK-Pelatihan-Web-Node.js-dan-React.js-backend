const mysql = require("mysql2/promise");
require("dotenv").config();

const config = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
};
const DB_NAME = process.env.DB_NAME || "db_siswa";

let pool;

// Buat database + tabel otomatis kalau belum ada, lalu buat pool koneksi
async function initDB() {
  const conn = await mysql.createConnection(config);
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await conn.end();

  pool = mysql.createPool({
    ...config,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: true, // DATE dikembalikan sebagai "YYYY-MM-DD"
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS siswa (
      kode_siswa    VARCHAR(20)  NOT NULL PRIMARY KEY,
      nama_siswa    VARCHAR(100) NOT NULL,
      alamat_siswa  TEXT         NOT NULL,
      tanggal_lahir DATE         NOT NULL,
      jurusan       VARCHAR(100) NOT NULL,
      created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  return pool;
}

function getPool() {
  return pool;
}

module.exports = { initDB, getPool };
