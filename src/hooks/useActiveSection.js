import { useEffect, useState } from 'react'

/** Mengembalikan id section yang sedang berada di tengah layar. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const visible = new Set()

    const observer = new IntersectionObserver(
      (entries) => {
        // Saat scroll sangat cepat, satu section bisa dilaporkan masuk lalu
        // keluar sekaligus. Urutkan menurut waktu supaya hasil akhirnya benar.
        const ordered = [...entries].sort((a, b) => a.time - b.time)
        for (const { target, isIntersecting } of ordered) {
          if (isIntersecting) visible.add(target.id)
          else visible.delete(target.id)
        }

        const current = ids.find((id) => visible.has(id))
        if (current) setActive(current)
      },
      // Garis deteksi tipis tepat di tengah layar. `root: document` membuatnya
      // tetap akurat saat website ditampilkan di dalam iframe.
      { root: document, rootMargin: '-45% 0px -54% 0px' },
    )

    for (const id of ids) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }

    return () => observer.disconnect()
  }, [ids])

  return active
}
