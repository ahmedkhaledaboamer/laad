import { motion } from 'framer-motion'
import { EASE } from '../../lib/animations'

/** The active quote: words fade and rise in sequence each time it changes. */
export default function TestimonialCard({ item }) {
  const words = item.quote.split(' ')
  return (
    <motion.figure initial="hidden" animate="show" exit="exit" className="relative">
      <blockquote className="font-serif text-[clamp(1.9rem,4.2vw,3.7rem)] font-light leading-[1.12] tracking-[-0.01em] text-ink">
        <span className="text-gold">“</span>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE, delay: i * 0.025 } },
              exit: { opacity: 0, y: -10, filter: 'blur(4px)', transition: { duration: 0.3, delay: i * 0.008 } },
            }}
          >
            {w}&nbsp;
          </motion.span>
        ))}
        <span className="text-gold">”</span>
      </blockquote>
      <motion.figcaption
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.4 } }, exit: { opacity: 0 } }}
        className="mt-10 flex items-center gap-4"
      >
        <span className="h-px w-10 bg-gold" />
        <span className="text-[15px] font-semibold text-ink">{item.name}</span>
        {item.role && <span className="text-[15px] text-mute">{item.role}</span>}
      </motion.figcaption>
    </motion.figure>
  )
}
