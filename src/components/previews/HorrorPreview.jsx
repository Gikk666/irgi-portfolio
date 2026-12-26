import { useCallback, useId, useRef } from 'react'
import { usePreviewLoop } from '../../hooks/usePreviewLoop'

const WIDTH = 480
const HEIGHT = 300
const EYES = { x: 240, y: 138 }

/* ---------- Perspektif satu titik hilang ---------- */

const VANISH = { x: 240, y: 132 }
const HALF_WIDTH = 262
const FLOOR = 190
const CEILING = 150

/** side: -1 dinding kiri .. 1 dinding kanan, level: 0 plafon .. 1 lantai, depth: 0 dekat .. */
function at(side, level, depth) {
  const scale = 1 / (1 + depth)
  const y = level * (FLOOR + CEILING) - CEILING
  return [VANISH.x + side * HALF_WIDTH * scale, VANISH.y + y * scale]
}

const shape = (...points) => points.map((point) => point.map((n) => n.toFixed(1)).join(',')).join(' ')

const FAR = 6.4
const doors = [0.35, 1.35, 3].flatMap((depth) => [
  { side: -1, near: depth, far: depth + 0.42 + depth * 0.18 },
  { side: 1, near: depth + 0.3, far: depth + 0.75 + depth * 0.2 },
])
const lamps = [0.5, 1.7, 3.6]
const tiles = [0.1, 0.35, 0.7, 1.15, 1.75, 2.6, 3.9]

/** Lorong sekolah. Digambar dua kali: versi gelap, dan versi terang di dalam cahaya senter. */
function Corridor() {
  return (
    <>
      <polygon className="hall-ceiling" points={shape(at(-1, 0, 0), at(1, 0, 0), at(1, 0, FAR), at(-1, 0, FAR))} />
      <polygon className="hall-floor" points={shape(at(-1, 1, 0), at(1, 1, 0), at(1, 1, FAR), at(-1, 1, FAR))} />
      <polygon className="hall-left" points={shape(at(-1, 0, 0), at(-1, 1, 0), at(-1, 1, FAR), at(-1, 0, FAR))} />
      <polygon className="hall-right" points={shape(at(1, 0, 0), at(1, 1, 0), at(1, 1, FAR), at(1, 0, FAR))} />
      <polygon className="hall-end" points={shape(at(-1, 0, FAR), at(1, 0, FAR), at(1, 1, FAR), at(-1, 1, FAR))} />

      {tiles.map((depth) => (
        <line key={depth} className="hall-seam" x1={at(-1, 1, depth)[0]} y1={at(-1, 1, depth)[1]} x2={at(1, 1, depth)[0]} y2={at(1, 1, depth)[1]} />
      ))}
      {[-0.5, 0, 0.5].map((side) => (
        <line key={side} className="hall-seam" x1={at(side, 1, 0)[0]} y1={at(side, 1, 0)[1]} x2={at(side, 1, FAR)[0]} y2={at(side, 1, FAR)[1]} />
      ))}

      {doors.map(({ side, near, far }) => {
        const inset = (far - near) * 0.24
        return (
          <g key={`${side}-${near}`}>
            <polygon className="hall-door" points={shape(at(side, 0.3, near), at(side, 1, near), at(side, 1, far), at(side, 0.3, far))} />
            <polygon className="hall-window" points={shape(at(side, 0.38, near + inset), at(side, 0.56, near + inset), at(side, 0.56, far - inset), at(side, 0.38, far - inset))} />
          </g>
        )
      })}

      {lamps.map((depth) => (
        <polygon key={depth} className="hall-lamp" points={shape(at(-0.26, 0, depth), at(0.26, 0, depth), at(0.26, 0, depth * 1.25 + 0.1), at(-0.26, 0, depth * 1.25 + 0.1))} />
      ))}

      <polygon className="hall-doorway" points={shape(at(-0.4, 0.34, FAR), at(0.4, 0.34, FAR), at(0.4, 1, FAR), at(-0.4, 1, FAR))} />

      {/* Kursi kosong yang menghadap ke arah yang salah. */}
      <g className="hall-chair" transform="translate(306 178)">
        <path d="M0 0 L34 4 L30 14 L-6 9 Z" />
        <path d="M0 0 L2 -36 L35 -33 L34 4" />
        <path d="M-6 9 L-8 44 M30 14 L31 51 M34 4 L37 38 M1 1 L0 34" />
      </g>
    </>
  )
}

/**
 * Ilustrasi game horor: kursor menjadi senter di lorong sekolah yang gelap.
 * Ada sesuatu di ujung lorong yang hanya terlihat saat tidak disorot.
 */
export default function HorrorPreview() {
  const id = useId() // id unik, karena ilustrasi ini bisa tampil dua kali (kartu dan dialog)
  const rootRef = useRef(null)
  const lightRef = useRef(null)
  const eyesRef = useRef(null)

  const draw = useCallback(({ x, y, time }) => {
    const light = { x: x * WIDTH, y: y * HEIGHT }
    lightRef.current.setAttribute('cx', light.x)
    lightRef.current.setAttribute('cy', light.y)

    // Makin jauh senter dari ujung lorong, makin jelas matanya.
    const distance = Math.hypot(light.x - EYES.x, light.y - EYES.y)
    const hidden = Math.max(0, Math.min(1, (distance - 82) / 46))
    const blink = time % 4.3 < 0.13 ? 0 : 1
    eyesRef.current.style.opacity = hidden * blink
  }, [])

  usePreviewLoop(rootRef, draw)

  return (
    <svg
      ref={rootRef}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className="preview-horror size-full"
      role="img"
      aria-label="Ilustrasi: senter menyorot lorong sekolah yang gelap dengan kursi kosong dan sesuatu di ujungnya"
    >
      <defs>
        <radialGradient id={`${id}-light`}>
          <stop offset="0" stopColor="white" />
          <stop offset="0.45" stopColor="white" stopOpacity="0.82" />
          <stop offset="0.78" stopColor="white" stopOpacity="0.2" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <circle ref={lightRef} cx={WIDTH / 2} cy={HEIGHT / 2} r="112" fill={`url(#${id}-light)`} />
        </mask>
      </defs>

      <rect width={WIDTH} height={HEIGHT} fill="#02040c" />
      <g opacity="0.1">
        <Corridor />
      </g>
      <g mask={`url(#${id}-mask)`}>
        <Corridor />
      </g>

      <g ref={eyesRef} fill="#e8f7ff">
        <ellipse cx={EYES.x - 5.5} cy={EYES.y} rx="2.4" ry="1.9" />
        <ellipse cx={EYES.x + 5.5} cy={EYES.y} rx="2.4" ry="1.9" />
      </g>
    </svg>
  )
}
