import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { asset } from '../../lib/asset'
import Button from '../ui/Button'
import Monogram from '../ui/Monogram'

const sectionIds = navigation.map((item) => item.id)

function CvButton({ className = '' }) {
  return (
    <Button
      href={asset(profile.cv)}
      download
      size="sm"
      variant="secondary"
      icon={Download}
      className={className}
    >
      Unduh CV
    </Button>
  )
}

export default function Navbar() {
  const active = useActiveSection(sectionIds)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  const openMenu = () => menuRef.current?.showModal()
  const closeMenu = () => menuRef.current?.close()

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'border-sky/15 bg-midnight/65 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent'
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <a
          href="#home"
          aria-label={`${profile.name}, kembali ke beranda`}
          className="-m-2 rounded-md p-2 text-paper transition-colors duration-300 hover:text-ice"
        >
          <Monogram className="size-8" />
        </a>

        <nav aria-label="Utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative flex min-h-11 items-center px-3.5 text-[0.95rem] transition-colors duration-200 hover:text-paper ${
                    active === id ? 'text-paper' : 'text-fog'
                  }`}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-marker"
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-1.5 h-[3px] bg-sky"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <CvButton className="max-sm:hidden" />
          <button
            type="button"
            onClick={openMenu}
            aria-label="Buka menu"
            className="grid size-11 place-items-center rounded-lg text-paper ring-1 ring-sky/25 ring-inset lg:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      {/* Menu HP memakai <dialog>: fokus terkunci di dalam dan Esc langsung menutup. */}
      <dialog ref={menuRef} aria-label="Menu" className="menu-dialog lg:hidden">
        <div className="shell flex h-18 items-center justify-between">
          <Monogram className="size-8 text-paper" />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Tutup menu"
            className="grid size-11 place-items-center rounded-lg text-paper ring-1 ring-sky/25 ring-inset"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label="Menu HP" className="shell pt-4 pb-10">
          <ul className="border-t border-seam/60">
            {navigation.map(({ id, label }) => (
              <li key={id} className="border-b border-seam/60">
                <a
                  href={`#${id}`}
                  onClick={closeMenu}
                  aria-current={active === id ? 'true' : undefined}
                  className={`flex min-h-14 items-center justify-between text-2xl font-semibold font-stretch-expanded ${
                    active === id ? 'text-ice' : 'text-paper'
                  }`}
                >
                  {label}
                  {active === id && <span aria-hidden="true" className="size-2.5 bg-ice" />}
                </a>
              </li>
            ))}
          </ul>
          <CvButton className="mt-8 w-full" />
        </nav>
      </dialog>
    </header>
  )
}
