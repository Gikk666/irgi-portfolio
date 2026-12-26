import { useCallback, useId, useRef } from 'react'
import { usePreviewLoop } from '../../hooks/usePreviewLoop'
import { fnv1a } from '../../lib/hash'

const WIDTH = 480
const HEIGHT = 300
const NEIGHBOURS = 5

// Posisi item terlihat acak tetapi selalu sama, karena dihitung dari hash.
const ITEMS = Array.from({ length: 58 }, (_, index) => ({
  x: 24 + (fnv1a(`rx${index}`) % (WIDTH - 48)),
  y: 22 + (fnv1a(`ry${index * 7}`) % (HEIGHT - 44)),
}))

/**
 * Ilustrasi sistem rekomendasi (k-nearest neighbours):
 * kotak putih adalah pengguna, 5 item terdekat menjadi rekomendasinya.
 */
export default function RecommenderPreview() {
  const haloId = useId()
  const rootRef = useRef(null)
  const haloRef = useRef(null)
  const userRef = useRef(null)
  const lineRefs = useRef([])
  const itemRefs = useRef([])

  const draw = useCallback(({ x, y }) => {
    const user = { x: x * WIDTH, y: y * HEIGHT }
    const nearest = ITEMS.map((item, index) => ({
      index,
      distance: (item.x - user.x) ** 2 + (item.y - user.y) ** 2,
    }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, NEIGHBOURS)
      .map(({ index }) => index)

    const position = `translate(${user.x} ${user.y})`
    haloRef.current.setAttribute('transform', position)
    userRef.current.setAttribute('transform', position)

    itemRefs.current.forEach((node, index) => {
      node.dataset.near = nearest.includes(index)
    })
    lineRefs.current.forEach((line, order) => {
      const item = ITEMS[nearest[order]]
      line.setAttribute('x1', user.x)
      line.setAttribute('y1', user.y)
      line.setAttribute('x2', item.x)
      line.setAttribute('y2', item.y)
    })
  }, [])

  usePreviewLoop(rootRef, draw)

  return (
    <svg
      ref={rootRef}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className="preview-recommender size-full"
      role="img"
      aria-label="Ilustrasi: sebuah titik bergerak di antara kumpulan item dan terhubung ke lima yang paling dekat"
    >
      <defs>
        <radialGradient id={haloId}>
          <stop offset="0" stopColor="#2d63f6" stopOpacity="0.6" />
          <stop offset="1" stopColor="#2d63f6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle ref={haloRef} r="130" fill={`url(#${haloId})`} />

      {Array.from({ length: NEIGHBOURS }, (_, order) => (
        <line
          key={order}
          ref={(node) => {
            if (node) lineRefs.current[order] = node
          }}
          stroke="#b0ecff"
          strokeWidth="1.6"
        />
      ))}

      {ITEMS.map((item, index) => (
        <g key={index} transform={`translate(${item.x} ${item.y})`}>
          <rect
            ref={(node) => {
              if (node) itemRefs.current[index] = node
            }}
            x="-6"
            y="-6"
            width="12"
            height="12"
            rx="1.5"
          />
        </g>
      ))}

      <rect ref={userRef} x="-9" y="-9" width="18" height="18" rx="2" fill="white" />
    </svg>
  )
}
