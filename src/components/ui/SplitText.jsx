import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/animations'

/**
 * Splits text into words (or characters) that slide up from behind a mask.
 * play: undefined → animate when in view; true/false → controlled (e.g. after the preloader).
 */
export default function SplitText({
  text,
  by = 'word',
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.06,
  duration = 1.1,
  play,
  as = 'span',
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const words = text.split(' ')
  let index = 0

  const controlled = play !== undefined
  const parentProps = reduce
    ? {}
    : controlled
      ? { initial: 'hidden', animate: play ? 'show' : 'hidden' }
      : { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.5 } }

  const piece = (content, key) => {
    const i = index++
    return (
      <span key={key} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
        <motion.span
          className={`inline-block will-change-transform ${wordClassName}`}
          variants={{
            hidden: { y: '115%', rotate: 4 },
            show: { y: '0%', rotate: 0, transition: { duration, ease: EASE, delay: delay + i * stagger } },
          }}
        >
          {content}
        </motion.span>
      </span>
    )
  }

  return (
    <Tag className={className} aria-label={text} {...parentProps}>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {by === 'char' ? w.split('').map((c, ci) => piece(c, ci)) : piece(w, 0)}
            {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </span>
    </Tag>
  )
}
