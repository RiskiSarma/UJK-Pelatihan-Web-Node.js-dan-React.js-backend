const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { initDB, getPool } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const KOLOM = "kode_siswa, nama_siswa, alamat_siswa, tanggal_lahir, jurusan";

function validasi(body) {
  const field = [
    "kode_siswa",
    "nama_siswa",
    "alamat_siswa",
    "tanggal_lahir",
    "jurusan",
  ];
  return field.filter((f) => !body[f] || String(body[f]).trim() === "");
}

function tangani(res, err) {
  console.error(err);
  res.status(500).json({ message: "Terjadi kesalahan pada server" });
}

// ---------- routes ----------
app.get("/", (req, res) => {
  res.json({ message: "API Data Siswa berjalan" });
});

// READ semua
app.get("/api/siswa", async (req, res) => {
  try {
    const [rows] = await getPool().query(
      `SELECT ${KOLOM} FROM siswa ORDER BY created_at ASC, kode_siswa ASC`
    );
    res.json(rows);
  } catch (err) {
    tangani(res, err);
  }
});

// READ satu
app.get("/api/siswa/:kode", async (req, res) => {
  try {
    const [rows] = await getPool().query(
      `SELECT ${KOLOM} FROM siswa WHERE kode_siswa = ?`,
      [req.params.kode]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    }
    res.json(rows[0]);
  } catch (err) {
    tangani(res, err);
  }
});

// CREATE
app.post("/api/siswa", async (req, res) => {
  const kosong = validasi(req.body);
  if (kosong.length) {
    return res
      .status(400)
      .json({ message: "Field wajib diisi: " + kosong.join(", ") });
  }

  const { kode_siswa, nama_siswa, alamat_siswa, tanggal_lahir, jurusan } =
    req.body;

  try {
    await getPool().query(
      `INSERT INTO siswa (${KOLOM}) VALUES (?, ?, ?, ?, ?)`,
      [kode_siswa, nama_siswa, alamat_siswa, tanggal_lahir, jurusan]
    );
    res
      .status(201)
      .json({ kode_siswa, nama_siswa, alamat_siswa, tanggal_lahir, jurusan });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Kode siswa sudah dipakai" });
    }
    tangani(res, err);
  }
});

// UPDATE
app.put("/api/siswa/:kode", async (req, res) => {
  const kosong = validasi({ ...req.body, kode_siswa: req.params.kode });
  if (kosong.length) {
    return res
      .status(400)
      .json({ message: "Field wajib diisi: " + kosong.join(", ") });
  }

  const { nama_siswa, alamat_siswa, tanggal_lahir, jurusan } = req.body;

  try {
    const [hasil] = await getPool().query(
      `UPDATE siswa
       SET nama_siswa = ?, alamat_siswa = ?, tanggal_lahir = ?, jurusan = ?
       WHERE kode_siswa = ?`,
      [nama_siswa, alamat_siswa, tanggal_lahir, jurusan, req.params.kode]
    );
    if (hasil.affectedRows === 0) {
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    }
    res.json({
      kode_siswa: req.params.kode,
      nama_siswa,
      alamat_siswa,
      tanggal_lahir,
      jurusan,
    });
  } catch (err) {
    tangani(res, err);
  }
});

// DELETE
app.delete("/api/siswa/:kode", async (req, res) => {
  try {
    const [hasil] = await getPool().query(
      "DELETE FROM siswa WHERE kode_siswa = ?",
      [req.params.kode]
    );
    if (hasil.affectedRows === 0) {
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    }
    res.json({ message: "Siswa berhasil dihapus" });
  } catch (err) {
    tangani(res, err);
  }
});

// ---------- start ----------
initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server jalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Gagal konek ke MySQL:", err.message);
    console.error("Pastikan MySQL hidup dan isi file .env sudah benar.");
    process.exit(1);
  });
