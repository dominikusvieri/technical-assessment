# Employee Management
Mini project backoffice untuk manajemen data karyawan (Employee Management) yang dibangun menggunakan **Angular 22** (standalone components) dan **Bootstrap 5**.

---

## Daftar Isi

- [Environment](#environment)
- [Cara Menjalankan Aplikasi](#cara-menjalankan-aplikasi)
- [Akun Login](#akun-login)
- [Fitur](#fitur)

---

## Environment

Aplikasi ini dikembangkan dan diuji pada environment berikut:

| Komponen | Versi |
|---|---|
| Node.js | v22.x / v26.x (LTS) |
| npm | v10.x / v11.x |
| Angular CLI | 22.3.1 |
| Angular | 22.3.3 |
| Bootstrap | 5.x |
| TypeScript | 6.0.x |

---

## Cara Menjalankan Aplikasi

### 1. Clone repository

```bash
git clone https://github.com/dominikusvieri/technical-assessment.git
cd technical-assessment
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan development server

```bash
ng serve
```

Buka browser ke:

```
http://localhost:4200
```

Aplikasi akan otomatis redirect ke halaman Login.

### 4. Build untuk production (opsional)

```bash
ng build
```

Hasil build berada di folder `dist/`. Karena aplikasi ini murni SPA (Single Page Application), folder `dist/browser` dapat di-deploy ke hosting statis apa pun (Netlify, Vercel, GitHub Pages, Nginx, dll) dengan catatan server hosting dikonfigurasi untuk fallback ke `index.html`.

---

## Akun Login

Login bersifat hardcoded :

| Field | Value |
|---|---|
| Username | `admin` |
| Password | `password` |

---

## Fitur

### 1. Login Page
- Input username & password dengan validasi required.
- Validasi kredensial fungsional (hardcoded).
- Menampilkan pesan error jika login gagal.
- Redirect ke Employee List jika login berhasil.
- Route guard (`AuthGuard`) melindungi seluruh halaman setelah login.

### 2. Employee List Page
- Menampilkan **100 dummy data** employee.
- **Paging** dengan pilihan jumlah data per halaman (5, 10, 25, 50).
- **Sorting** dengan klik header kolom (toggle asc/desc).
- **Searching** dengan 2 parameter: **username** (contains) **AND** **group** (exact match).
- Tombol **Add Employee** yang menavigasi ke halaman Add.
- Kolom **Action** berisi tombol:
  - **Edit** → menavigasi ke halaman Edit Employee.
  - **Delete** → menampilkan konfirmasi, menghapus data, dan menampilkan notifikasi merah.
- **Klik baris tabel** → menavigasi ke halaman Detail Employee.
- State pencarian disimpan ke `localStorage` sebelum navigasi agar tidak hilang saat kembali dari Detail.

### 3. Add Employee Page
- Form untuk menambah employee baru.
- **Semua field mandatory** (tidak bisa save jika ada field kosong):
  - username, firstName, lastName, email, birthDate, basicSalary, status, group, description.
- **Validasi:**
  - Email: validasi format email (`Validators.email`).
  - Birth Date: date picker (`<input type="date">`) dengan `[max]` hari ini — tidak boleh melebihi hari ini.
  - Basic Salary: input angka (`<input type="number">`) dengan nilai minimal 0.
  - Group: dropdown dengan **search textbox** di atasnya, berisi 10 dummy group name.
- Tombol **Save** (menyimpan data) dan **Cancel** (kembali ke Employee List).

### 4. Employee Detail Page
- Menampilkan seluruh detail data employee dengan formatting:
  - **Basic Salary** → format Rupiah `Rp. xx.xxx,xx` (contoh: `Rp. 5.100.000,00`).
  - **Birth Date** → format tanggal Indonesia (contoh: `01 Januari 1991`).
  - **Description (datetime)** → format tanggal + waktu Indonesia (contoh: `05 Januari 2024 pukul 13.45`).
- **Status** ditampilkan dengan badge warna (Active = hijau, Probation = kuning, Inactive = merah).
- Tombol **OK** → kembali ke Employee List dengan **state pencarian sebelumnya tidak hilang**.

### 5. Edit Employee Page
- Form edit dengan data pre-filled dari employee terpilih.
- Validasi sama seperti halaman Add.
- Username tidak dapat diubah (readonly).
- Tombol **Update** menyimpan perubahan, **Cancel** kembali ke List.

---
