import { useEffect, useState } from 'react'

/**
 * Mengecek apakah sebuah elemen sedang terlihat di layar.
 * Dipakai untuk menghentikan animasi berat saat elemennya tidak kelihatan.
 *
 * once: true -> sekali terlihat, nilainya tetap true.
 */
export function useInView(ref, { margin = '0px', once = false } = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { root: document, rootMargin: margin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, margin, once])

  return inView
}
