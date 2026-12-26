/**
 * TEKNOLOGI
 * ---------
 * `token` adalah potongan yang benar-benar diketik saat memakai alat itu
 * (misalnya "SELECT" untuk SQL), jadi tiap kotak punya ciri khas sendiri.
 *
 * Sengaja tidak ada persentase kemampuan: angkanya tidak bisa dibuktikan,
 * sedangkan proyek bisa.
 *
 * Menambah teknologi: salin satu baris, ubah isinya, selesai.
 */
export const skillGroups = [
  {
    id: 'programming',
    label: 'Pemrograman',
    items: [
      { name: 'C++', token: 'std::', text: 'Bahasa terkompilasi untuk program cepat, struktur data, dan algoritma.' },
      { name: 'Python', token: 'def', text: 'Bahasa yang mudah dibaca untuk skrip, olah data, dan machine learning.' },
      { name: 'SQL', token: 'SELECT', text: 'Bahasa untuk bertanya kepada database.' },
    ],
  },
  {
    id: 'development',
    label: 'Pengembangan',
    items: [
      { name: 'HTML', token: '</>', text: 'Kerangka dan makna sebuah halaman web.' },
      { name: 'CSS', token: '{ }', text: 'Tata letak, warna, huruf, dan gerak di browser.' },
      { name: 'JavaScript', token: '=>', text: 'Perilaku dan interaksi di halaman web.' },
    ],
  },
  {
    id: 'tools',
    label: 'Alat bantu',
    items: [
      { name: 'Visual Studio Code', token: 'Ctrl P', text: 'Editor kode dengan ekstensi dan terminal bawaan.' },
      { name: 'Git', token: 'commit', text: 'Riwayat versi untuk setiap perubahan proyek.' },
      { name: 'GitHub', token: 'push', text: 'Tempat menyimpan, membagikan, dan meninjau kode.' },
      { name: 'Google Colab', token: '[ 1 ]', text: 'Notebook Python yang berjalan di browser.' },
      { name: 'MySQL', token: 'JOIN', text: 'Database relasional untuk data terstruktur.' },
      { name: 'Unity', token: 'Update()', text: 'Game engine 2D dan 3D dengan skrip C#.' },
      { name: 'Blender', token: 'G X 2', text: 'Pemodelan, rigging, dan animasi 3D.' },
    ],
  },
]
