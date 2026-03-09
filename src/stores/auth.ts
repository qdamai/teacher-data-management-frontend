/**
 * =========================================================================
 * GUDANG MEMORI: AUTENTIKASI (auth.ts)
 * =========================================================================
 * File ini menggunakan Pinia (State Management untuk Vue).
 * Fungsinya adalah membuat brankas data yang bersifat GLOBAL.
 * Kalau kita menyimpan data admin yang login di sini, halaman mana pun 
 * (Dashboard, Profile, Settings) bisa membaca data admin tersebut tanpa
 * harus bersusah payah mengoper-oper data.
 */

// Mengimpor perintah wajib Pinia untuk mendirikan "Gudang" (Store).
import { defineStore } from 'pinia'

// Mengimpor perintah Vue untuk membuat variabel yang kalau isinya berubah, tampilan ikut berubah.
import { ref } from 'vue'

// Mengimpor bentuk (cetakan) data UserAdmin agar TypeScript tidak mara-marah.
import type { UserAdmin } from '../models/Teacher'

/**
 * Mendefinisikan Store dengan nama unik 'auth'.
 * Seluruh kode di dalam kurung kurawal ini adalah isi dari brankas kita.
 */
export const useAuthStore = defineStore('auth', () => {

  // ==========================================
  // 1. STATE (DATA HARFIAH YANG DISIMPAN)
  // ==========================================

  // Variabel `currentAdmin` menyimpan objek Admin yang sedang aktif (Online).
  // Tipe datanya adalah `UserAdmin`, tapi nilai awalnya `null` (karena belum ada yang login).
  const currentAdmin = ref<UserAdmin | null>(null)
  
  /**
   * Variabel `isAuthenticated` mencatat status "Sudah Login atau Belum?".
   * Ini bukan mendeteksi API, tapi mengecek memori HP/Browser kita sendiri (localStorage).
   * 
   * localStorage.getItem('dummy_token') -> Buka memori browser, cari catatan bernama 'dummy_token'.
   * !! (Tanda seru ganda) -> Mengubah nilai "Ketemu" jadi true, atau "Tidak Ada" jadi false.
   * Kenapa harus pakai ini? Supaya saat user menekan Reresh (F5), komputernya tetap 
   * ingat kalau dia sudah login sejam yang lalu.
   */
  const isAuthenticated = ref<boolean>(!!localStorage.getItem('dummy_token'))


  // ==========================================
  // 2. ACTIONS (FUNGSI PENGUBAH DATA)
  // ==========================================

  /**
   * Fungsi Login: Menerima username dan password jepretan dari halaman LoginView.vue
   */
  const login = async (username: string, password: string): Promise<boolean> => {
    // Return Promise: Aplikasi akan "menahan" kode dan berjanji akan memberikan hasil (true/false) nanti.
    return new Promise((resolve) => {
      
      // setTimeout: Membuat efek lemot pura-pura selama 500ms (0.5 detik). 
      // Seolah-olah internet butuh waktu jalan ke komputer server.
      setTimeout(() => {
        
        // [HARDCODE LOGIC]
        // Jika yang diketik benar-benar "admin" dan paswordnya "admin123"
        // (Di dunia nyata, baris ini diganti dengan nge-hit endpoint "/api/login" sungguhan)
        if (username === 'admin' && password === 'admin123') {
          
          // UBAH STATE 1: Pasang data Admin saat ini
          currentAdmin.value = { id: 1, username: 'admin', role: 'ROLE_ADMIN' }
          
          // UBAH STATE 2: Set palang pintu login menjadi TERBUKA
          isAuthenticated.value = true
          
          // SIMPAN DI BROWSER: Tinggalkan "Karcis Bukti" berbentuk tulisan di localStorage
          // agar kalau besok dia buka web ini lagi, webnya masih tahu dia admin.
          localStorage.setItem('dummy_token', 'token_dummy_12345')
          
          // Tepati janji: Kasih balasan bahwa jalannya proses adalah SUKSES (true)
          resolve(true)
        } else {
          // Tepati janji: Kasih balasan GAGAL (false) jika password salah
          resolve(false)
        }
      }, 500) 
    })
  }

  /**
   * Fungsi Logout: Tombol darurat untuk menghancurkan semua data sesi.
   */
  const logout = () => {
    // Hapus siapa yang sedang login sekarang
    currentAdmin.value = null
    
    // Set palang pintu jadi tertutup kembali
    isAuthenticated.value = false
    
    // Bakar karcis yang ada di saku browser pengguna
    localStorage.removeItem('dummy_token')
  }


  // ==========================================
  // 3. RETURN (MAMERKAN BARANG KELUAR)
  // ==========================================
  // Apapun yang ditulis di dalam `return` ini, tandanya diizinkan untuk
  // ditarik, dilihat, dan divariabelkan oleh file komponen Vue mana pun!
  return {
    currentAdmin,      // Bisa dibaca oleh komponen Header
    isAuthenticated, // Dibaca oleh Router (Satpam Halaman)
    login,           // Dipanggil oleh LoginView saat ketuk tombol Sign In
    logout           // Dipanggil oleh DashboardView saat ketuk Logout
  }
})
