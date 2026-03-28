# SANMOTO Sales Report & Payroll System
**PT Mila Media Telekomunikasi**

Sistem manajemen laporan penjualan dan estimasi gaji (payroll) otomatis khusus untuk agen sales, lengkap dengan fitur leaderboard, task management, dan modul pembelajaran (learning).

Aplikasi ini memisahkan akses antara Superadmin (manajemen penuh, lihat nominal gaji, master data) dan Sales (input laporan, task, modul belajar, dan leaderboard tanpa melihat nominal spesifik gaji orang lain).

## Stack Teknologi
- Frontend: React (Vite), TypeScript, Tailwind CSS, shadcn/ui
- Routing: Wouter
- Styling: Tailwind CSS v4 dengan konsep variabel `@theme`
- Charts: Recharts
- State Management: React Hook Form, Zod (Validasi)

## Cara Menjalankan Prototype (Frontend Only)

Aplikasi ini saat ini berupa mockup/prototype frontend-only untuk kebutuhan demonstrasi desain dan flow. Data yang ditampilkan adalah dummy data realistis yang tersimpan di memori (client-side).

1. Install dependensi:
   ```bash
   npm install
   ```

2. Jalankan development server:
   ```bash
   npm run dev:client
   ```
   Aplikasi akan berjalan di port 5000.

## Akun Demo

Untuk mendemokan peran yang berbeda, Anda bisa login menggunakan tombol cepat (Sales Login atau Admin Login) di halaman awal:

**Akun Sales (Agen):**
- Melihat dashboard versi sales (Ranking, point)
- Mengisi laporan harian (Sales Report)
- Mengerjakan checklist (Tasks)
- Membuka modul pembelajaran (Learning)
- *Tidak bisa melihat nominal estimasi gaji (Payroll) dan Master Data.*

**Akun Superadmin:**
- Melihat dashboard penuh (Est. Total Payroll, seluruh metrik)
- Melihat riwayat laporan seluruh cabang
- Membuka mesin estimasi Payroll dan melihat perhitungan detail (Gaji Pokok, Insentif, Deduksi) per karyawan.
- Mengelola Master Data (Produk, Cabang, Karyawan, Rules/Regulasi).

## Struktur Kode Utama
Business logic untuk aturan penggajian (regulasi internal) dipisahkan agar mudah dibaca dan disesuaikan:
- `client/src/lib/payroll/engine.ts`: Menyimpan logic untuk validasi form, schema tipe data, dan placeholder rule engine (Tiering Insentif HP, Molis, dll).
- `client/src/pages/`: Berisi halaman-halaman utama (Dashboard, Reports, Payroll, dll) yang sudah diatur route-nya.
- `client/src/components/layout/`: Layout utama termasuk Sidebar dan Mobile menu.
- `client/src/components/ReportForm.tsx`: Komponen form input penjualan dinamis.
