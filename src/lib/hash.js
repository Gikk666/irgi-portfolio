/**
 * Fungsi hash FNV-1a (32-bit).
 *
 * Teks apa pun diubah menjadi satu angka. Teks yang sama selalu menghasilkan
 * angka yang sama, tetapi beda satu huruf saja hasilnya berubah total.
 *
 * Contoh:
 *   fnv1a('Game')  -> 3262522151
 *   fnv1a('Games') -> 1945738556
 */
export function fnv1a(text) {
  let hash = 0x811c9dc5

  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }

  return hash >>> 0 // pastikan hasilnya bilangan positif
}

/**
 * Nomor "bucket" untuk sebuah teks, persis seperti pada hash table.
 *
 * Dua teks berbeda bisa jatuh di bucket yang sama, namanya collision:
 *   bucketOf('Game', 529)      -> 349
 *   bucketOf('Pekanbaru', 529) -> 349
 */
export function bucketOf(text, bucketCount) {
  return fnv1a(text) % bucketCount
}

/**
 * Jeda animasi berdasarkan hash, bukan urutan 1-2-3.
 * Dipakai supaya kumpulan elemen muncul acak tetapi selalu konsisten.
 */
export function hashDelay(text, maxDelay = 0.5) {
  return ((fnv1a(text) % 1000) / 1000) * maxDelay
}
