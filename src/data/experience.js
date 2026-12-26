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
  {
    id: 'akademik',
    label: 'Aktivitas akademik',
    emptyText: 'Belum ada isi. Workshop, lomba, dan riset akan bercabang di sini.',
    entries: [],
  },
]
