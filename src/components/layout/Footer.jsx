import { profile } from '../../data/profile'
import Monogram from '../ui/Monogram'
import BackToTop from './BackToTop'

export default function Footer() {
  return (
    <footer className="relative border-t border-sky/12 bg-abyss">
      <div className="shell flex flex-col gap-5 py-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Monogram className="size-7 text-paper" />
          <p>Dirancang &amp; dikembangkan oleh {profile.name}</p>
        </div>
        <p className="text-fog sm:pr-20 2xl:pr-0">© 2026 Hak cipta dilindungi.</p>
      </div>
      <BackToTop />
    </footer>
  )
}
