<script setup lang="ts">
/**
 * =========================================================================
 * KOMPONEN INDUK TERLUAR (App.vue)
 * =========================================================================
 * Ibarat sebuah rumah berseri, file `App.vue` ini adalah PONDASI dan ATAP 
 * dari seluruh halaman web kita. File ini tidak pernah hilang dari layar.
 * 
 * Yang bergonta-ganti (antara Halaman Login atau Halaman Dashboard) hanyalah
 * ISI di dalam `<RouterView />` yang ada di bawah sana.
 */

// MENGIMPOR LAYAR TANCAP (ROUTER VIEW)
// Kita panggil komponen ajaib bawaan Vue Router untuk dipasang di HTML.
import { RouterView } from 'vue-router'
</script>

<template>
  <!-- 
    WADAH UTAMA SELURUH WEBSITE
    Di sini kita memasang warna background abu-abu terang (bg-gray-50),
    warna teks hitam keabuan (text-gray-900), dan jenis huruf modern (font-sans).
    Karena wadah ini ada di App.vue, maka otomatis SETIAP HALAMAN kita (Login/Dashboard)
    akan ketularan punya background abu-abu dan font-sans!
  -->
  <div class="min-h-screen bg-gray-50 text-gray-900 font-sans antialiased">
    
    <!-- 
      LAYAR TANCAP UTAMA (<RouterView />)
      Komponen ajaib ini akan bertanya pada Polisi URL (router/index.ts):
      "Hei, URL di atas sekarang milih rute mana?"
      
      Jika URL-nya "/" -> Layar Tancap ini seketika berubah wujud menjadi <LoginView />
      Jika URL-nya "/dashboard" -> Layar Tancap ini berubah wujud menjadi <DashboardView />
      
      Jadi, pengguna merasa pindah halaman, padahal yang terjadi hanyalah 
      Vue membongkar pasang bongkahan Lego di dalam `<RouterView />` ini sekejap mata!
    -->
    <RouterView />
    
  </div>
</template>

<style>
/* 
 * =========================================================================
 * BAGIAN STYLING KHUSUS (Opsional)
 * =========================================================================
 * Di bagian ini biasanya orang menulis CSS manual seperti `body { color: red; }`.
 * TAPI, karena proyek ini menggunakan Tailwind CSS (menggunakan kelas seperti bg-gray-50),
 * kita jarang sekali bahkan hampir tidak pernah menulis kode CSS manual di sini.
 * Cukup ketik kelasnya di HTML (<template>) dan Tailwind akan menyihirnya!
 */
</style>
