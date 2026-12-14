import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { cancelFrame, frame } from 'framer-motion'

/**
 * One Lenis instance for the page, driven by Framer Motion's own frame loop,
 * so the smoothed scroll position and every scroll-linked animation update
 * on the same tick (no lag or jitter between them). Off for reduced motion.
 */
export function useSmoothScroll() {
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.3,
    })
    const update = ({ timestamp }) => instance.raf(timestamp)
    frame.update(update, true)
    setLenis(instance)
    return () => {
      cancelFrame(update)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return lenis
}
