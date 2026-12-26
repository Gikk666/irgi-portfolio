import { useCallback, useRef } from 'react'
import { usePreviewLoop } from '../../hooks/usePreviewLoop'
import { bucketOf } from '../../lib/hash'

const WIDTH = 480
const HEIGHT = 300
const BUCKETS = 7
const RECORDS = ['SALE-104', 'SALE-118', 'SALE-127', 'SALE-133', 'SALE-149', 'SALE-156']

const RECORD_GAP = 42
const BUCKET_GAP = 37
const BUCKET_X = 304

// Setiap data penjualan benar-benar di-hash untuk menentukan bucket-nya.
const placed = RECORDS.reduce((list, key, order) => {
  const bucket = bucketOf(key, BUCKETS)
  const depth = list.filter((item) => item.bucket === bucket).length
  const start = { x: 142, y: 45 + order * RECORD_GAP }
  const end = { x: BUCKET_X + 50 + depth * 44, y: 39 + bucket * BUCKET_GAP }
  const curve = `M${start.x} ${start.y} C${start.x + 74} ${start.y} ${BUCKET_X - 74} ${end.y} ${BUCKET_X - 6} ${end.y} L${end.x} ${end.y}`
  return [...list, { key, order, bucket, depth, end, curve }]
}, [])

/**
 * Ilustrasi hash table: kunci di kiri dihitung menjadi nomor bucket di kanan.
 * Dua kunci di bucket yang sama membentuk rantai (collision, warna ungu).
 */
export default function HashTablePreview() {
  const rootRef = useRef(null)
  const blockRef = useRef(null)
  const pathRefs = useRef([])
  const recordRefs = useRef([])
  const nodeRefs = useRef([])

  const draw = useCallback(({ x, y, time, active }) => {
    // Dengan kursor: pilih baris terdekat. Tanpa kursor: isi satu per satu.
    const cycle = (time / 1.5) % (RECORDS.length + 1.4)
    const current = active
      ? Math.max(0, Math.min(RECORDS.length - 1, Math.round((y * HEIGHT - 45) / RECORD_GAP)))
      : Math.min(Math.floor(cycle), RECORDS.length)
    const progress = active ? Math.max(0, Math.min(1, x * 1.25 - 0.15)) : Math.min(1, (cycle % 1) * 1.35)

    placed.forEach(({ order }) => {
      const isCurrent = order === current
      pathRefs.current[order].dataset.active = isCurrent
      recordRefs.current[order].dataset.active = isCurrent
      nodeRefs.current[order].dataset.filled = active || order < current || (isCurrent && progress >= 1)
    })

    const path = pathRefs.current[current]
    blockRef.current.style.opacity = path ? 1 : 0
    if (path) {
      const eased = progress * progress * (3 - 2 * progress)
      const point = path.getPointAtLength(path.getTotalLength() * eased)
      blockRef.current.setAttribute('transform', `translate(${point.x} ${point.y})`)
    }
  }, [])

  usePreviewLoop(rootRef, draw)

  return (
    <svg
      ref={rootRef}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      className="preview-hash size-full"
      role="img"
      aria-label="Ilustrasi: data penjualan di-hash ke bucket bernomor, dan data di bucket yang sama membentuk rantai"
    >
      {placed.map(({ key, order, curve }) => (
        <path
          key={key}
          ref={(node) => {
            if (node) pathRefs.current[order] = node
          }}
          d={curve}
          className="hash-path"
        />
      ))}

      {placed.map(({ key, order }) => (
        <g
          key={key}
          ref={(node) => {
            if (node) recordRefs.current[order] = node
          }}
          className="hash-record"
          transform={`translate(30 ${29 + order * RECORD_GAP})`}
        >
          <rect width="112" height="32" rx="5" />
          <text x="56" y="21" textAnchor="middle">
            {key}
          </text>
        </g>
      ))}

      {Array.from({ length: BUCKETS }, (_, bucket) => (
        <g key={bucket} transform={`translate(${BUCKET_X} ${24 + bucket * BUCKET_GAP})`}>
          <rect width="30" height="30" rx="4" className="hash-bucket" />
          <text x="15" y="20.5" textAnchor="middle" className="hash-index">
            {bucket}
          </text>
        </g>
      ))}

      {placed.map(({ key, order, end, depth }) => (
        <rect
          key={key}
          ref={(node) => {
            if (node) nodeRefs.current[order] = node
          }}
          x={end.x - 14}
          y={end.y - 11}
          width="34"
          height="22"
          rx="4"
          className="hash-node"
          data-collision={depth > 0}
        />
      ))}

      <rect ref={blockRef} x="-8" y="-8" width="16" height="16" rx="2.5" fill="white" />
    </svg>
  )
}
