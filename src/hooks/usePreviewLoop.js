import { useEffect, useRef } from 'react'
import { useInView } from './useInView'
import { usePrefersReducedMotion } from './useMediaQuery'

/**
 * Mesin kecil untuk ilustrasi proyek yang mengikuti kursor.
 *
 * draw({ x, y, time, active }) dipanggil tiap frame:
 *   x, y    posisi 0..1 di dalam ilustrasi (sudah dihaluskan)
 *   time    detik sejak mulai
 *   active  true saat kursor atau jari berada di atasnya
 *
 * Tanpa kursor, posisinya bergerak pelan sendiri. Berhenti total saat
 * ilustrasinya tidak terlihat supaya hemat baterai.
 */
export function usePreviewLoop(ref, draw) {
  const inView = useInView(ref, { margin: '60px' })
  const reducedMotion = usePrefersReducedMotion()
  const drawRef = useRef(draw)

  useEffect(() => {
    drawRef.current = draw
  }, [draw])

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const point = { x: 0.5, y: 0.45 }
    const target = { x: 0.5, y: 0.45 }
    let active = false
    let frameId = 0
    let start = 0

    const render = (time) => drawRef.current({ ...point, time, active })

    const move = (event) => {
      const box = element.getBoundingClientRect()
      target.x = (event.clientX - box.left) / box.width
      target.y = (event.clientY - box.top) / box.height
      active = true
      if (reducedMotion) {
        Object.assign(point, target)
        render(0)
      }
    }
    const leave = () => {
      active = false
    }

    const loop = (now) => {
      start ||= now
      const time = (now - start) / 1000
      if (!active) {
        target.x = 0.5 + Math.sin(time * 0.55) * 0.3
        target.y = 0.48 + Math.sin(time * 0.83 + 1) * 0.24
      }
      point.x += (target.x - point.x) * (active ? 0.16 : 0.05)
      point.y += (target.y - point.y) * (active ? 0.16 : 0.05)
      render(time)
      frameId = requestAnimationFrame(loop)
    }

    element.addEventListener('pointermove', move, { passive: true })
    element.addEventListener('pointerdown', move, { passive: true })
    element.addEventListener('pointerleave', leave)
    element.addEventListener('pointercancel', leave)

    if (reducedMotion) render(0)
    else if (inView) frameId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frameId)
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerdown', move)
      element.removeEventListener('pointerleave', leave)
      element.removeEventListener('pointercancel', leave)
    }
  }, [ref, inView, reducedMotion])
}
