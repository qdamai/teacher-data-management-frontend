/**
 * =========================================================================
 * PINTU GERBANG UTAMA (main.ts)
 * =========================================================================
 * Ini adalah "Kunci Kontak" atau "Busi" dari seluruh mesin aplikasi Vue.js kita.
 * File ini dibaca PALING PERTAMA oleh browser. 
 * Tanpa file ini, aplikasi Vue tidak akan pernah bisa menyala.
 */

// 1. MENGIMPOR CSS (PEMANDANGAN/DEKORASI)
// Kita panggil file desain warna-warni Tailwind yang ditaruh di aset
// Supaya browser tahu kalau ada aturan warna yang harus dipakai menyeluruh.
import './assets/main.css'

// 2. MENGIMPOR ALAT KERJA MESIN VUE
import { createApp } from 'vue'       // 'createApp' adalah bor utama untuk merakit aplikasi.
import { createPinia } from 'pinia'   // 'createPinia' adalah pabrik untuk membikin Gudang (State).
import router from './router'         // 'router' adalah Peta GPS penunjuk Jalan.

// 3. MENGIMPOR BUKU CETAK BIRU RUMAH (App.vue)
// App.vue adalah komponen kakek buyut terluar yang menjadi wadah utama dari seluruh ruangan web kita.
import App from './App.vue'           

// =========================================================================
// MERAKIT BERBAGAI ONDERDIL
// =========================================================================

// LANGKAH 1: "Bangkitkan Aplikasi!"
// Instruksikan mesin Vue untuk membangkitkan sebuah aplikasi raksasa 
// yang menggunakan 'App.vue' kita sebagai bentuk kerangka luarnya.
const app = createApp(App)

// LANGKAH 2: "Bekali Aplikasi dengan Ilmu dan Gudang Bawah Tanah!"
// Gunakan (.use) plugin Pimia. Ini akan membuat SELURUH isi rumah (seluruh halaman web)
// tahu dan bisa memanggil data-data yang disimpan di dalam Gudang Data (Stores).
app.use(createPinia())

// LANGKAH 3: "Bekali Aplikasi dengan Peta GPS Navigasi!"
// Gunakan (.use) plugin Router. Ini akan menghidupkan fitur 
// pindah-pindah halaman secara kilat tanpa layar memutih/mem-blank.
app.use(router)

// LANGKAH Akhir: "Tancapkan Kerangka ke dalam Tanah Sungguhan!"
// `.mount('#app')` adalah instruksi tembak jitu ke browser:
// "Hai Browser, cari div dengan id="app" (<div id="app"></div>) di dalam index.html
// dan TANCAPKAN seluruh mesin Vue raksasa ini ke dalam div sekecil itu!"
app.mount('#app')
