/**
 * =========================================================================
 * KURIR PENGIRIM PESAN (api.ts)
 * =========================================================================
 * File ini mengatur "Kendaraan Utama" (HTTP client) dari Vue.js (Frontend) 
 * untuk berkomunikasi melintasi internet menuju server Spring Boot (Backend).
 * Kita menggunakan library bernama 'Axios' karena ia jauh lebih pintar dan 
 * mudah digunakan ketimbang 'fetch' bawaan browser.
 */

// 1. MENGIMPOR AXIOS
// Mengambil library Axios agar bisa kita gunakan.
import axios from 'axios'

// ==========================================
// 2. MENGATUR KARTU IDENTITAS (CREDENTIALS)
// ==========================================
// KODE DI BAWAH HANYA UNTUK BELAJAR!
// Di dunia nyata, username & password tidak boleh ditulis telanjang (hardcoded) 
// di kode frontend karena rawan dibajak. Biasanya ini diganti dengan Token JWT.
const username = "admin"
const password = "admin123"

/**
 * METODE AUTENTIKASI DASAR (BASIC AUTH)
 * API Backend kita masih menggunakan Basic Auth. Syarat utamanya adalah 
 * menggabungkan "username:password" lalu mengubah teks itu menjadi tulisan acak 
 * berformat Base64. Fungsi `window.btoa()` bawaan browser berguna untuk ini.
 * Contoh: "admin:admin123" akan berubah menjadi "YWRtaW46YWRtaW4xMjM="
 */
const token = window.btoa(`${username}:${password}`)

// ==========================================
// 3. MEMBUAT KENDARAAN (AXIOS INSTANCE)
// ==========================================
/**
 * `axios.create` berarti kita merakit satu mobil kurir bernama 'api'.
 * Mobil ini kita atur setir, rute, dan bagasinya secara default, sehingga 
 * File lain (seperti teacher.service.ts) tinggal pakai mobil ini bolak-balik
 * ke backend tanpa perlu repot mengatur bensin dan rutenya lagi setiap jalan.
 */
const api = axios.create({

  // A. BASE URL (Tujuan Pulang-Pergi)
  // Ini adalah alamat alamat rumah server Spring Boot.
  // PENTING: Jika alamat Wi-Fi backend berubah, GANTI IP INI!
  baseURL: 'http://10.57.49.101:8082/api/teachers',

  // B. HEADERS (Label di Amplop Paket)
  headers: {
    // 1. Memberi tahu Satpam Backend: "Ini tiket masuk saya, tolong buka pintunya!"
    Authorization: `Basic ${token}`,

    // 2. Memberi tahu Petugas Penerima: "Paket di dalam amplop ini isinya format JSON ya!"
    "Content-Type": "application/json",
  },

  // C. TIMEOUT (Batas Waktu Menunggu)
  // 10000 milidetik = 10 detik. Jika backend bengong/mati/ngelag lebih dari 10 detik,
  // Vue akan otomatis menyerah dan membatalkan pesanan (muncul ERR_TIMEOUT).
  timeout: 10000,
})

// ==========================================
// 4. POS PENJAGAAN (INTERCEPTORS) - Opsional
// ==========================================

/**
 * [INTERCEPTOR REQUEST] - Satpam Pintu Keluar Vue
 * Kode di sini akan mencegat (intercept) SETIAP KALI ada file yang menyuruh mobil Axios
 * jalan ke backend, TEPAT SEBELUM mobilnya benar-benar pergi.
 */
api.interceptors.request.use(
  (config) => {
    // Berguna kalau tokennya berubah-ubah tiap user login. Kita bisa pasang tiketnya di sini:
    // const token = localStorage.getItem('token')
    // config.headers.Authorization = `Bearer ${token}`
    return config // "Silakan lanjut jalan!"
  },
  (error) => {
    // Kalau sebelum berangkat mobilnya sudah mogok duluan
    return Promise.reject(error) 
  }
)

/**
 * [INTERCEPTOR RESPONSE] - Satpam Pintu Masuk Vue
 * Mencegat balasan SETELAH Backend mengirim paket ke Vue, TEPAT SEBELUM 
 * paket itu dibongkar oleh file service kita.
 */
api.interceptors.response.use(
  (response) => {
    // Jika balasan dari backend adalah Sukses (Status kode 200-299)
    return response 
  },
  (error) => {
    // Jika backend marah (Status kode 400 atau 500)
    // Contoh: "Wah Error 401 (Belum Login)! Tendang user ini balik ke LoginView!"
    // if (error.response?.status === 401) { router.push('/login') }
    return Promise.reject(error) 
  }
)

// Mengekspor mobil kurir 'api' ini agar bisa dipakai (import) di luar sana!
export default api
