import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

/** Tombol kembali ke atas. Isinya terisi sesuai seberapa jauh halaman di-scroll. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 700))

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          aria-label="Kembali ke atas"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          whileHover={{ y: -4 }}
          className="glass fixed right-4 bottom-4 z-30 grid size-12 place-items-center overflow-hidden rounded-lg text-paper sm:right-6 sm:bottom-6"
        >
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-0 origin-bottom bg-volt"
          />
          <ArrowUp aria-hidden="true" className="relative size-5" strokeWidth={2.4} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
