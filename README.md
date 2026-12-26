# Portofolio Irgi Riandi

Website: https://gikk666.github.io/irgi-portfolio/

Website portofolio pribadi yang dibuat dengan React, Vite, Tailwind CSS, Framer Motion, Lucide Icons, dan Three.js (untuk menampilkan model 3D dari Blender).

**Daftar isi**

1. [Menjalankan di komputer](#1-menjalankan-di-komputer)
2. [Struktur folder](#2-struktur-folder)
3. [Mengganti isi website](#3-mengganti-isi-website)
4. [Menampilkan model dari Blender](#4-menampilkan-model-dari-blender)
5. [Mengaktifkan form kontak](#5-mengaktifkan-form-kontak)
6. [Hosting](#6-hosting)
7. [Checklist isi website](#7-checklist-isi-website)
8. [Kalau ada masalah](#8-kalau-ada-masalah)

---

## 1. Menjalankan di komputer

Yang dibutuhkan: **Node.js versi 20.19 atau lebih baru** (unduh versi LTS di https://nodejs.org). Cek versinya dengan `node -v`.

```bash
npm install     # sekali saja, memasang semua dependency
npm run dev     # menjalankan website di http://localhost:5173
```

Perintah lain:

| Perintah          | Fungsinya                                               |
| ----------------- | ------------------------------------------------------- |
| `npm run build`   | Membuat versi siap online di folder `dist/`             |
| `npm run preview` | Mencoba hasil build sebelum di-deploy                   |
| `npm run lint`    | Mencari kesalahan penulisan kode                        |

## 2. Struktur folder

```
irgi-portfolio/
├── .github/workflows/        Hosting otomatis ke GitHub Pages
├── blender/                  File .blend robot contoh (buka dengan Blender 5.2+)
├── public/                   File yang dipakai apa adanya
│   ├── certificates/         Gambar sertifikat
│   ├── cv/                   CV dalam bentuk PDF
│   ├── images/               Foto profil
│   ├── projects/             Screenshot proyek
│   └── og-image.jpg          Gambar saat tautan dibagikan
├── scripts/prerender.js      Menulis isi halaman ke HTML saat build (untuk SEO)
├── src/
│   ├── data/                 ★ SEMUA ISI WEBSITE ADA DI SINI
│   │   ├── profile.js        Nama, tagline, tentang saya, kontak, CV
│   │   ├── skills.js         Teknologi
│   │   ├── projects.js       Proyek
│   │   ├── models.js         Keterangan model 3D
│   │   ├── experience.js     Pendidikan dan pengalaman
│   │   ├── certificates.js   Sertifikat
│   │   ├── highlights.js     Karakter pribadi
│   │   └── navigation.js     Menu navbar
│   ├── assets/models/        ★ Taruh file .glb dari Blender di sini
│   ├── components/
│   │   ├── sections/         Satu file untuk satu section halaman
│   │   ├── layout/           Navbar, footer, loader, kursor, back to top
│   │   ├── hero/             Nama besar dan balok 3D di hero
│   │   ├── projects/         Kartu dan jendela detail proyek
│   │   ├── previews/         Ilustrasi interaktif proyek
│   │   ├── models/           Penampil model 3D
│   │   └── ui/               Komponen kecil yang dipakai ulang (tombol, toast, ...)
│   ├── hooks/                Logika React yang dipakai ulang
│   ├── lib/                  Fungsi biasa: hash, validasi form, dan lainnya
│   ├── styles/               CSS khusus per bagian
│   ├── index.css             Warna, font, dan ukuran teks
│   ├── App.jsx               Urutan section
│   └── main.jsx              Titik awal aplikasi
├── index.html                Judul, deskripsi, dan data SEO
├── site.config.js            ★ Alamat website
└── vite.config.js
```

## 3. Mengganti isi website

Hampir semuanya cukup mengubah file di `src/data/`. Setelah disimpan, browser langsung berubah sendiri.

Nilai `null` atau daftar kosong `[]` berarti "belum diisi". Website akan menampilkan placeholder yang rapi, bukan tautan atau gambar yang rusak.

### Foto profil

1. Siapkan foto tegak (rasio 4:5, misalnya 960 x 1200 piksel) dalam format `.jpg` atau `.webp`.
2. Simpan sebagai `public/images/profile.jpg`.
3. Di `src/data/profile.js`, ubah `photo: null` menjadi `photo: '/images/profile.jpg'`.

### CV

Timpa file `public/cv/CV-Irgi-Riandi.pdf` dengan CV aslimu. File yang ada sekarang hanya CV awal yang berisi data dari website ini.

### Kontak

Di `src/data/profile.js`, bagian `contacts`:

```js
{ id: 'email', label: 'Email', value: 'nama@email.com', href: 'mailto:nama@email.com' },
{ id: 'linkedin', label: 'LinkedIn', value: 'in/namamu', href: 'https://www.linkedin.com/in/namamu' },
{ id: 'instagram', label: 'Instagram', value: '@namamu', href: 'https://www.instagram.com/namamu' },
```

### Proyek

Di `src/data/projects.js`. Contoh proyek yang sudah lengkap:

```js
{
  id: 'car-sales',
  title: 'Pengelolaan Data Penjualan Mobil',
  summary: 'Mengelola data penjualan mobil dengan database dan teknik hashing.',
  stack: ['C++', 'MySQL'],                         // teknologi yang benar-benar dipakai
  image: '/projects/car-sales.png',                // simpan di public/projects/
  preview: 'hashtable',                            // ilustrasi cadangan
  idea: 'Penjelasan di jendela Lihat Proyek.',
  demo: 'https://...',                             // null kalau belum ada
  source: 'https://github.com/Gikk666/nama-repo',  // null kalau belum ada
},
```

Menambah proyek: salin satu blok `{ ... },` lalu ubah isinya. Urutannya sama dengan urutan di halaman.

### Pengalaman, organisasi, kepanitiaan

Di `src/data/experience.js`, isi `entries` pada cabang yang sesuai. Contohnya sudah ada di komentar paling atas file itu. Cabang kosong bisa disembunyikan dengan `showEmptyBranches = false`.

### Sertifikat

1. Ubah sertifikat menjadi gambar `.webp`, `.jpg`, atau `.png`, lalu simpan di `public/certificates/`.
2. Di `src/data/certificates.js`, salin satu blok `{ ... },` dan ubah isinya.

### Warna dan font

Di `src/index.css`, bagian `@theme`. Misalnya mengganti aksen utama cukup mengubah `--color-volt`.

## 4. Menampilkan model dari Blender

Karakter, robot, tiang listrik, atau properti lain bisa langsung tampil di section **Model 3D**.

**Langkah export di Blender**

1. Buka file model di Blender dan simpan dulu.
2. Pilih objek yang ingin ditampilkan. Kalau karakternya punya rig, pilih mesh **dan** armature-nya.
3. Pastikan materialnya memakai **Principled BSDF**. Node material yang rumit tidak ikut ter-export.
4. Buka **File > Export > glTF 2.0 (.glb/.gltf)**.
5. Atur opsinya:
   - **Format**: glTF Binary (.glb)
   - **Include > Selected Objects**: centang
   - **Data > Mesh > Apply Modifiers**: centang
   - **Animation > Animation mode**: Actions (kalau modelnya punya animasi)
6. Beri nama yang jelas tanpa spasi, misalnya `tiang-listrik.glb`.
7. Simpan ke folder `src/assets/models/`.

Selesai. Modelnya langsung muncul, dan robot contoh otomatis hilang.

**Agar animasinya ikut**: beri nama setiap Action (Idle, Walk, dan seterusnya) karena nama itu yang tampil di tombol. Nama yang umum seperti Idle dan Walk otomatis diterjemahkan (lihat `clipLabels` di `src/data/models.js`). Kalau file hanya punya satu armature, semua Action ikut ter-export. Kalau armature-nya lebih dari satu, klik **Push Down** atau **Stash** di Action Editor supaya tiap Action terhubung ke rig yang benar.

**Agar tetap ringan**: usahakan satu file di bawah 5 MB. Kecilkan tekstur ke 1024 x 1024 atau 2048 x 2048.

**Mencoba model tanpa memindahkan file**: saat `npm run dev`, ada tombol **Buka file .glb** di panel 3D. File juga bisa diseret langsung ke panggungnya. Tombol ini tidak tampil di website yang sudah online.

**Menambah cerita**: isi `details` di `src/data/models.js`, misalnya:

```js
'tiang-listrik': {
  name: 'Tiang listrik',
  kind: 'Properti',
  description: 'Properti pinggir jalan untuk suasana kota kecil di game.',
  height: 2.6,
},
```

## 5. Mengaktifkan form kontak

Form sudah memeriksa isian, tetapi perlu tujuan pengiriman. Pilih salah satu:

**Cara A: layanan form (disarankan)**

1. Buat akun di https://formspree.io lalu buat form baru.
2. Salin alamatnya, bentuknya `https://formspree.io/f/xxxxxxxx`.
3. Di `src/data/profile.js`, isi `export const formEndpoint = 'https://formspree.io/f/xxxxxxxx'`.

**Cara B: aplikasi email**

Cukup isi email di `contacts`. Saat tombol dikirim, aplikasi email pengunjung terbuka dengan pesan yang sudah siap.

## 6. Hosting

### GitHub Pages (yang dipakai sekarang)

Website ini tayang di https://gikk666.github.io/irgi-portfolio/. Setiap ada perubahan di branch `main`, GitHub membangun ulang dan menayangkannya otomatis dalam 1-2 menit. Prosesnya bisa dilihat di tab **Actions**.

**Mengubah langsung di GitHub**: buka filenya (misalnya `src/data/profile.js`), klik ikon pensil, ubah isinya, lalu klik **Commit changes**.

**Mengubah dari komputer**:

```bash
git clone https://github.com/Gikk666/irgi-portfolio.git   # sekali saja
cd irgi-portfolio
npm install
npm run dev                                                # lihat hasilnya sambil mengubah

git add .
git commit -m "Update portofolio"
git push                                                   # website ikut diperbarui
```

Pengaturannya ada di repository, menu **Settings > Pages**, dengan **Source: GitHub Actions**.

### Pindah ke Vercel (opsional)

1. Buka https://vercel.com/new dan masuk dengan akun GitHub.
2. Klik **Import** pada repository `irgi-portfolio`.
3. Vercel mengenali Vite secara otomatis, jadi tidak ada yang perlu diubah. Klik **Deploy**.
4. Ganti alamat di `site.config.js` dengan alamat `.vercel.app` yang diberikan, lalu push lagi.

## 7. Checklist isi website

- [ ] Foto profil
- [ ] CV asli
- [ ] Email, LinkedIn, Instagram
- [ ] Tujuan form kontak
- [ ] Teknologi tiap proyek (`stack`)
- [ ] Tautan demo dan source code proyek
- [ ] Teks "Tentang saya" dan "Cara saya bekerja" sudah sesuai dengan dirimu
- [ ] Model 3D buatanmu sendiri
- [ ] Alamat website di `site.config.js` (kalau pindah hosting)

## 8. Kalau ada masalah

**`npm install` gagal atau muncul "Unsupported engine"**
Versi Node.js terlalu lama. Pasang versi LTS terbaru, lalu hapus folder `node_modules` dan ulangi.

**Model 3D tidak muncul**
Pastikan formatnya `.glb` (bukan `.gltf` atau `.blend`) dan berada di `src/assets/models/`. Coba buka lewat tombol **Buka file .glb** untuk memastikan filenya tidak rusak.

**Model tampil abu-abu**
Materialnya tidak memakai Principled BSDF, atau teksturnya belum terhubung ke Base Color.

**Port 5173 sudah dipakai**
Vite otomatis pindah ke port lain. Lihat alamat yang tertulis di terminal.
