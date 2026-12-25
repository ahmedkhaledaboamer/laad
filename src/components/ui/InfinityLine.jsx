import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/animations'

const LOOP =
  'M120 60 C146 24 164 10 186 10 C214 10 232 32 232 60 C232 88 214 110 186 110 C164 110 146 96 120 60 C94 24 76 10 54 10 C26 10 8 32 8 60 C8 88 26 110 54 110 C76 110 94 96 120 60'

/** The same loop drawn twice, the second a little smaller. */
const LINES = [
  { opacity: 1 },
  { opacity: 0.45, transform: 'translate(120 60) scale(0.95 0.88) translate(-120 -60)' },
]

/**
 * The infinity loop of the logo as a fine line, in the logo's violet-to-blue gradient.
 * draw: false (static) | 'view' (draws when scrolled into view) | 'mount' | a MotionValue 0→1 (scroll-linked)
 */
export default function InfinityLine({ className = '', strokeWidth = 0.6, draw = false, delay = 0, play = true }) {
  const reduce = useReducedMotion()
  const id = useId()
  const isMV = draw && typeof draw === 'object' && 'get' in draw

  return (
    <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="232" y2="0">
          <stop offset="0" stopColor="#b45fe0" />
          <stop offset="0.55" stopColor="#5b7cf0" />
          <stop offset="1" stopColor="#45c4ff" />
        </linearGradient>
      </defs>
      {LINES.map(({ opacity, transform }, i) => {
        const common = { d: LOOP, strokeWidth, stroke: `url(#${id})`, strokeLinecap: 'round' }
        const anim = {
          initial: { pathLength: 0, opacity: 0 },
          transition: { duration: 1.8, ease: EASE, delay: delay + i * 0.15 },
        }
        const shown = { pathLength: 1, opacity: 1 }
        return (
          <g key={i} opacity={opacity} transform={transform}>
            {!draw || reduce ? (
              <path {...common} />
            ) : isMV ? (
              <motion.path {...common} style={{ pathLength: draw }} />
            ) : draw === 'view' ? (
              <motion.path {...common} {...anim} whileInView={shown} viewport={{ once: true, amount: 0.4 }} />
            ) : (
              <motion.path {...common} {...anim} animate={play ? shown : undefined} />
            )}
          </g>
        )
      })}
    </svg>
  )
}
