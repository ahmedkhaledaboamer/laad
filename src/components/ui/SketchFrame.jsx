import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/animations'

const PATHS = [
  ['M4 5 C60 3 140 6 196 4', 1],
  ['M2 9 C70 8 130 10 198 8', 0.6],
  ['M5 2 C4 60 6 140 4 197', 1],
  ['M9 4 C8 70 10 130 8 195', 0.6],
  ['M195 3 C197 60 194 140 196 198', 1],
  ['M191 6 C192 70 190 130 192 196', 0.5],
  ['M2 195 C60 193 140 197 198 194', 1.8],
  ['M6 199 C70 197 130 199 194 198', 0.6],
]

/**
 * Hand-drawn square that echoes the logo frame.
 * draw: false (static) | 'view' (draws when scrolled into view) | 'mount' | a MotionValue 0→1 (scroll-linked)
 */
export default function SketchFrame({ className = '', strokeWidth = 1, draw = false, delay = 0, play = true }) {
  const reduce = useReducedMotion()
  const isMV = draw && typeof draw === 'object' && 'get' in draw

  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round">
        {PATHS.map(([d, w], i) => {
          const common = { d, strokeWidth: strokeWidth * w, vectorEffect: 'non-scaling-stroke' }
          if (!draw || reduce) return <path key={i} {...common} />
          if (isMV) return <motion.path key={i} {...common} style={{ pathLength: draw }} />
          const anim = {
            initial: { pathLength: 0, opacity: 0 },
            transition: { duration: 1.2, ease: EASE, delay: delay + i * 0.07 },
          }
          return draw === 'view' ? (
            <motion.path key={i} {...common} {...anim} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true, amount: 0.4 }} />
          ) : (
            <motion.path key={i} {...common} {...anim} animate={play ? { pathLength: 1, opacity: 1 } : undefined} />
          )
        })}
      </g>
    </svg>
  )
}
