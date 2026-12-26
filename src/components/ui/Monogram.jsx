import { MONOGRAM_CELLS, MONOGRAM_SIZE } from '../../lib/monogram'
import { hashDelay } from '../../lib/hash'

/**
 * Logo "IR" yang tersusun dari kotak-kotak kecil.
 * Dengan `animated`, tiap kotak muncul bergantian menurut urutan hash.
 */
export default function Monogram({ className = '', animated = false }) {
  return (
    <svg
      viewBox={`0 0 ${MONOGRAM_SIZE} ${MONOGRAM_SIZE}`}
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {MONOGRAM_CELLS.map(({ x, y }) => (
        <rect
          key={`${x}-${y}`}
          x={x + 0.05}
          y={y + 0.05}
          width="0.9"
          height="0.9"
          className={animated ? 'monogram-cell' : undefined}
          style={animated ? { animationDelay: `${hashDelay(`${x},${y}`, 0.45)}s` } : undefined}
        />
      ))}
    </svg>
  )
}
