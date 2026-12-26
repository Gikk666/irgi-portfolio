/**
 * SERTIFIKAT
 * ----------
 * Menambah sertifikat:
 * 1. Simpan gambarnya (.webp, .jpg, atau .png) di public/certificates/
 * 2. Salin satu blok di bawah ini, lalu ubah isinya
 *
 * title    Nama sertifikat atau acaranya
 * issuer   Lembaga yang menerbitkan
 * date     Tanggal pada sertifikat
 * number   Nomor sertifikat (null = tidak ditampilkan)
 * text     Keterangan singkat, misalnya peranmu di acara itu
 * image    Gambar ukuran penuh
 * preview  Gambar kecil untuk kartu (null = memakai `image`)
 */
export const certificates = [
  {
    id: 'cyber-connect-2026',
    title: 'Cyber Connect 2026: Seminar Cybersecurity',
    issuer: 'ERC Universitas Riau dan CSIRT Politeknik Caltex Riau',
    date: 'Mei 2026',
    number: '217/02/SRTF/Panpel-SeminarCSIRT/ERC-UNRI/KE/V/2026',
    text: 'Peserta seminar berjudul “Human VS Machine”.',
    image: '/certificates/cyber-connect-2026.webp',
    preview: '/certificates/cyber-connect-2026-900.webp',
  },
  {
    id: 'applied-microsoft-office',
    title: 'Applied Microsoft Office',
    issuer: 'Trust Training Partners',
    date: '24 Januari 2026',
    number: '26FEA0049',
    text: 'Menyelesaikan program Accelerated Competency Training and Certification, hasil kerja sama dengan Universitas Islam Riau.',
    image: '/certificates/applied-microsoft-office.webp',
    preview: '/certificates/applied-microsoft-office-900.webp',
  },
  {
    id: 'techno-fest-uir',
    title: 'Techno Fest UIR Vol. 1: Pameran IT',
    issuer: 'Himpunan Mahasiswa Teknik Informatika UIR',
    date: '30 September–2 Oktober 2025',
    number: 'SNTI-UIR/2025/240',
    text: 'Peserta acara bertema “AI Sebagai Partner Belajar dan Berkarya: Meningkatkan Potensi, Bukan Menggantikan Manusia”.',
    image: '/certificates/techno-fest-uir.webp',
    preview: '/certificates/techno-fest-uir-900.webp',
  },
]
