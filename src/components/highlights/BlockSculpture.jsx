import { motion } from 'framer-motion'

const UNIT = 56 // panjang sisi balok
const COS = Math.cos(Math.PI / 6) * UNIT
const SIN = Math.sin(Math.PI / 6) * UNIT
const SPRING = { type: 'spring', stiffness: 120, damping: 17, mass: 0.9 }

/** Dari posisi 3D ke posisi layar (proyeksi isometrik). */
const project = ([x, y, z]) => ({ x: (x - y) * COS, y: (x + y) * SIN - z * UNIT })

/** Balok yang lebih dekat ke mata digambar belakangan. */
const depth = ([x, y, z]) => x + y + z

const TOP = `M0 ${-UNIT} L${COS} ${SIN - UNIT} L0 ${2 * SIN - UNIT} L${-COS} ${SIN - UNIT} Z`
const LEFT = `M${-COS} ${SIN - UNIT} L0 ${2 * SIN - UNIT} L0 ${2 * SIN} L${-COS} ${SIN} Z`
const RIGHT = `M${COS} ${SIN - UNIT} L0 ${2 * SIN - UNIT} L0 ${2 * SIN} L${COS} ${SIN} Z`

const COLORS = {
  normal: { top: '#6ea4ff', left: '#2d63f6', right: '#1b41b4' },
  accent: { top: '#eadfff', left: '#b9a7ff', right: '#8a73e0' },
  core: { top: '#e4faff', left: '#b0ecff', right: '#74c9f0' },
}

/** Titik mata pada sisi kanan balok. */
const EYES = [0.32, 0.68].map((along) => {
  const x = COS * (1 - along)
  const y = SIN - UNIT + SIN * along + UNIT * 0.4
  return `M${x - 4} ${y - 5} l8 -4.6 v11 l-8 4.6 Z`
})

function Block({ position, tone, order, eyes = false }) {
  const { x, y } = project(position)
  const color = COLORS[tone]

  return (
    <motion.g
      initial={tone === 'core' ? { x, y, opacity: 0 } : false}
      animate={{ x, y, opacity: 1 }}
      transition={{ ...SPRING, delay: tone === 'core' ? 0.4 : order * 0.028 }}
      stroke="#0a1130"
      strokeOpacity="0.38"
      strokeWidth="1.4"
      strokeLinejoin="round"
    >
      <motion.path d={TOP} initial={false} animate={{ fill: color.top }} />
      <motion.path d={LEFT} initial={false} animate={{ fill: color.left }} />
      <motion.path d={RIGHT} initial={false} animate={{ fill: color.right }} />
      <motion.path
        d={EYES.join(' ')}
        fill="#0a1130"
        initial={false}
        animate={{ opacity: eyes ? 1 : 0 }}
      />
    </motion.g>
  )
}

/** Lantai kotak-kotak tipis di bawah balok. */
const FLOOR = Array.from({ length: 6 }, (_, i) => i - 2).flatMap((line) => {
  const [a, b] = [project([line, -2, 0]), project([line, 3, 0])]
  const [c, d] = [project([-2, line, 0]), project([3, line, 0])]
  return [`M${a.x} ${a.y} L${b.x} ${b.y}`, `M${c.x} ${c.y} L${d.x} ${d.y}`]
})

/**
 * Patung dari 8 balok yang berubah bentuk mengikuti sifat yang dipilih.
 */
export default function BlockSculpture({ highlight, className }) {
  const blocks = highlight.blocks.map((position, id) => ({
    id,
    position,
    tone: highlight.accent.includes(id) ? 'accent' : 'normal',
    eyes: highlight.eyes === id,
  }))
  if (highlight.core) blocks.push({ id: 'core', position: highlight.core, tone: 'core' })
  blocks.sort((a, b) => depth(a.position) - depth(b.position))

  return (
    <svg viewBox="-245 -216 490 392" className={className} role="img" aria-label={highlight.shape}>
      <path d={FLOOR.join(' ')} stroke="#7fb2ff" strokeOpacity="0.26" strokeWidth="1.5" />
      {blocks.map(({ id, ...block }) => (
        <Block key={id} order={id} {...block} />
      ))}
    </svg>
  )
}
