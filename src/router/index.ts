/**
 * =========================================================================
 * PUSAT NAVIGASI DAN LALU LINTAS HALAMAN (router/index.ts)
 * =========================================================================
 * File ini adalah 'Polisi Lalu Lintas' untuk Vue.
 * File ini menentukan halaman mana yang akan ditampilkan saat pengguna
 * mengetikkan alamat/URL tertentu (misal: localhost:5173/dashboard).
 * Karena Vue adalah "Single Page Application" (SPA), perpindahan halaman ini
 * SANGAT CEPAT dan tidak memakan kuota ulang karena ia hanya mengganti
 * komponen tampilan di layar tanpa memuat ulang (refresh) browser sungguhan.
 */

// 1. MENGIMPOR ALAT NAVIGASI (VUE ROUTER)
import { createRouter, createWebHistory } from 'vue-router'

// 2. MENGIMPOR HALAMAN (VIEW) YANG AKAN DITAMPILKAN
// Halaman Login kita impor di awal karena ini halaman pertama yang pasti dimuat.
import LoginView from '../views/LoginView.vue'

// 3. MENGIMPOR GUDANG DATA AUTENTIKASI (Untuk mengecek Auth Guard)
import { useAuthStore } from '../stores/auth'

/**
 * =========================================================================
 * MEMBANGUN PETA RUTE JALAN BROWSER
 * =========================================================================
 * `createRouter` membuat sebuah Peta Jalan (Router) baru.
 */
const router = createRouter({
  // A. HISTORY MODE (Mode URL Bersih)
  // `createWebHistory` membuang tanda pagar (#) yang ada di URL web-web kuno.
  // URL akan terlihat cantik dan profesional seperti: web.com/dashboard 
  // bukan web.com/#/dashboard.
  history: createWebHistory(import.meta.env.BASE_URL),
  
  // B. DAFTAR JALAN-JALAN (ROUTES)
  routes: [
    {
      // [Rute 1: HALAMAN DEPAN LOBI]
      path: '/',                    // Alamat URL-nya (Kosong alias '/')
      name: 'login',                // Nama Panggilan Rute ini (Kita kasih nama 'login')
      component: LoginView,         // Film yang diputar di layar adalah LoginView.vue
      
      // meta: Pesan rahasia yang dilampirkan ke rute ini.
      // Aturan buatan kita sendiri: 'requiresGuest: true' artinya:
      // "Area ini khusus Tamu yang BELUM PUNYA AKUN/BELUM LOGIN!"
      meta: { requiresGuest: true } 
    },
    {
      // [Rute 2: HALAMAN RUANG KERJA]
      path: '/dashboard',           // Jika URL disetel ke p/dashboard
      name: 'dashboard',            // Nama Panggilan Rute ini (Kita kasih nama 'dashboard')
      
      // LAZY LOADING (Pemuatan Malas)
      // Membaca 'import()' hanya saat rute ini diklik. Jika user belum login,
      // file 'DashboardView.vue' TIDAK AKAN DIDOWNLOAD oleh browser.
      // Ini bikin website Vue kita sangat ringan saat pertama kali dibuka.
      component: () => import('../views/DashboardView.vue'),
      
      // meta 'requiresAuth: true' artinya:
      // "Halaman ini KERAMAT. HANYA orang yang SUDAH LOGIN yang boleh masuk!"
      meta: { requiresAuth: true }
    },
  ],
})

// =========================================================================
// NAVIGATION GUARD (Satpam Cek KTP di Perbatasan Rute)
// =========================================================================

/**
 * `beforeEach` adalah gerbang tol otomatis. 
 * Fungsi ini PASTI JALAN SETIAP KALI user mengklik link atau mengetik URL 
 * SEBELUM halamannya benar-benar pindah.
 * 
 * Parameter bahasanya:
 * to   = Tujuan akhir Anda mau ke mana? (Contoh: KTP Rute Dashboard)
 * from = Anda datang dari mana? (Contoh: Rute Login)
 * next = Penjaga Tol yang berhak membuka palang pintu.
 */
router.beforeEach((to, from, next) => {
  
  // 1. Ambil KTP / Data Sesi dari Store Auth (Gudang Pinia) 
  // untuk melihat apakah pengguna sudah punya tiket login.
  const authStore = useAuthStore()

  // 2. CEK KASUS: MAU NYELONONG MASUK TEMPAT KERAMAT TAPI BELUM LOGIN
  // Jika rute tujuan mewajibkan Auth (requiresAuth) DAN user belum login (isAuthenticated = false)
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Penjaga Tol: "Balik Kanan! Silakan ke pos halaman Login dulu!"
    next({ name: 'login' })
  } 
  
  // 3. CEK KASUS: SUDAH LOGIN TAPI MAU BUKA TAB LOGIN LAGI
  // Jika rute tujuan khusus tamu (requiresGuest) DAN user mencoba iseng padahal sudah login
  else if (to.meta.requiresGuest && authStore.isAuthenticated) {
    // Penjaga Tol: "Anda kan sudah Login, ngapain login lagi? Langsung aja ke Dashboard!"
    next({ name: 'dashboard' })
  } 
  
  // 4. CEK KASUS: AMAN (Sesuai Aturan)
  else {
    // Penjaga Tol: "Dokumen lengkap dan valid. Palang pintu dibuka, silakan masuk!"
    next()
  }
})

// ==========================================
// Mengekspor Peta Rute ini agar bisa digunakan sebagai 'GPS' di main.ts
// ==========================================
export default router
