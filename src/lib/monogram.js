/**
 * Inisial "IR" dalam kotak 5 x 5.
 * Pola ini dipakai di logo, loading screen, dan balok 3D pada hero,
 * jadi cukup ubah di sini kalau ingin mengganti inisial.
 */
export const MONOGRAM = [
  '# ## ',
  '# # #',
  '# ## ',
  '# # #',
  '# # #',
]

export const MONOGRAM_SIZE = MONOGRAM.length

/** Daftar kotak yang terisi: [{ x: 0, y: 0 }, ...] */
export const MONOGRAM_CELLS = MONOGRAM.flatMap((row, y) =>
  [...row].flatMap((char, x) => (char === '#' ? [{ x, y }] : [])),
)

/** Apakah kotak (x, y) termasuk bagian dari huruf? */
export function isMonogramCell(x, y) {
  return MONOGRAM[y]?.[x] === '#'
}
