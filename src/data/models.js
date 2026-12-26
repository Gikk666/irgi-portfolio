/**
 * MODEL 3D (karakter dan properti dari Blender)
 * ---------------------------------------------
 * Cukup taruh file .glb di folder src/assets/models/, model langsung muncul
 * di website. Namanya diambil dari nama file: "tiang-listrik.glb" menjadi
 * "Tiang listrik".
 *
 * Mau menambah cerita atau mengatur animasinya? Isi `details` di bawah.
 * Nama kuncinya harus sama dengan nama file tanpa ".glb".
 *
 * name         Nama yang tampil
 * kind         'Karakter', 'Properti', atau jenis lain
 * description  Cerita singkat tentang modelnya
 * defaultClip  Animasi yang berjalan terus (kosong = animasi pertama)
 * greeting     Animasi yang dimainkan sekali saat pertama terlihat
 * lookBone     Nama tulang kepala yang mengikuti kursor
 * height       Tinggi di panggung, normalnya 2 (tiang boleh 2.6, benda kecil 1.2)
 * sample       true = model contoh, otomatis hilang begitu ada modelmu sendiri
 */
const details = {
  'sample-robot': {
    name: 'Robot balok',
    kind: 'Karakter',
    description:
      'Karakter contoh untuk menunjukkan kemampuan penampil ini. Nanti diganti model Blender buatan saya.',
    defaultClip: 'Idle',
    greeting: 'Wave',
    lookBone: 'Head',
    sample: true,
  },

  // Contoh untuk modelmu sendiri:
  // 'tiang-listrik': {
  //   name: 'Tiang listrik',
  //   kind: 'Properti',
  //   description: 'Properti pinggir jalan untuk suasana kota kecil di game.',
  //   height: 2.6,
  // },
}

/**
 * Terjemahan nama animasi untuk tombol. Nama di kiri adalah nama Action di
 * Blender. Action yang tidak ada di daftar ini tampil dengan nama aslinya.
 */
const clipLabels = {
  Idle: 'Diam',
  Walk: 'Jalan',
  Run: 'Lari',
  Jump: 'Lompat',
  Wave: 'Melambai',
  Dance: 'Menari',
}

export const clipLabel = (name) => clipLabels[name] ?? name

// Vite mencari semua file .glb di folder ini secara otomatis.
const files = import.meta.glob('../assets/models/*.glb', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** 'tiang-listrik' -> 'Tiang listrik' */
export function nameFromFile(id) {
  const words = id.replace(/[-_]+/g, ' ').trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

const order = Object.keys(details)
const position = (id) => (order.includes(id) ? order.indexOf(id) : order.length)

const allModels = Object.entries(files)
  .map(([path, url]) => {
    const id = path.split('/').pop().replace(/\.glb$/i, '')
    return { id, url, name: nameFromFile(id), ...details[id] }
  })
  .sort((a, b) => position(a.id) - position(b.id) || a.id.localeCompare(b.id))

const ownModels = allModels.filter((model) => !model.sample)

export const models = ownModels.length > 0 ? ownModels : allModels
