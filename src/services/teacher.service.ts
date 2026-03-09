/**
 * =========================================================================
 * JASA PELAYAN DATA (teacher.service.ts)
 * =========================================================================
 * File ini ibarat buku menu restoran. 
 * Semua jenis pesanan (Permintaan ambil guru, tambah guru, ubah data) 
 * ditulis di sini. File ini HANYA peduli soal ngomong dan manggil API,
 * ia tidak peduli soal UI atau animasi.
 * Hal ini membuat kode Vue kita jauh lebih bersih (Separation of Concerns).
 */

// 1. MENGIMPOR MOBIL KURIR
// Memanggil mobil 'api' yang sudah kita rakit di file api.ts sebelumnya.
import api from './api'

// 2. MENGIMPOR CETAKAN DATA
// Memanggil cetakan TypeScript Guru agar tidak salah format data.
import type { Teacher } from '../models/Teacher'

/**
 * Membungkus semua fungsi terkait API Guru ke dalam satu objek bernama Server 'TeacherService'.
 */
export const TeacherService = {
  
  // ==========================================
  // METODE 1: MENGAMBIL SEMUA GURU (GET)
  // ==========================================
  /**
   * Promise<Teacher[]> artinya: "Saya berjanji, kalau ini sukses, hasilnya
   * akan berupa Jejeran Data (Array) kumpulan Guru."
   */
  async getAllTeachers(): Promise<Teacher[]> {
    // Minta kurir (api) pakai metode pencarian .get() ke alamat dasar (kosong berarti '/' saja).
    // Teks di dalam <{...}> adalah caracara kita memberi tahu Axios:
    // "Hai Axios, backend Spring Boot saya membalasnya selalu dibungkus
    // dengan status, message, dan data. Jangan sampai kaget ya!"
    const response = await api.get<{status: boolean, message: string, data: Teacher[]}>('')
    
    // Axios akan meletakkan SEMUA isi balasan dari internet ke dalam kunci '.data'.
    // Sementara itu, Backend Spring Boot kita membungkusnya LAGI ke dalam properti 'data'.
    // Jadi membukanya harus dua lapis: response.data (buka Axios) .data (buka bungkusan Springboot).
    return response.data.data 
  },

  // ==========================================
  // METODE 2: MENAMBAHKAN GURU BARU (POST)
  // ==========================================
  /**
   * Menerima variabel 'teacherData' (Objek yang diketik user di form Modal).
   */
  async createTeacher(teacherData: Teacher): Promise<Teacher> {
    // Minta kurir pakai metode .post() yang artinya "Saya mau MENGIRIM / MENABUNG sesuatu".
    // Bawa paket bernama 'teacherData' dan taruh di bagasi mobil.
    const response = await api.post<{status: boolean, message: string, data: Teacher}>('', teacherData)
    
    // Kembalikan wujud guru yang BARU SAJA selesai dibuat oleh database ke Gudang (Store).
    return response.data.data
  },

  // ==========================================
  // METODE 3: MEMPERBARUI GURU LAMA (PUT)
  // ==========================================
  /**
   * Menerima 2 variabel: Siapa yang diubah ('id'), dan apa data barunya ('teacherData').
   */
  async updateTeacher(id: string | number, teacherData: Teacher): Promise<Teacher> {
    // Minta kurir pakai metode .put() yang artinya "Saya mau MENGEDIT / MENIMPA sesuatu".
    // Rutenya bukan ke '/' lagi, melainkan spesifik '/1' atau '/5' tergantung ID-nya (`/${id}`).
    const response = await api.put<{status: boolean, message: string, data: Teacher}>(`/${id}`, teacherData)
    
    // Kembalikan wujud guru yang sudah direvisi ke Gudang (Store).
    return response.data.data
  }

  // ==========================================
  // METODE 4: MENGHAPUS GURU (DELETE) - TIDAK ADA!
  // ==========================================
  // Catatan: Proyek ini menggunakan sistem "Soft Delete".
  // Guru tidak pernah dimusnahkan dari muka bumi (database). 
  // Melainkan hanya mengganti status aktifnya `active: false` lewat fungsi PUT (update) di atas.
}
