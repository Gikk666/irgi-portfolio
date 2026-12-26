/**
 * Alamat file di folder public yang aman dipakai di mana saja.
 *
 * Di Vercel website berada di "/", tetapi di GitHub Pages bisa berada di
 * "/nama-repo/". Fungsi ini menambahkan awalan yang benar secara otomatis.
 */
export function asset(path) {
  if (!path || /^(https?:|blob:|data:)/.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}
