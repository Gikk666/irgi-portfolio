/**
 * KARAKTER PRIBADI
 * ----------------
 * Setiap sifat punya susunan 8 balok sendiri. `blocks` berisi posisi
 * [x, y, z]: x ke kanan bawah, y ke kiri bawah, z ke atas.
 * Jumlahnya harus selalu 8 supaya balok bisa berpindah dari satu bentuk
 * ke bentuk berikutnya.
 *
 * accent  nomor balok (mulai dari 0) yang berwarna ungu
 * eyes    nomor balok yang diberi mata
 * core    posisi inti bercahaya, di luar 8 balok tadi
 */
export const highlights = [
  {
    id: 'problem-solver',
    title: 'Pemecah Masalah',
    text: 'Masalah besar saya bagi menjadi bagian kecil yang bisa dites satu per satu, lalu saya satukan lagi.',
    shape: 'Kubus yang balok terakhirnya hampir terpasang',
    blocks: [
      [0, 0, 0],
      [1, 0, 0],
      [0, 1, 0],
      [1, 1, 0],
      [0, 0, 1],
      [1, 0, 1],
      [0, 1, 1],
      [1, 1, 2.15],
    ],
    accent: [7],
  },
  {
    id: 'continuous-learner',
    title: 'Pembelajar Tekun',
    text: 'Saya tidak selalu langsung paham, dan itu tidak apa-apa. Saya coba lagi sampai mengerti.',
    shape: 'Tangga yang terus menanjak',
    blocks: [
      [0, 1.5, 0],
      [1, 1.5, 0],
      [0, 0.5, 0.65],
      [1, 0.5, 0.65],
      [0, -0.5, 1.3],
      [1, -0.5, 1.3],
      [0, -1.5, 1.95],
      [1, -1.5, 1.95],
    ],
    accent: [6, 7],
  },
  {
    id: 'creative-thinker',
    title: 'Pemikir Kreatif',
    text: 'Bahan yang sama bisa menjadi sesuatu yang belum terpikirkan. Biasanya justru versi itu yang paling seru.',
    shape: 'Anjing kecil dari balok yang sama',
    blocks: [
      [-1, 0.5, 0],
      [1, 0.5, 0],
      [-1, 0.5, 1],
      [0, 0.5, 1],
      [1, 0.5, 1],
      [-2, 0.5, 1.45],
      [1, 0.5, 2],
      [2, 0.5, 2],
    ],
    accent: [6, 7],
    eyes: 7,
  },
  {
    id: 'technology-enthusiast',
    title: 'Penggemar Teknologi',
    text: 'Rakitan PC, game engine, alat baru: kalau ada cara kerjanya, saya ingin lihat isinya.',
    shape: 'Balok mengelilingi inti yang menyala, seperti chip',
    blocks: [
      [-0.5, -0.5, 0.4],
      [0.5, -0.5, 0.4],
      [1.5, -0.5, 0.4],
      [-0.5, 0.5, 0.4],
      [1.5, 0.5, 0.4],
      [-0.5, 1.5, 0.4],
      [0.5, 1.5, 0.4],
      [1.5, 1.5, 0.4],
    ],
    core: [0.5, 0.5, 0.75],
    accent: [],
  },
]
