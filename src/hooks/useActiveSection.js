import { useEffect, useState } from 'react'

/**
 * Mengembalikan id menu untuk section yang sedang berada di tengah layar.
 * Section yang tidak punya menu sendiri, misalnya Sertifikat, ikut menu
 * section sebelumnya.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')]
    const visible = new Set()

    // Pasangan section -> id menu.
    const menuOf = new Map()
    let menuId = ids[0]
    for (const section of sections) {
      if (ids.includes(section.id)) menuId = section.id
      menuOf.set(section, menuId)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // Saat scroll sangat cepat, satu section bisa dilaporkan masuk lalu
        // keluar sekaligus. Urutkan menurut waktu supaya hasil akhirnya benar.
        const ordered = [...entries].sort((a, b) => a.time - b.time)
        for (const { target, isIntersecting } of ordered) {
          if (isIntersecting) visible.add(target)
          else visible.delete(target)
        }

        const current = sections.find((section) => visible.has(section))
        if (current) setActive(menuOf.get(current))
      },
      // Garis deteksi tipis tepat di tengah layar. `root: document` membuatnya
      // tetap akurat saat website ditampilkan di dalam iframe.
      { root: document, rootMargin: '-45% 0px -54% 0px' },
    )

    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [ids])

  return active
}
