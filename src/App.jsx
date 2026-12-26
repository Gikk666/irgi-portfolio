import { MotionConfig } from 'framer-motion'
import CellCursor from './components/layout/CellCursor'
import Footer from './components/layout/Footer'
import Loader from './components/layout/Loader'
import Navbar from './components/layout/Navbar'
import About from './components/sections/About'
import Certificates from './components/sections/Certificates'
import Contact from './components/sections/Contact'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Highlights from './components/sections/Highlights'
import Models from './components/sections/Models'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import ToastProvider from './components/ui/Toast'
import { models } from './data/models'

export default function App() {
  return (
    // reducedMotion="user": animasi gerak dimatikan kalau pengguna memintanya.
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <a href="#main" className="skip-link">
          Lompat ke isi
        </a>
        <Loader />
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          {models.length > 0 && <Models />}
          <Experience />
          <Certificates />
          <Highlights />
          <Contact />
        </main>
        <Footer />
        <CellCursor />
      </ToastProvider>
    </MotionConfig>
  )
}
