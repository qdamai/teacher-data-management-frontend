<script setup lang="ts">
/**
 * =========================================================================
 * KOMPONEN: HALAMAN LOGIN (LoginView.vue)
 * =========================================================================
 * `<script setup>` adalah pelengkap Vue 3 (Composition API) untuk menulis 
 * logika JavaScript/TypeScript secara ringkas. Semua variabel/fungsi yang 
 * didefinisikan di sini otomatis bisa langsung dipakai di bagian <template>.
 */

// 1. MENGIMPOR FUNGSI-FUNGSI YANG DIBUTUHKAN (IMPORT STATEMENTS)
// Mengimpor 'ref' dari Vue. 'ref' dipakai untuk membuat variabel yang "reaktif" (bisa berubah dan mengubah tampilan UI).
import { ref } from 'vue'

// Mengimpor 'useRouter' dari vue-router. Ini kita pakai untuk berpindah halaman via kode (seperti redirect).
import { useRouter } from 'vue-router'

// Mengimpor 'useAuthStore' dari Pinia. Ini adalah "Gudang Data Global" khusus urusan Login.
import { useAuthStore } from '../stores/auth'

// 2. INISIALISASI ALAT-ALAT (INSTANTIATION)
// Membuat variabel 'router' agar kita bisa memanggil fungsi seperti router.push('/dashboard') nanti.
const router = useRouter()

// Memanggil isi dari gudang 'authStore' agar kita bisa mengecek fungsi login kita.
const authStore = useAuthStore()

// 3. MENYIAPKAN VARIABEL PENYIMPAN DATA (STATE KELAS)
// Menyimpan ketikan user di kolom Username. Awalnya kosong ('').
const username = ref('')

// Menyimpan ketikan user di kolom Password. Awalnya kosong ('').
const password = ref('')

// Menyimpan teks pesan error (misal: "Password Salah"). Awalnya kosong.
const errorMessage = ref('')

// Menyimpan status apakah tombol "Sign In" sedang diproses. Awalnya false (belum ditekan).
const isSubmitting = ref(false)

// 4. MEMBUAT FUNGSI UTAMA KOMPONEN
/**
 * Fungsi `handleLogin` ini akan dipanggil otomatis saat user menekan Enter 
 * atau mengklik tombol Submit di dalam form.
 */
const handleLogin = async () => {
  // Langkah 1: Bersihkan pesan error sebelumnya, agar hilang dari layar.
  errorMessage.value = ''
  
  // Langkah 2: Ubah isSubmitting jadi 'true'. Ini akan menonaktifkan tombol Login
  // dan mengubah teks tombol menjadi "Memproses...". Tombol tidak bisa diklik dobel.
  isSubmitting.value = true
  
  // Langkah 3: Melakukan proses cek Login.
  // Kode ini memanggil fungsi login() yang ada di dalam Pinia Store (auth.ts).
  // Ia membawa nilai username dan password yang baru saja diketik user.
  // Kata 'await' berarti program akan berhenti sebentar di baris ini untuk menunggu backend membalas.
  const success = await authStore.login(username.value, password.value)
  
  // Langkah 4: Cek hasil balasan dari backend.
  if (success) {
    // Jika 'success' bernilai true (Login Berhasil), 
    // Suruh Vue Router untuk memindahkan user ke halaman bernama 'dashboard'.
    router.push({ name: 'dashboard' })
  } else {
    // Jika 'success' bernilai false (Login Gagal karena salah password dsb),
    // Isi variabel errorMessage dengan teks kemarahan. 
    // Karena ini reaktif (ref), kotak merah berisi error otomatis muncul di template HTML!
    errorMessage.value = 'Username atau password salah!'
  }
  
  // Langkah 5: Apapun hasil loginnya (entah berhasil tapi lambat, atau gagal),
  // kembalikan isSubmitting jadi false agar tombol aktif kembali dan tulisan kembali "Sign In".
  isSubmitting.value = false
}
</script>

<template>
  <!-- 
    Ini adalah bagian UI (User Interface) dari halaman Login.
    Kode di sini menggunakan HTML biasa yang dicampur dengan fitur khusus Vue (seperti v-model, @submit).
    Kelas-kelas seperti 'flex', 'items-center', 'bg-gray-100' adalah bawaan Tailwind CSS.
  -->
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-md">
      
      <h2 class="text-2xl font-bold text-center text-gray-800">Admin Login</h2>
      
      <!-- 
        v-if="errorMessage": Paragraf kotak merah ini HANYA MUNCUL di layar 
        jika variabel errorMessage memiliki isi teks (tidak kosong).
      -->
      <p v-if="errorMessage" class="text-sm text-red-600 bg-red-100 p-2 rounded text-center">
        {{ errorMessage }} <!-- Tanda kurung kurawal ganda {{ }} digunakan untuk mencetak isi variabel ke layar -->
      </p>

      <!-- 
        @submit.prevent: Menangkap event saat user menekan 'Enter' atau tombol Submit.
        Akhiran '.prevent' berguna untuk MELARANG browser melakukan refresh halaman secara default.
        Sebaliknya, ia akan memanggil fungsi 'handleLogin' yang ada di blok script.
      -->
      <form class="space-y-4" @submit.prevent="handleLogin">
        
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700">Username</label>
          <!-- 
            v-model="username": Mengikat (binding) kotak input ini SEARAH dengan variabel 'username'
            di bagian script. Jika diketik di sini, variabelnya ikut berubah seketika.
          -->
          <input
            id="username"
            v-model="username"
            type="text"
            required
            class="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="admin"
          />
        </div>
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            class="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="••••••••"
          />
        </div>

        <!-- 
          :disabled="isSubmitting": Tombol ini akan otomatis mati (tidak bisa diklik) 
          jika isSubmitting bernilai true (sedang loading).
        -->
        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <!-- 
            Sama dengan if-else versi pendek. 
            Jika isSubmitting true cetak 'Memproses...', jika false cetak 'Sign In' 
          -->
          {{ isSubmitting ? 'Memproses...' : 'Sign In' }}
        </button>
      </form>
    </div>
  </div>
</template>
