/**
 * PROYEK
 * ------
 * title    Nama proyek
 * summary  Deskripsi singkat di kartu
 * stack    Teknologi yang dipakai. Kosongkan [] kalau belum pasti.
 * image    Screenshot, simpan di public/projects/ lalu tulis '/projects/nama.png'.
 *          Selama null, ilustrasi interaktif dari `preview` yang tampil.
 * preview  'recommender' | 'hashtable' | 'horror' | 'store'
 * idea     Penjelasan di jendela "Lihat Proyek"
 * demo     Tautan website atau game yang bisa dicoba (null = belum ada)
 * source   Tautan repository GitHub (null = belum ada)
 */
export const projects = [
  {
    id: 'ai-recommendation',
    title: 'Sistem Rekomendasi Berbasis AI',
    summary: 'Sistem yang memakai kecerdasan buatan untuk menyarankan item yang relevan.',
    stack: [],
    image: null,
    preview: 'recommender',
    idea: 'Item dan pengguna digambarkan sebagai titik di ruang yang sama. Titik yang paling dekat adalah tebakan terbaik untuk pilihan berikutnya, jadi rekomendasi yang bagus sebenarnya soal jarak.',
    demo: null,
    source: null,
  },
  {
    id: 'car-sales',
    title: 'Pengelolaan Data Penjualan Mobil',
    summary: 'Mengelola data penjualan mobil dengan database dan teknik hashing.',
    stack: ['Database', 'Hashing'],
    image: null,
    preview: 'hashtable',
    idea: 'Fungsi hash mengubah kunci setiap data menjadi nomor bucket, jadi satu penjualan bisa ditemukan tanpa membaca seluruh tabel. Kalau dua kunci jatuh di bucket yang sama, keduanya membentuk rantai pendek.',
    demo: null,
    source: null,
  },
  {
    id: 'horror-game',
    title: 'Pengembangan Game Horor',
    summary: 'Proyek game horor yang dikembangkan dengan Scratch atau Unity.',
    stack: ['Scratch atau Unity'],
    image: null,
    preview: 'horror',
    idea: 'Dalam game horor, hal yang tidak terlihat justru paling menegangkan. Satu lingkaran cahaya kecil sudah cukup untuk membuat lorong biasa terasa janggal.',
    demo: null,
    source: null,
  },
  {
    id: 'ecommerce',
    title: 'Toko Online dengan Rekomendasi Produk',
    summary: 'Website penjualan yang dilengkapi fitur rekomendasi produk.',
    stack: [],
    image: null,
    preview: 'store',
    idea: 'Pilih satu produk, lalu toko mengurutkan produk lain dari yang paling banyak kesamaannya. Makin mirip, makin tinggi posisinya.',
    demo: null,
    source: null,
  },
]
