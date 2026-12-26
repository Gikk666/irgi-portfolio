import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'
import { useTypewriter } from '../../hooks/useTypewriter'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import BlockField from '../hero/BlockField'
import HashReadout from '../hero/HashReadout'
import Wordmark from '../hero/Wordmark'
import Button from '../ui/Button'

const settle = [0.16, 1, 0.3, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: settle },
})

/** Apakah pengunjung sedang mengetik di form? Kalau ya, jangan diganggu. */
const isTypingInField = (target) => target.closest?.('input, textarea, select, [contenteditable]')

export default function Hero() {
  const sectionRef = useRef(null)
  const fieldRef = useRef(null)
  const visitorText = useRef('')
  const [result, setResult] = useState(null)
  const [visitorTyping, setVisitorTyping] = useState(false)

  const reducedMotion = usePrefersReducedMotion()
  const inView = useInView(sectionRef)

  const typed = useTypewriter(profile.exploring, {
    enabled: inView && !reducedMotion && !visitorTyping,
    onType: useCallback((text) => fieldRef.current?.drop(text), []),
  })

  // Pengunjung bisa mengetik apa saja: tiap huruf di-hash dan jatuh ke balok.
  useEffect(() => {
    if (!inView || reducedMotion) return undefined
    let timer = 0

    const handleKey = (event) => {
      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return
      if (event.key === ' ' || isTypingInField(event.target)) return

      visitorText.current = (visitorText.current + event.key).slice(-18)
      setVisitorTyping(true)
      fieldRef.current?.drop(visitorText.current)

      clearTimeout(timer)
      timer = setTimeout(() => {
        visitorText.current = ''
        setVisitorTyping(false)
      }, 3500)
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [inView, reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-clip pt-24"
    >
      <div aria-hidden="true" className="hero-aura" />
      <BlockField ref={fieldRef} onLand={setResult} className="hero-field" />

      <div className="shell relative pb-7 md:pb-9">
        <motion.p {...rise(0.25)} className="text-lead text-paper/85">
          Halo, saya
        </motion.p>

        <Wordmark name={profile.name} className="mt-1 -ml-[0.04em] text-name" />

        <div className="mt-4 grid gap-x-12 gap-y-5 md:mt-[min(2rem,3svh)] md:grid-cols-[1.1fr_1fr] md:items-end">
          <motion.div {...rise(0.6)}>
            <p className="max-w-[29ch] text-lead leading-snug font-semibold font-stretch-expanded max-sm:text-[1.1rem]">
              {/* Spasi khusus supaya tanda "&" tidak tertinggal di ujung baris. */}
              {profile.role.replace('& ', '&\u00a0')}
            </p>
            <p className="mt-3 text-fog">
              Mendalami{' '}
              <span aria-hidden="true" className="text-sky">
                {reducedMotion ? profile.exploring[0] : typed}
                <span className="ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] animate-caret bg-ice" />
              </span>
              <span className="sr-only">{profile.exploring.join(', ')}</span>
            </p>
          </motion.div>

          <motion.div {...rise(0.72)}>
            <p className="max-w-[46ch] text-paper/85">{profile.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-3 max-sm:*:px-4 max-sm:*:text-[0.95rem] sm:mt-6 sm:gap-3.5">
              <Button href="#projects" icon={ArrowUpRight}>
                Lihat Karya Saya
              </Button>
              <Button href="#contact" variant="secondary">
                Hubungi Saya
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...rise(0.9)}
          className="mt-7 flex items-center justify-between gap-6 text-sm text-fog md:mt-[min(3rem,4.5svh)]"
        >
          <a
            href="#about"
            className="group inline-flex min-h-11 items-center gap-3 transition-colors hover:text-paper"
          >
            <span className="scroll-hint" aria-hidden="true">
              <ArrowDown className="size-4" strokeWidth={2.2} />
            </span>
            Gulir ke bawah
          </a>
          {!reducedMotion && <HashReadout result={result} />}
        </motion.div>
      </div>
    </section>
  )
}
