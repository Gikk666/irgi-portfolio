import { useCallback, useRef, useState } from 'react'
import { Backpack, Gamepad2, Headphones, Keyboard, LampDesk, Monitor, Mouse, Watch } from 'lucide-react'
import { usePreviewLoop } from '../../hooks/usePreviewLoop'

const COLUMNS = 4
const ROWS = 2

const PRODUCTS = [
  { name: 'Headphones', icon: Headphones, tags: ['audio', 'gaming', 'wear'] },
  { name: 'Keyboard', icon: Keyboard, tags: ['desk', 'gaming', 'input'] },
  { name: 'Jam tangan', icon: Watch, tags: ['wear', 'travel'] },
  { name: 'Monitor', icon: Monitor, tags: ['desk', 'gaming', 'screen'] },
  { name: 'Tas ransel', icon: Backpack, tags: ['travel', 'wear', 'bag'] },
  { name: 'Mouse', icon: Mouse, tags: ['desk', 'gaming', 'input'] },
  { name: 'Lampu meja', icon: LampDesk, tags: ['desk', 'home'] },
  { name: 'Gamepad', icon: Gamepad2, tags: ['gaming', 'input'] },
]

/** Kemiripan Jaccard: jumlah tag yang sama dibagi jumlah semua tag. */
function similarity(a, b) {
  const shared = a.tags.filter((tag) => b.tags.includes(tag)).length
  return shared / new Set([...a.tags, ...b.tags]).size
}

/**
 * Ilustrasi toko dengan rekomendasi: pilih satu produk, lalu tiga produk
 * yang paling mirip ikut menyala. Garis di bawahnya adalah skor kemiripan.
 */
export default function StorePreview() {
  const rootRef = useRef(null)
  const [selected, setSelected] = useState(1)

  const draw = useCallback(({ x, y }) => {
    const column = Math.max(0, Math.min(COLUMNS - 1, Math.floor(x * COLUMNS)))
    const row = Math.max(0, Math.min(ROWS - 1, Math.floor(y * ROWS)))
    setSelected(row * COLUMNS + column)
  }, [])

  usePreviewLoop(rootRef, draw)

  const scores = PRODUCTS.map((product) => similarity(PRODUCTS[selected], product))
  const recommended = scores
    .map((score, index) => ({ score, index }))
    .filter(({ index, score }) => index !== selected && score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ index }) => index)

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Ilustrasi: memilih satu produk di toko menyalakan tiga produk yang paling mirip"
      className="grid size-full grid-cols-4 grid-rows-2 gap-2.5 p-5 md:gap-3 md:p-6"
    >
      {PRODUCTS.map(({ name, icon: Icon }, index) => {
        const state =
          index === selected ? 'selected' : recommended.includes(index) ? 'match' : 'idle'
        return (
          <div key={name} data-state={state} className="store-item">
            <Icon aria-hidden="true" strokeWidth={1.6} />
            <span className="store-score">
              <span style={{ transform: `scaleX(${index === selected ? 1 : scores[index]})` }} />
            </span>
          </div>
        )
      })}
    </div>
  )
}
