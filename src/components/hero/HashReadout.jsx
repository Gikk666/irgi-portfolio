/**
 * Keterangan kecil di kanan bawah hero: teks apa yang baru di-hash
 * dan balok nomor berapa yang menyala.
 */
export default function HashReadout({ result }) {
  return (
    <p aria-hidden="true" className="hidden min-w-0 items-center gap-3 pointer-fine:lg:flex">
      <span>Ketik apa saja, tiap huruf menyalakan satu balok</span>
      <span className="glass inline-flex min-w-[21rem] items-center justify-between gap-4 rounded-md px-3 py-1.5 tabular-nums">
        <span className="truncate text-paper">{result ? `“${result.text}”` : 'Menunggu ketikan'}</span>
        <span className={result?.collision ? 'text-lilac' : 'text-sky'}>
          {result ? `${result.collision ? 'tabrakan di' : 'balok'} ${result.cell}` : 'balok 0'}
        </span>
      </span>
    </p>
  )
}
