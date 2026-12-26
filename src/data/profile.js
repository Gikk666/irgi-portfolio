/**
 * DATA PRIBADI
 * ------------
 * Hampir semua teks tentang dirimu ada di sini.
 * Nilai `null` artinya "belum diisi": website otomatis menampilkan
 * placeholder yang rapi, jadi tidak ada tautan atau gambar yang rusak.
 */

export const profile = {
  name: 'Irgi Riandi',
  role: 'Mahasiswa Teknik Informatika & Calon Developer',
  tagline:
    'Saya suka membongkar cara kerja sesuatu, lalu membuat versi saya sendiri: aplikasi, pengolah data, sampai game.',

  // Teks yang diketik bergantian di hero.
  exploring: [
    'Pengembangan Software',
    'Kecerdasan Buatan',
    'Pengembangan Web',
    'Pengembangan Game',
    'Manajemen Database',
  ],

  // Simpan foto di public/images/, lalu tulis '/images/profile.jpg'.
  photo: null,

  // Ganti file PDF di public/cv/ dengan CV aslimu (nama file boleh tetap sama).
  cv: '/cv/CV-Irgi-Riandi.pdf',
}

export const about = {
  lead: 'Saya mahasiswa Teknik Informatika di Universitas Islam Riau. Saya paling cepat belajar saat tahu kenapa sesuatu bisa bekerja, lalu membuatnya sendiri.',
  paragraphs: [
    'Yang menarik saya ke bidang ini adalah keinginan menciptakan sesuatu, terutama game. Dari situ rasa penasarannya melebar: ke kode di balik halaman web, tabel di balik aplikasi, dan model yang menentukan rekomendasi berikutnya.',
    'Perjalanan saya masih di awal. Saya memilih proyek kecil, membuatnya, menemukan kesalahannya, lalu mencoba lagi sampai mengerti apa yang keliru.',
  ],
  facts: [
    { label: 'Universitas', value: 'Universitas Islam Riau' },
    { label: 'Fakultas', value: 'Teknik' },
    { label: 'Program studi', value: 'Teknik Informatika' },
    { label: 'Angkatan', value: '2025' },
    { label: 'Lokasi', value: 'Pekanbaru, Indonesia' },
  ],
  interests: [
    {
      title: 'Pengembangan Software',
      text: 'Mengubah masalah yang rumit menjadi program dengan langkah yang jelas.',
    },
    {
      title: 'Kecerdasan Buatan',
      text: 'Bagaimana mesin belajar dari contoh sampai bisa menebak dengan tepat.',
    },
    {
      title: 'Pengembangan Web',
      text: 'Halaman yang cepat dimuat, enak dibaca, dan pas di semua layar.',
    },
    {
      title: 'Pengembangan Game',
      text: 'Mekanisme yang unik, cerita yang berbobot, dan tantangan yang bikin berpikir.',
    },
    {
      title: 'Manajemen Database',
      text: 'Menyimpan data supaya jawabannya cukup dicari sekali.',
    },
    {
      title: 'Inovasi Teknologi',
      text: 'Alat-alat baru dan masalah sehari-hari yang bisa dibantunya.',
    },
  ],
}

/**
 * Kontak. Isi `value` (teks yang tampil) dan `href` (alamat tautannya).
 * Contoh email   : value: 'nama@email.com', href: 'mailto:nama@email.com'
 * Contoh LinkedIn: value: 'in/irgi-riandi', href: 'https://www.linkedin.com/in/irgi-riandi'
 */
export const contacts = [
  { id: 'email', label: 'Email', value: null, href: null },
  { id: 'github', label: 'GitHub', value: 'Gikk666', href: 'https://github.com/Gikk666' },
  { id: 'linkedin', label: 'LinkedIn', value: null, href: null },
  { id: 'instagram', label: 'Instagram', value: null, href: null },
]

/**
 * Tujuan form kontak, misalnya dari Formspree: 'https://formspree.io/f/xxxxxxxx'.
 * Kalau masih null tetapi email sudah diisi, form akan membuka aplikasi email.
 */
export const formEndpoint = null
