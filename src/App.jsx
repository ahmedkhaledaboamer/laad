import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { SiteContext, scrollToTarget } from './lib/SiteContext'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { EASE_EXPO } from './lib/animations'

import Preloader from './components/layout/Preloader'
import ScrollProgress from './components/layout/ScrollProgress'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/layout/WhatsAppButton'

import Home from './pages/Home'
import { usePageMeta } from './hooks/usePageMeta'

// The three service pages load only when someone opens them.
const DesignStudio = lazy(() => import('./pages/DesignStudio'))
const AIConsultation = lazy(() => import('./pages/AIConsultation'))
const BookConsultation = lazy(() => import('./pages/BookConsultation'))

const INTRO_KEY = 'apex-aora-intro-seen'

/** Dark panel that lifts away each time a new page appears. */
function PageCurtain({ path }) {
  return (
    <motion.div
      key={path}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[150] bg-ink"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.1 }}
    />
  )
}

export default function App() {
  const lenis = useSmoothScroll()
  const location = useLocation()
  usePageMeta(location.pathname)
  const navigate = useNavigate()
  // The full intro plays once per visit; later page loads skip straight in.
  const [loading, setLoading] = useState(() => !sessionStorage.getItem(INTRO_KEY))
  const done = useCallback(() => {
    sessionStorage.setItem(INTRO_KEY, '1')
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!lenis) return
    if (loading) lenis.stop()
    else lenis.start()
  }, [lenis, loading])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  // New page → top. Same page with a hash → glide to that section.
  useEffect(() => {
    if (location.hash) {
      const t = setTimeout(() => scrollToTarget(lenis, location.hash), location.state?.fromOtherPage ? 450 : 0)
      return () => clearTimeout(t)
    }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }, [location.pathname, location.hash, location.key, lenis])

  // Internal links (/studio, /#about, #contact…) move inside the app instead of reloading.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = e.target.closest('a[href]')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const href = a.getAttribute('href')
      if (!href || href === '#' || /^(https?:|mailto:|tel:)/.test(href)) return
      e.preventDefault()
      const url = new URL(href, window.location.href)
      const samePage = url.pathname === window.location.pathname
      if (samePage && url.hash) {
        scrollToTarget(lenis, url.hash === '#top' ? 0 : url.hash)
        history.replaceState(history.state, '', url.pathname + url.hash)
        return
      }
      if (samePage && !url.hash) {
        scrollToTarget(lenis, 0)
        return
      }
      navigate(url.pathname + url.search + url.hash, { state: { fromOtherPage: true } })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [lenis, navigate])

  return (
    <SiteContext.Provider value={{ ready: !loading, lenis }}>
      <AnimatePresence>{loading && <Preloader key="preloader" onDone={done} />}</AnimatePresence>
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10 bg-ink">
        <Suspense fallback={<div className="min-h-[100svh] bg-ink" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/studio" element={<DesignStudio />} />
          <Route path="/ai" element={<AIConsultation />} />
          <Route path="/consult" element={<BookConsultation />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
      <WhatsAppButton />
      {location.key !== 'default' && <PageCurtain path={location.pathname} />}
    </SiteContext.Provider>
  )
}
