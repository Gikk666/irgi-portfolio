import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const INTERACTIVE = 'a, button, [role="button"], label, summary, [data-cursor]'

/**
 * Bingkai kotak yang mengikuti kursor dan membesar di atas elemen yang bisa diklik.
 * Kursor asli tetap tampil, jadi navigasi tidak terganggu. Tidak aktif di
 * layar sentuh dan saat pengguna memilih "reduce motion".
 */
export default function CellCursor() {
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reducedMotion = usePrefersReducedMotion()
  const enabled = hasMouse && !reducedMotion

  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 480, damping: 38, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 480, damping: 38, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return undefined

    const handleMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
      setActive(Boolean(event.target.closest?.(INTERACTIVE)))
    }
    const handleLeave = () => setVisible(false)

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-[60]"
    >
      <motion.span
        className="absolute size-8 -translate-1/2 border border-ice"
        initial={false}
        animate={{
          opacity: visible ? (active ? 0.8 : 0.45) : 0,
          scale: active ? 1 : 0.62,
          rotate: active ? 45 : 0,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      />
    </motion.div>
  )
}
