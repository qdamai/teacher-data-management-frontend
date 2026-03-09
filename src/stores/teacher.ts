/**
 * =========================================================================
 * GUDANG MEMORI: DATA GURU (teacher.ts)
 * =========================================================================
 * File ini adalah 'Pinia Store' khusus untuk entitas Guru (Teacher).
 * Kenapa kita butuh Gudang terpisah untuk ini?
 * 
 * Bayangkan jika kita baru saja *menambah data guru* di suatu halaman pop-up.
 * Tanpa Gudang (Pinia), halaman Daftar Guru kita BISA JADI tidak tahu data baru itu,
 * sehingga user harus meng-F5 (Refresh) komputernya agar baris baru muncul.
 * Dengan Pinia (Gudang Central), kalau data di sini diupdate, tabel otomatis 
 * "berkedip" dan bertambah isinya dalam sedetik tanpa putus internet!
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'

// Kita panggil antarmuka Guru agar TypeScript mengenali bentuk isiannya.
import type { Teacher } from '../models/Teacher'

// Kita memanggil "Tukang Antar Surat" (Service) yang sudah kita rancang untuk
// ngobrol langsung dengan colokan Spring Boot Backend.
import { TeacherService } from '../services/teacher.service'

/**
 * Mendirikan gedung gudang dengan stempel merk "teacher".
 */
export const useTeacherStore = defineStore('teacher', () => {

  // ==========================================
  // 1. STATE (MEMORI INTERNAL)
  // ==========================================
  
  // Sebuah rak memori, isinya jejeran (Array/Daftar) data-data Guru. Mulanya laci kosong ([]).
  const teachers = ref<Teacher[]>([])
  
  // Status Loading. Sangat berguna untuk dihubungkan dengan animasi berputar-putar
  // di layar supaya user tahu kita masih memikirkan dan mendownload datanya.
  const isLoading = ref<boolean>(false)
  
  // Variabel penampung teks error jika Backend meledak atau Putus Koneksi.
  const error = ref<string | null>(null)


  // ==========================================
  // 2. ACTIONS (FUNGSI PEKERJA / AKSI-AKSI UTAMA)
  // ==========================================

  /**
   * ACTION 1: FUNGSI MEMBORONG SEMUA DATA (MENGAMBIL DARI API)
   */
  const fetchTeachers = async () => {
    // Nyalakan lonceng pertanda kita mulai memproses
    isLoading.value = true 
    
    // Sapu dan buang error sisa (jika sebelumnya pernah error)
    error.value = null     
    
    try {
      // Tunggu ('await') sang Kurir Service mengambil semua paket ('getAllTeachers') dari Backend.
      const apiTeachers = await TeacherService.getAllTeachers()
      
      // Yeayy, Paket berhasil direbut! Segera masukkan ke laci memori kita ('teachers').
      // Tabel Vue di layar user OTOMATIS akan tergambar ulang mengisi baris-baris ini!
      teachers.value = apiTeachers 
      
    } catch (err: any) {
      // TERJADI PETAKA!
      // Catat teks kegagalannya ke variabel `error`
      error.value = err.message || 'Gagal mengambil data guru'
      
      // Jika errornya ERR_NETWORK, berarti backend mati atau Backend marah
      // karena kita tidak diizinkan masuk dari VueJS (Masalah Blokade CORS).
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
        console.error("CORS Error / Network Error: Pastikan @CrossOrigin sudah ditambahkan di backend Spring Boot oleh Anggel.", err)
      } else {
        // Logging murni
        console.error(err)
      }
    } finally {
      // Berhasil atau Gagal, proses penantian sudah selesai. Matikan lonceng animasi Loading!
      isLoading.value = false 
    }
  }

  /**
   * ACTION 2: FUNGSI MEMASUKKAN 1 GURU BARU KE DATABASE
   */
  const addTeacher = async (teacherData: Teacher) => {
    // Nyalakan loading
    isLoading.value = true
    error.value = null
    try {
      // Suruh kurir bawa bungkusan 'teacherData' lewat jalan POST.
      // Jika berhasil, Backend pasti nge-"balas" wujud guru tersebut lengkap dengan ID aslinya dari Database.
      const newTeacher = await TeacherService.createTeacher(teacherData)
      
      // [MAGIC] Tambahkan '1 data Guru yang baru saja dibikin ini' (push) ke jejeran data paling akhir
      // yang sudah ada di memori laptop. 
      // JADI KITA TIDAK PERLU DOWNLOAD (FETCH) ULANG BUKUKU BESAR SEMUA GURU LAGI! Tabel langsung refresh.
      teachers.value.push(newTeacher)
      
    } catch (err: any) {
      // Jika backend gagal nyimpen (misal Nip kembar/kosong)
      error.value = err.message || 'Gagal menambahkan guru'
      console.error(err)
      
      // 'throw' berarti "Lempar bola apinya ke Layar (DashboardView)", biar Dashboard yang
      // memunculkan Alert atau Pop-up warna merah.
      throw err 
    } finally {
      // Matikan Loading spinner
      isLoading.value = false
    }
  }

  /**
   * ACTION 3: FUNGSI MENGEDIT 1 DATA GURU SPESIFIK BERDASAR ID.
   */
  const editTeacher = async (id: string | number, teacherData: Teacher) => {
    isLoading.value = true
    error.value = null
    try {
      // Suruh kurir merubah ke Backend (pakai metode PUT). 
      const updatedTeacher = await TeacherService.updateTeacher(id, teacherData)
      
      // Cari tahu nomer antrian keberapa (index) guru tersebut di laci memori 'teachers' array kita.
      // Rumusnya: cari indeks (findIndex) di mana 't.id' sama persis dengan 'id' yang dimodif!
      const index = teachers.value.findIndex(t => t.id === id)
      
      // Jika ketemu (tidak minus 1)...
      if (index !== -1) {
        // Langsung main Ganti (Overwrite/Timpa) data lama di urutan itu dengan data baru!
        // Sekali lagi, tabel visual akan langsung berkedip ganti teks tanpa butuh dicolok F5/Refresh.
        teachers.value[index] = updatedTeacher
      }
    } catch (err: any) {
      error.value = err.message || 'Gagal mengubah data guru'
      console.error(err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // ==========================================
  // 3. RETURN (MENGHAMPARKAN KE LUAR GUDANG)
  // ==========================================
  return {
    teachers,
    isLoading,
    error,
    fetchTeachers,
    addTeacher,
    editTeacher
  }
})
