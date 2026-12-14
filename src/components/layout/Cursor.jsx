import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Two-part cursor: a gold dot that follows exactly and a ring that trails it.
 * [data-cursor="link"] grows the ring; [data-cursor="view"] turns it into a gold disc with a label.
 * Only on mouse / trackpad devices, and never for reduced-motion users.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('default')
  const [label, setLabel] = useState('')
  const [hidden, setHidden] = useState(true)
  const [down, setDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHidden(false)
      const t = e.target instanceof Element ? e.target.closest('[data-cursor], a, button, input, textarea, select') : null
      if (!t) return setMode('default')
      if (t.matches('input, textarea, select')) return setMode('text')
      const m = t.getAttribute('data-cursor') || 'link'
      setMode(m)
      setLabel(t.getAttribute('data-cursor-label') || '')
    }
    const leave = () => setHidden(true)
    const press = () => setDown(true)
    const release = () => setDown(false)

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [x, y])

  if (!enabled) return null

  const size = { default: 38, link: 70, view: 104, text: 6 }[mode] ?? 38
  const isView = mode === 'view'

  return (
    <>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference" style={{ x: rx, y: ry }}>
        <motion.div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
            isView ? 'bg-white' : 'border border-white'
          }`}
          animate={{ width: size, height: size, opacity: hidden ? 0 : 1, scale: down ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        >
          <AnimatePresence>
            {isView && label && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="label text-[10px] tracking-[0.24em] text-black"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[101]" style={{ x, y }}>
        <motion.div
          className="h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
          animate={{ opacity: hidden || isView ? 0 : 1, scale: mode === 'link' ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </>
  )
}
