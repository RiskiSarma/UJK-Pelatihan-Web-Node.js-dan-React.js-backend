# Backend Data Siswa

REST API CRUD Data Siswa (Express.js + MySQL).

## Persiapan
1. Pastikan MySQL hidup (XAMPP / MySQL Server).
2. Salin `.env.example` jadi `.env`, sesuaikan user dan password MySQL.
3. Database dan tabel dibuat otomatis saat server start.
   Alternatif manual: jalankan isi `database.sql` di MySQL.

## Jalankan
npm install
npm start

Server: http://localhost:3000

## Endpoint
| Method | URL                  | Fungsi        |
|--------|----------------------|---------------|
| GET    | /api/siswa           | Semua siswa   |
| GET    | /api/siswa/:kode     | Satu siswa    |
| POST   | /api/siswa           | Tambah siswa  |
| PUT    | /api/siswa/:kode     | Ubah siswa    |
| DELETE | /api/siswa/:kode     | Hapus siswa   |

## Body JSON
{
  "kode_siswa": "S001",
  "nama_siswa": "Budi",
  "alamat_siswa": "Banda Aceh",
  "tanggal_lahir": "2005-04-12",
  "jurusan": "Teknik Informatika"
}
