import { useEffect, useState } from 'react'

/** Fired by the lazily rendered part of the home page once its sections are in the DOM. */
export const SECTIONS_EVENT = 'apex-aora:sections'

/** Which section id is in the middle of the viewport right now. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const onSections = () => setTick((t) => t + 1)
    window.addEventListener(SECTIONS_EVENT, onSections)
    return () => window.removeEventListener(SECTIONS_EVENT, onSections)
  }, [])

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids.join(','), tick]) // eslint-disable-line react-hooks/exhaustive-deps
  return active
}
