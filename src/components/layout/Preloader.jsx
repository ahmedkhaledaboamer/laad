import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import SketchFrame from '../ui/SketchFrame'
import { EASE, EASE_EXPO } from '../../lib/animations'

/**
 * Opening sequence: the sketched frame draws itself, the logo rises inside it,
 * the counter runs to 100, then the whole panel lifts away like a curtain.
 */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onDone()
      return
    }
    const c = animate(0, 100, {
      duration: 1.3,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setLeaving(true),
    })
    return () => c.stop()
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink text-white"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={leaving ? { clipPath: 'inset(0% 0% 100% 0%)' } : undefined}
      transition={{ duration: 0.9, ease: EASE_EXPO }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <motion.div
        className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48"
        animate={leaving ? { y: -80, opacity: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <SketchFrame className="absolute inset-0 h-full w-full text-accent" strokeWidth={1.4} draw="mount" />
        <div className="overflow-hidden">
          <motion.img
            src="/images/logo/laad-logo-white.webp"
            alt=""
            className="h-24 w-auto sm:h-28"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          />
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-8 sm:px-12 sm:pb-12">
        <motion.p
          className="label text-[10px] text-white/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: leaving ? 0 : 1 }}
          transition={{ duration: 0.6, delay: leaving ? 0 : 0.4 }}
        >
          Where Vision Meets Design
        </motion.p>
        <span className="font-serif text-[clamp(4rem,12vw,9rem)] font-light leading-[0.8] tabular-nums text-white">
          {String(count).padStart(3, '0')}
          <span className="text-accent">%</span>
        </span>
      </div>
      <motion.span
        className="absolute bottom-0 left-0 h-[2px] origin-left bg-accent"
        style={{ width: `${count}%` }}
      />
    </motion.div>
  )
}
