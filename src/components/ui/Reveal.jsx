import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/animations'

/** Fade + rise as the element scrolls into view. */
export default function Reveal({ children, delay = 0, y = 32, className = '', as = 'div', amount = 0.2, ...rest }) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
