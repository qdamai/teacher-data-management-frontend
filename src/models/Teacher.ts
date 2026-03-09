/**
 * =========================================================================
 * CETAK BIRU DATA GURU (models/Teacher.ts)
 * =========================================================================
 * File ini berisi 'Interface' TypeScript. Apa itu Interface?
 * Interface adalah KONTRAK atau CETAKAN BENTUK DATA. 
 * 
 * Kalau kita bilang sebuah variabel itu tipenya `Teacher`, maka TypeScript
 * akan BERTINDAK TEGAS dan memastikan variabel tersebut WAJIB punya `nip`, 
 * `name`, `subject`, dan sebagainya. Kalau ada yang kurang atau salah ketik 
 * (misal `namE` padahal harusnya `name`), hurufnya akan bergaris bawah merah!
 * Ini mencegah aplikasi kita hancur (error) karena data yang masuk tidak lengkap.
 */

// ==========================================
// CETAKAN UNTUK DATA ADMIN PELOGIN
// ==========================================
// Interface ini mengatur bentuk data si Admin pengguna aplikasi.
export interface UserAdmin {
  id: number;           // Nomor ID unik (pasti angka).
  username: string;     // Nama akun (pasti teks).
  password?: string;    // Ada tanda TANYA (?) berarti "Opsional". Boleh diisi teks, boleh kosong.
  role: string;         // Level perannya (misal: "ROLE_ADMIN").
}

// ==========================================
// CETAKAN UTAMA UNTUK DATA GURU
// ==========================================
// Interface ini dipakai di mana-mana: di Gudang Data (Pinia), di Form Tambah,
// di Tabel Dashboard, hingga di Kurir Pengirim Axios.
export interface Teacher {
  // 1. ID GURU 
  // Opsional (?) karena saat pendaftaran guru pertama kali, dia belum punya ID.
  // ID baru akan diberikan secara gaib oleh Backend (Database) ketika sudah tersimpan.
  // Bisa menampung angka (number) ATAU teks panjang (string).
  id?: number | string;       
  
  // 2. NIP (Nomor Induk Pegawai)
  // Wajib diisi TEKS. Padahal Nomor, kenapa teks? Karena NIP biasanya 
  // sangat panjang (18 digit) dan tidak akan pernah dijumlah/dikurangi secara matematika.
  nip: string;                
  
  // 3. NAMA LENGKAP
  // Wajib teks biasa.
  name: string;               

  // 4. MATA PELAJARAN
  // Wajib teks biasa.
  subject: string;            
  
  // 5. IDENTITAS ADMIN PEMBUAT
  // Menyimpan SIAPA admin yang mendaftarkan guru ini. Formatnya memanggil cetakan UserAdmin.
  // Boleh bernilai null (kosong) kalau datanya tiba-tiba hilang/tidak diketahui.
  admin: UserAdmin | null;    
  
  // 6. STATUS KEAKTIFAN
  // Hanya menerima nilai kembar dua: `true` (Aktif) atau `false` (Non-Aktif/Dihapus).
  active: boolean;            
}
