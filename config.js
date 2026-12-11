// =====================================================================
//  PENGATURAN  ·  CUKUP EDIT FILE INI SAJA
//  (index.html & dapur.html tidak perlu diubah)
// =====================================================================

// ---------------------------------------------------------------------
//  1) NAMA & SLOGAN USAHAMU
// ---------------------------------------------------------------------
export const NAMA_USAHA = "MartabOom";
export const SLOGAN     = "Manisnya Martabak Bikin Mood Kamu Auto bOom!";

// ---------------------------------------------------------------------
//  2) CONFIG FIREBASE MILIKMU
//     Firebase Console -> Project Settings -> Your apps -> </> (Web)
//     Salin isinya ke bawah ini, ganti semua yang "ISI..."
// ---------------------------------------------------------------------
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
    apiKey: "AIzaSyAb8pN3Zic8Cn_0VWMh7OkyiIvsXsi-PJ8",
    authDomain: "martaboom-1d442.firebaseapp.com",
    projectId: "martaboom-1d442",
    storageBucket: "martaboom-1d442.firebasestorage.app",
    messagingSenderId: "544750227252",
    appId: "1:544750227252:web:c63e8916bf76cb6e601f61",
    measurementId: "G-JT4B71FLCY"
  };

// ---------------------------------------------------------------------
//  3) DAFTAR PRODUK
//     - nama & harga: ketik bebas
//     - gambar: taruh foto di folder img/ lalu tulis "img/namafile.jpg".
//               Kalau dikosongi "", yang tampil emoji-nya.
// ---------------------------------------------------------------------
export const PRODUK = [
  { nama: "Martabak Cokelat", harga: 25000, gambar: "img/cokelat.jpg", emoji: "🍫" },
  { nama: "Martabak Keju", harga: 28000, gambar: "img/cokelat.jpg", emoji: "🧀" },
  { nama: "Martabak Kacang", harga: 27000, gambar: "img/cokelat.jpg", emoji: "🥜" },
  { nama: "Martabak Pandan Cokelat Susu", harga: 28000, gambar: "img/pandan.jpg", emoji: "🍵" },
  { nama: "Martabak Pandan Keju", harga: 29000, gambar: "img/pandan.jpg", emoji: "🧀" },
  { nama: "Martabak Pandan Keju Kacang", harga: 29500, gambar: "img/pandan.jpg", emoji: "🥜" },
  { nama: "Martabak Pandan Keju Cokelat", harga: 29500, gambar: "img/pandan.jpg", emoji: "🍫" },
  { nama: "Martabak Red Velvet Kacang Cokelat", harga: 27000, gambar: "img/redvelvet.jpg", emoji: "🍓" },
  { nama: "Martabak Red Velvet Keju Susu", harga: 25000, gambar: "img/redvelvet.jpg", emoji: "🧀" },
  { nama: "Martabak Red Velvet Keju Cokelat Susu", harga: 27500, gambar: "img/redvelvet.jpg", emoji: "🍫" },
  { nama: "Martabak Red Velvet Keju Kacang Susu", harga: 28500, gambar: "img/redvelvet.jpg", emoji: "🥜" },
];