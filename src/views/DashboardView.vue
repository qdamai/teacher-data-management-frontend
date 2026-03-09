<script setup lang="ts">
/**
 * =========================================================================
 * KOMPONEN: HALAMAN DASHBOARD UTAMA (DashboardView.vue)
 * =========================================================================
 * Di halaman ini berkumpul segala fitur inti: Membaca tabel guru, menambah guru,
 * dan mengedit data guru via Modal (Pop-up).
 */

// 1. MENGIMPOR FUNGSI VUE BAWAAN
// 'ref' untuk variabel data satuan (seperti teks, angka, true/false).
// 'reactive' untuk variabel kumpulan data tingkat lanjut (seperti Array [] atau Objek {}).
// 'onMounted' adalah event saat halaman ini SEMPURNA muncul di layar pengguna.
import { ref, reactive, onMounted } from 'vue'

// 2. MENGIMPOR ALAT NAVIGASI
import { useRouter } from 'vue-router'

// 3. MENGIMPOR STORE (GUDANG MEMORI GLOBAL DARI PINIA)
import { useTeacherStore } from '../stores/teacher'
import { useAuthStore } from '../stores/auth'

// 4. MENGIMPOR BENTUK DATA (TYPE/INTERFACE)
// Agar sistem TS tahu bahwa variabel 'Guru' pasti punya id, nip, name, dsb.
import type { Teacher } from '../models/Teacher'

// -- Mengaktifkan alat navigasi ke dalam variabel 'router' --
const router = useRouter()

// -- Mengambil gudang data pengguna (login/logout) --
const authStore = useAuthStore()       

// -- Mengambil gudang data guru (ambil data ke API, simpan hasil API) --
const teacherStore = useTeacherStore() 

/**
 * 5. SIKLUS HIDUP KOMPONEN (LIFECYCLE HOOK)
 * Fungsi di dalam onMounted() akan dipanggil otomatis oleh Vue HANYA SEKALI,
 * tepat ketika layar Dashboard ini dirender (digambar) pada browser.
 */
onMounted(() => {
  // Memerintahkan Gudang Guru untuk berteriak ke Backend API: "Berikan semua data guru!"
  teacherStore.fetchTeachers()
})

// =========================================================================
// BAGIAN VARIABEL-VARIABEL LOCAL (STATE) UNTUK LOGIC FORMULIR
// =========================================================================

// Mengontrol apakah Kotak Formulir Pop-up (Modal) tampil atau tersembunyi.
// 'true' berarti modal nongol, 'false' berarti modal hilang.
const isModalOpen = ref(false)

/**
 * Menggunakan 'reactive' karena Teacher adalah tipe data kompleks bertumpuk (Objek).
 * Objek 'newTeacher' ini bertindak sebagai KERANJANG PENAMPUNGAN SEMENTARA
 * tempat kita mengetik data Guru di dalam formulir sebelum ditekan 'Simpan'.
 */
const newTeacher = reactive<Teacher>({
  name: '',        // Nama masih kosong
  nip: '',         // NIP masih kosong
  subject: '',     // Mata pelajaran kosong
  admin: null,     // Info pembuat kosong
  active: true     // Default: Dianggap aktif terus
})

// Menyimpan ID Guru yang sedang diklik untuk DIEDIT. 
// Jika kita buka formulir untuk Menambah Data Baru, ini akan bernilai 'null'.
const editingTeacherId = ref<string | number | null>(null)

// Penanda: "Apakah pengguna sedang membuka form Tambah (false), atau form Edit (true)?"
const isEditMode = ref(false)

// =========================================================================
// BAGIAN FUNGSI MENEKAN TOMBOL / LOGIKA KLIK (METHODS)
// =========================================================================

/**
 * FUNGSI A: Dipanggil jika mengklik tombol "+ Tambah Guru" berwarna biru.
 */
const openModal = () => {
  // Pastikan kita tahu ini mode "Bikin Baru", bukan "Mengedit"
  isEditMode.value = false
  editingTeacherId.value = null
  
  // BERSIHKAN FORM! Pastikan keranjang penampung (newTeacher) isinya kosong semua.
  // Kalau tidak dibersihkan, sisa ketikan kita sebelumnya akan tercetak lagi.
  newTeacher.name = ''
  newTeacher.nip = ''
  newTeacher.subject = ''
  newTeacher.admin = null
  newTeacher.active = true
  
  // Muncullkan Kotak Formulir Modal ke Layar!
  isModalOpen.value = true 
}

/**
 * FUNGSI B: Dipanggil jika mengklik tombol "Edit" kecil di pinggir tabel tabel data.
 * Ia membawa data (Parameter 'teacher') yang memuat data baris yang spesifik diklik user.
 */
const openEditModal = (teacher: Teacher) => {
  // Beritahu sistem: "Kita sedang di Mode Edit"
  isEditMode.value = true
  
  // Ingat ID Guru mana yang sedang diacak-acak datanya.
  if (teacher.id !== undefined) {
    editingTeacherId.value = teacher.id
  }
  
  // COPY-PASTE data dari baris tabel ke kotak form isian `newTeacher`,
  // sehingga form-nya langsung terisi otomatis begitu pop-up muncul.
  newTeacher.name = teacher.name
  newTeacher.nip = teacher.nip
  newTeacher.subject = teacher.subject
  newTeacher.admin = teacher.admin
  newTeacher.active = teacher.active
  
  // Muncullkan Kotak Formulir Modal ke Layar!
  isModalOpen.value = true 
}

/**
 * FUNGSI C: Membatalkan/Menyembunyikan Formulir
 */
const closeModal = () => {
  // Menghilangkan pop-up dari layar.
  isModalOpen.value = false
}

/**
 * FUNGSI D: Menyimpan Data "newTeacher" ke Database.
 * Dipanggil khusus saat menekan tombol "Simpan" di form modal.
 */
const saveTeacher = async () => {
  try {
    // 1. MENYIAPKAN PAKET KIRIMAN
    // Copy seluruh isi 'newTeacher', dan paksa tambahkan atribut objek 'admin' ke dalamnya.
    // Aturan Backend Spring Boot: "Admin id=1 HARUS dilampirkan kalau mau simpan guru!"
    // Ini dinamakan Spread Syntax (...newTeacher) untuk memecah bongkahan objek lama ke objek bentukan baru.
    const payload = {
      ...newTeacher,
      admin: { id: 1, username: 'admin', role: 'ROLE_ADMIN' }
    }

    // 2. TENTUKAN AKSI (Ini Edit atau Tambah Baru?)
    if (isEditMode.value && editingTeacherId.value !== null) {
      // JIKA EDIT: Panggil aksi ngedit ke Gudang, kirim ID-nya, dan kirim payload barunya.
      await teacherStore.editTeacher(editingTeacherId.value, payload)
    } else {
      // JIKA TAMBAH BARU: Panggil aksi bikin baru, cukup kasih payload.
      await teacherStore.addTeacher(payload)
    }
    
    // 3. SUKSES! Tutup modal tersebut.
    closeModal()
  } catch (error) {
    // JIKA GAGAL (Contoh: Koneksi terputus): Catat di Console Browser.
    console.error("Failed to save teacher:", error)
    alert("Gagal menyimpan data guru. Silakan cek konsol untuk detail error.")
  }
}

/**
 * FUNGSI E: Menghancurkan memori login
 */
const handleLogout = () => {
  // Suruh gudang Auth untuk membuang kredensial.
  authStore.logout()
  
  // Usir pengguna, pindahkan ia pulang kampung ke halaman 'login'
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-6xl mx-auto">
      
      <!-- Bagian Header: Judul dan Tombol Aksi -->
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-gray-800">Manajemen Data Guru</h1>
        <div class="space-x-4">
          <!-- @click="openModal": Saat diklik, jalankan fungsi 'openModal' yang ada di script -->
          <button 
            @click="openModal" 
            class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
          >
            + Tambah Guru
          </button>
          <button
            @click="handleLogout"
            class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </div>

      <!-- Bagian Utama: Tabel Data Guru -->
      <div class="bg-white shadow-md rounded-lg overflow-hidden">
        <table class="min-w-full leading-normal">
          <thead>
            <tr class="bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase">
              <th class="px-5 py-3">Nama</th>
              <th class="px-5 py-3">NIP</th>
              <th class="px-5 py-3">Mata Pelajaran</th>
              <th class="px-5 py-3">Status</th>
              <th class="px-5 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            
            <!-- v-if="teacherStore.isLoading": Tampilkan baris loading INI HANYA JIKA proses loading = true -->
            <tr v-if="teacherStore.isLoading">
              <td colspan="5" class="px-6 py-8 text-center">
                <div class="flex flex-col items-center justify-center space-y-3">
                  <svg class="animate-spin h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span class="text-sm font-medium text-gray-500">Sedang memuat data...</span>
                </div>
              </td>
            </tr>
            <template v-else>
              <!-- 
                v-for="teacher in teacherStore.teachers": Ini adalah Perulangan (Looping) ala Vue.
                Dia akan menduplikat baris (<tr>) ini SEBANYAK jumlah data guru dari dalam store.
                :key="teacher.id" itu wajib ada agar Vue tidak bingung kalau urutan data berubah.
              -->
              <tr v-for="teacher in teacherStore.teachers" :key="teacher.id" class="border-b hover:bg-gray-50">
                <td class="px-5 py-4 text-sm">{{ teacher.name }}</td>
                <td class="px-5 py-4 text-sm">{{ teacher.nip }}</td>
                <td class="px-5 py-4 text-sm">{{ teacher.subject }}</td>
                <td class="px-5 py-4 text-sm">
                  <!-- 
                    :class="[Kondisi] ? 'Kelas-A' : 'Kelas-B'": 
                    Ini namanya "Dynamic Class Binding". Warna teks akan berubah hijau/merah
                    tergantung status aktif gurunya.
                  -->
                  <span :class="teacher.active ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'">
                    {{ teacher.active ? 'Aktif' : 'Non-Aktif' }}
                  </span>
                </td>
                <td class="px-5 py-4 text-sm">
                  <button @click="openEditModal(teacher)" class="text-blue-600 hover:underline">Edit</button>
                </td>
              </tr>
              
              <!-- Tampilkan ini HANYA JIKA array datanya kosong (length === 0) -->
              <tr v-if="teacherStore.teachers.length === 0">
                <td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">
                  Tidak ada data guru.
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>

      <!-- 
        MODAL POPUP (Formulir Isi/Edit Data) 
        Akan MUNCUL di layar HANYA JIKA 'isModalOpen' bernilai true.
      -->
      <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div class="bg-white p-6 rounded-xl w-96 shadow-2xl relative">
          
          <h2 class="text-xl font-bold mb-4">{{ isEditMode ? 'Edit Data Guru' : 'Input Guru Baru' }}</h2>
          
          <!-- @submit.prevent mirip dengan yang ada di LoginView.vue -->
          <form @submit.prevent="saveTeacher" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <!-- v-model mengikat input ke properti 'newTeacher.name' -->
              <input required v-model="newTeacher.name" placeholder="Nama Guru" class="w-full border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">NIP</label>
              <input required v-model="newTeacher.nip" placeholder="NIP Guru" class="w-full border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Mata Pelajaran</label>
              <input required v-model="newTeacher.subject" placeholder="Mata Pelajaran" class="w-full border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            
            <div v-if="isEditMode">
              <label class="block text-sm font-medium text-gray-700 mb-1">Status Keaktifan</label>
              <select v-model="newTeacher.active" class="w-full border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none">
                <option :value="true">Aktif</option>
                <option :value="false">Non-Aktif</option>
              </select>
            </div>
            
            <div class="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-100">
              <button type="button" @click="closeModal" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Batal</button>
              <button type="submit" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded transition">Simpan</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
