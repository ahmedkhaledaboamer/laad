import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SiteContext, scrollToTarget } from './lib/SiteContext'
import { useSmoothScroll } from './hooks/useSmoothScroll'

import Preloader from './components/layout/Preloader'
import Cursor from './components/layout/Cursor'
import ScrollProgress from './components/layout/ScrollProgress'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/layout/WhatsAppButton'

import Hero from './components/sections/Hero'
import Statement from './components/sections/Statement'
import About from './components/sections/About'
import Philosophy from './components/sections/Philosophy'
import Services from './components/sections/Services'
import Portfolio from './components/sections/Portfolio'
import Team from './components/sections/Team'
import Group from './components/sections/Group'
import Stats from './components/sections/Stats'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'
import Vision from './components/sections/Vision'
import SectionIndicator from './components/layout/SectionIndicator'

export default function App() {
  const lenis = useSmoothScroll()
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  // Hold the page still while the preloader plays.
  useEffect(() => {
    if (!lenis) return
    if (loading) lenis.stop()
    else lenis.start()
  }, [lenis, loading])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  // Every in-page link (#about, #contact…) glides instead of jumping.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      if (id === '#' ) return
      e.preventDefault()
      scrollToTarget(lenis, id === '#top' ? 0 : id)
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [lenis])

  return (
    <SiteContext.Provider value={{ ready: !loading, lenis }}>
      <AnimatePresence>{loading && <Preloader key="preloader" onDone={done} />}</AnimatePresence>
      <Cursor />
      <ScrollProgress />
      <SectionIndicator />
      <Navbar />

      <main className="relative z-10 bg-ink">
        {/* The hero stays pinned underneath while these sections slide over it */}
        <div className="relative">
          <Hero />
          <div className="relative z-10 shadow-[0_-40px_80px_-20px_rgba(0,0,0,0.6)]">
            <Statement />
            <About />
          </div>
        </div>
        <Vision />
        <Philosophy />
        <Services />
        <Portfolio />
        <Team />
        <Group />
        <Stats />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
      <div className="grain" aria-hidden="true" />
    </SiteContext.Provider>
  )
}
