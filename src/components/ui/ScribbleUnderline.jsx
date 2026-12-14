import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/animations'

/** A word with a gold hand-drawn underline that draws itself when it scrolls into view. */
export default function ScribbleUnderline({ children, color = '#b08d57', delay = 0.5 }) {
  const reduce = useReducedMotion()
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.3em] w-full"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M3 12 C60 6 120 9 180 7 C220 6 260 8 297 6 M12 16 C80 11 170 14 288 11"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, ease: EASE, delay }}
        />
      </svg>
    </span>
  )
}
