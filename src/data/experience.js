/**
 * PENDIDIKAN DAN PENGALAMAN
 * -------------------------
 * Tampilannya meniru cabang (branch) di Git: pendidikan adalah cabang utama,
 * kegiatan lain bercabang darinya.
 *
 * Mengisi pengalaman: tambahkan objek ke dalam `entries`, contohnya
 *
 *   entries: [
 *     {
 *       title: 'Anggota Divisi Acara',
 *       place: 'Himpunan Mahasiswa Teknik Informatika',
 *       period: '2026–Sekarang',
 *       text: 'Menyusun rundown dan mendampingi pembicara.',
 *     },
 *   ],
 *
 * Cabang yang masih kosong tampil dengan garis putus-putus. Kalau ingin
 * menyembunyikannya, ubah showEmptyBranches menjadi false.
 */
export const showEmptyBranches = true

export const education = {
  title: 'Universitas Islam Riau',
  place: 'Teknik Informatika, Fakultas Teknik',
  period: '2025–Sekarang',
  text: 'Cabang utama dimulai di sini.',
}

export const branches = [
  {
    id: 'akademik',
    label: 'Aktivitas akademik',
    emptyText: 'Belum ada isi. Workshop, lomba, dan riset akan bercabang di sini.',
    entries: [
      {
        title: 'Cyber Connect 2026: Seminar Cybersecurity',
        place: 'ERC Universitas Riau dan CSIRT Politeknik Caltex Riau',
        period: 'Mei 2026',
        text: 'Peserta seminar “Human VS Machine”.',
      },
      {
        title: 'Applied Microsoft Office',
        place: 'Trust Training Partners dan Universitas Islam Riau',
        period: 'Jan 2026',
        text: 'Program pelatihan dan sertifikasi.',
      },
      {
        title: 'Techno Fest UIR Vol. 1: Pameran IT',
        place: 'Himpunan Mahasiswa Teknik Informatika UIR',
        period: 'Sep–Okt 2025',
        text: 'Peserta.',
      },
    ],
  },
  {
    id: 'organisasi',
    label: 'Organisasi',
    emptyText: 'Belum ada isi. Peran di organisasi mahasiswa akan bercabang di sini.',
    entries: [],
  },
  {
    id: 'kepanitiaan',
    label: 'Kepanitiaan',
    emptyText: 'Belum ada isi. Kepanitiaan acara akan bercabang di sini.',
    entries: [],
  },
]
