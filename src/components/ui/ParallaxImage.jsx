import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE_EXPO } from '../../lib/animations'

/**
 * Image that unveils with a clip-path wipe, then drifts inside its frame as you scroll.
 * The in-view trigger sits on an unclipped wrapper: a fully clipped element never
 * counts as visible, so it would never start its own reveal.
 */
export default function ParallaxImage({ src, alt, className = '', imgClassName = '', amount = 7, reveal = true, position }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const animated = reveal && !reduce
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      initial={animated ? 'hidden' : false}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden bg-charcoal"
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
          show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.4, ease: EASE_EXPO } },
        }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ y: reduce ? 0 : y, objectPosition: position }}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
          variants={{
            hidden: { scale: 1.45 },
            show: { scale: 1.2, transition: { duration: 1.8, ease: EASE_EXPO } },
          }}
        />
      </motion.div>
    </motion.div>
  )
}
