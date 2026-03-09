# 📚 Teacher Data Management App - Panduan Pemula

Selamat datang di proyek **Vue.js + TypeScript** ini!
Jika Anda baru belajar Vue, file ini akan memandu Anda memahami "Apa isi dari setiap folder dan file?" di sini.

## 📂 Struktur Folder Proyek

Di dalam proyek Vue.js, semuanya memiliki tempat dan tujuannya masing-masing. Bayangkan proyek ini seperti sebuah restoran besar:

### 1. `src/` (Dapur Utama)
Ini adalah folder paling penting. Tempat di mana kita menulis 99% kode aplikasi kita.

*   **`assets/` (Bahan Baku / Dekorasi)**
    Tempat Anda menyimpan file-file statis seperti `main.css` (Gaya warna/bentuk), gambar (PNG/JPG), atau logo.
*   **`components/` (Bahan Siap Saji / Komponen Kecil)**
    Tempat untuk menyimpan potongan-potongan UI yang bisa dipakai ulang berkali-kali. Misalnya: Tombol Khusus, Kartu (Card), baris Navigasi.
*   **`models/` (Buku Resep / Tipe Data)**
    Karena kita pakai TypeScript, di sini kita mendefinisikan bentuk data. Misalnya di `Teacher.ts`, kita tentukan bahwa seorang "Guru" pasti punya `id`, `name`, `nip`, dan `subject`.
*   **`router/` (Pemandu Arah / Navigasi)**
    Di dalam `index.ts`, kita mengatur peta aplikasi. "Kalau user ketik `/dashboard`, tampilkan halaman DashboardView. Kalau `/`, tampilkan LoginView."
*   **`services/` (Pelayan / Kurir Data)**
    Berisi kode yang bertugas bolak-balik mengambil data dari dunia luar (Backend/Internet).
    *   `api.ts`: Konfigurasi dasar "Mobil Kurir" (Axios), seperti alamat tujuan dan ID Card (Token).
    *   `teacher.service.ts`: Fungsi-fungsi spesifik (Ambil Data Guru, Tambah Guru, dll).
*   **`stores/` (Gudang Memori / State Management - Pinia)**
    Tempat menyimpan data penting yang harus diingat oleh seluruh halaman.
    *   `auth.ts`: Mengingat status "Apakah user ini sudah berhasil login atau belum?"
    *   `teacher.ts`: Menyimpan deretan data guru yang baru saja di-*download* dari server, agar halaman tidak perlu nge-*download* ulang terus.
*   **`views/` (Halaman Utuh / Ruang Makan)**
    Berisi file seperti `LoginView.vue` dan `DashboardView.vue`. Ini adalah halaman-halaman utama yang akan dilihat seluruhnya oleh pengguna. Biasanya merakit berbagai `components/` menjadi satu.
*   **`App.vue` (Kerangka Bangunan Utama)**
    Komponen terluar tempat dihidangkan (dirender) semua halaman `views/` di atas secara silih berganti.
*   **`main.ts` (Pintu Masuk Pertama / Kunci Kontak)**
    File ini dibaca paling pertama oleh browser. Tugasnya adalah menyalakan Vue, memasang Router, memasang Pinia, dan meluncurkan `App.vue` ke layar.

---

