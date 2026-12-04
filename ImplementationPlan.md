# Implementation Plan: Harianku Task Tracker

## 1. Tujuan
Membuat aplikasi sederhana untuk mencatat dan mengelola kegiatan harian sebagai alternatif dari daftar tugas manual.

## 2. Teknologi
- React + Vite
- TypeScript
- Shadcn UI
- Lucide Icons
- `localStorage` untuk menyimpan data di browser
- Tanpa backend dan database eksternal

## 3. Tahapan Implementasi

### Tahap 1 — Persiapan Project
- Buat project React dengan Vite dan TypeScript.
- Konfigurasikan Tailwind CSS dan Shadcn UI.
- Siapkan Lucide Icons.
- Gunakan skill `frontend-design` dan `web-design-guidelines` dari skills.sh sebagai referensi desain.
- Gunakan warna : B3DEC1 , E5FCF5, teks hitam : 0A2E36

### Tahap 2 — UI Dasar
- Buat layout utama aplikasi Harianku.
- Tampilkan judul aplikasi dan daftar kegiatan.
- Buat tombol **Tambah Kegiatan** dengan ikon plus.
- Siapkan form untuk judul, deskripsi opsional, dan prioritas kegiatan.

### Tahap 3 — Fitur MVP
- **Tambah:** pengguna dapat menambahkan kegiatan dengan judul wajib dan deskripsi opsional.
- **Lihat:** tampilkan seluruh kegiatan yang tersimpan.
- **Edit:** pengguna dapat mengubah informasi kegiatan.
- **Hapus:** pengguna dapat menghapus kegiatan.
- **Prioritas:** pengguna dapat menentukan prioritas untuk setiap kegiatan.

### Tahap 4 — Penyimpanan Data
- Simpan daftar kegiatan ke `localStorage`.
- Muat kembali data dari `localStorage` saat aplikasi dibuka.
- Perbarui penyimpanan setiap kali daftar kegiatan berubah.

### Tahap 5 — Pengujian dan Finalisasi
- Pastikan tambah, lihat, edit, dan hapus berjalan dengan baik.
- Pastikan judul kegiatan wajib diisi.
- Pastikan deskripsi boleh dikosongkan.
- Pastikan prioritas dapat dipilih dan ditampilkan.
- Uji persistensi data setelah halaman di-refresh.
- Periksa tampilan pada ukuran desktop dan mobile.

## 4. Struktur Data

```ts
type Task = {
  id: string;
  title: string;
  description?: string;
  priority: string;
};
```

## 5. Batasan MVP
- Aplikasi berjalan sepenuhnya di browser.
- Data disimpan secara lokal menggunakan `localStorage`.
- Tidak ada autentikasi, backend, atau database eksternal.
- Fokus pada pengelolaan daftar kegiatan: tambah, lihat, edit, hapus, dan prioritas.

## 6. Kriteria Selesai
Aplikasi dianggap selesai ketika pengguna dapat menambahkan kegiatan, melihat daftar kegiatan, mengedit dan menghapus kegiatan, mengatur prioritas, serta tetap menemukan datanya setelah halaman di-refresh.
