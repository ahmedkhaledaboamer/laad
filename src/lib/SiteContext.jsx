import { createContext, useContext } from 'react'

/** ready: preloader finished. lenis: the smooth-scroll instance (may be null). */
export const SiteContext = createContext({ ready: true, lenis: null })
export const useSite = () => useContext(SiteContext)

/** Smooth-scroll to a selector or element, falling back to native scrolling. */
export function scrollToTarget(lenis, target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  // Lower home sections render a moment after the page: wait for them (up to ~4 s).
  if (!el && target !== 0) {
    const tries = opts._tries ?? 0
    if (typeof target === 'string' && tries < 40) setTimeout(() => scrollToTarget(lenis, target, { ...opts, _tries: tries + 1 }), 100)
    return
  }
  delete opts._tries
  if (lenis) {
    lenis.scrollTo(target === 0 ? 0 : el, { offset: 0, duration: 1.6, ...opts })
  } else {
    if (target === 0) window.scrollTo({ top: 0, behavior: 'smooth' })
    else el.scrollIntoView({ behavior: 'smooth' })
  }
}
