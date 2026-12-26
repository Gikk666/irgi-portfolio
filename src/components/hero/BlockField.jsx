import { useEffect, useImperativeHandle, useRef } from 'react'
import { createBlockField } from '../../lib/blockField'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { useInView } from '../../hooks/useInView'

/**
 * Pembungkus React untuk lapangan balok 3D (logikanya ada di lib/blockField.js).
 *
 * ref.current.drop('teks') -> teks di-hash, lalu balok tujuannya menyala.
 */
export default function BlockField({ ref, onLand, className = '' }) {
  const canvasRef = useRef(null)
  const fieldRef = useRef(null)
  const onLandRef = useRef(onLand)
  const still = usePrefersReducedMotion()
  const inView = useInView(canvasRef)

  useEffect(() => {
    onLandRef.current = onLand
  }, [onLand])

  useImperativeHandle(ref, () => ({
    drop: (text) => fieldRef.current?.drop(text),
  }))

  useEffect(() => {
    const field = createBlockField(canvasRef.current, {
      still,
      onLand: (result) => onLandRef.current?.(result),
    })
    fieldRef.current = field

    const handleMove = (event) => {
      if (event.pointerType === 'mouse') field.setPointer(event.clientX, event.clientY)
    }
    const handleDown = (event) => field.setPointer(event.clientX, event.clientY)
    const handleUp = (event) => {
      if (event.pointerType !== 'mouse') field.clearPointer()
    }

    const hero = canvasRef.current.closest('section') ?? canvasRef.current
    if (!still) {
      window.addEventListener('pointermove', handleMove, { passive: true })
      hero.addEventListener('pointerdown', handleDown, { passive: true })
      window.addEventListener('pointerup', handleUp, { passive: true })
      window.addEventListener('pointercancel', handleUp, { passive: true })
    }

    return () => {
      window.removeEventListener('pointermove', handleMove)
      hero.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleUp)
      field.destroy()
      fieldRef.current = null
    }
  }, [still])

  // Animasi hanya berjalan saat hero terlihat dan tab sedang dibuka.
  useEffect(() => {
    const field = fieldRef.current
    if (!field) return undefined

    const sync = () => (inView && !document.hidden ? field.start() : field.stop())
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [inView, still])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
