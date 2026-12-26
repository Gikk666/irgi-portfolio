import Monogram from '../ui/Monogram'

/**
 * Loading screen singkat (sekitar 1 detik).
 *
 * Seluruh animasinya memakai CSS, jadi pasti hilang sendiri walaupun
 * JavaScript lambat. Pada kunjungan berikutnya di sesi yang sama, loader
 * dilewati (lihat skrip kecil di index.html).
 */
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <Monogram animated className="size-20 text-ice" />
    </div>
  )
}
