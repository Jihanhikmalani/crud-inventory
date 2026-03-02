// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// GANTI DENGAN FIREBASE CONFIG ANDA
const firebaseConfig = {
  apiKey: "AIzaSyA2uMQ-SO6cfFcAmoKbaBNDh_N34TYU68o",
  authDomain: "insancemerlang-c6ff2.firebaseapp.com",
  projectId: "insancemerlang-c6ff2",
  storageBucket: "insancemerlang-c6ff2.firebasestorage.app",
  messagingSenderId: "996228614767",
  appId: "1:996228614767:web:715bac465789728e9b9b9a"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const barangCollection = collection(db, "barang")

// fungsi untuk menampilkan daftar barang
export async function tampilkanDaftarBarang() {
  // ambil snapshot data dari koleksi barang
  const snapshot = await getDocs(barangCollection)
  
  // ambil elemen tabel data
  const tabel = document.getElementById("tabelData")
  
  // kosongkan isi tabel
  tabel.innerHTML = ""
  
  // loop setiap dokumen dalam snapshot 
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data
    const data = doc.data()
    const id = doc.id
    
    // buat elemen baris baru
    const baris = document.createElement("tr")
    const kolomNourut = document.createElement('td')
    kolomNourut.textContent = tabel.rows.length+1
    
    // buat elemen kolom untuk NIS
    const kolomNamaBarang = document.createElement("td")
    kolomNamaBarang.textContent = data.namaBarang
    
    // buat elemen kolom untuk nama
    const kolomHarga = document.createElement("td")
    kolomHarga.textContent = data.harga
    
    //bual elemen kolom untuk kelas
    const kolomStok = document.createElement("td")
    kolomStok.textContent = data.stok
    
    // buat elemen kolom untuk aksi
    const kolomAksi = document.createElement("td")
    
    //buat tombol edit
    const tombolEdit = document.createElement("a")
    tombolEdit.textContent = "edit"
    tombolEdit.href = "edit.html?id=" + id
    tombolEdit.className = "button edit"
    
    //buat tombol hapus
    const tombolHapus = document.createElement("button")
    tombolHapus.textContent = "Hapus"
    tombolHapus.className = "button delete"
    tombolHapus.onclick = async () => {
      await hapusBarang(id)
    }
    
    //tambahkan elemen ke dalam kolom Aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)
    
    //tambah kolom ke dalam baris
    baris.appendChild(kolomNourut)
    baris.appendChild(kolomNamaBarang)
    baris.appendChild(kolomHarga)
    baris.appendChild(kolomStok)
    baris.appendChild(kolomAksi)
    
    //tambahkan baris ke dalam tabel
    tabel.appendChild(baris)
  })
}

//fungsi untuk menambah data siswa
export async function tambahDataBarang() {
  //ambil nilai dari form
  const namaBarang = document.getElementById('namaBarang').value
  const harga = document.getElementById('harga').value
  const stok = document.getElementById('stok').value
  
  
  //tambahkan data ke firestore
  await addDoc(barangCollection, {
    namaBarang: namaBarang,
    harga: harga,
    stok: stok
  })
  
  //alihkan ke halaman daftar siswa
  window.location.href = 'daftar.html'
}

//fungsi untuk menghapus daftar siswa
export async function hapusBarang(id) {
  //konfrimasi sebelum menghapus
  if (!confirm("yakin ingin menghapus data barang?")) return
  //menghapus dokumen siswa berdasarkan id
  await deleteDoc(doc(db, "barang", id))
  //refsesh daftar siswa
  await tampilkanDaftarBarang()
  
}

// fungsi untuk mengambil data siswa berdasarkan id
export async function ambilDataBarang(id) {
  const docRef = doc(db, "barang", id)
  const docSnap = await getDoc(docRef)
  
  return await docSnap.data()
}

// fungsi untuk mengubah data siswa
export async function ubahDataBarang(id, namaBarang, harga, stok) {
  await updateDoc(doc(db, "barang", id), {
    namaBarang: namaBarang,
    harga: harga,
    stok: stok
  })
  
  // alihkan ke halaman daftar siswa 
  window. location. href = 'daftar.html'
}
