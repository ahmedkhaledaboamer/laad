import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { IMG } from '../../data/images'

/**
 * Pinned scroll scene: a framed image in the middle of the page grows to fill
 * the screen while "From vision" and "to reality." slide apart, then a caption rises.
 */
export default function Vision() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const clip = useTransform(
    p,
    [0, 0.6],
    reduce ? ['inset(0% 0% 0% 0% round 0px)', 'inset(0% 0% 0% 0% round 0px)'] : ['inset(30% 34% 30% 34% round 20px)', 'inset(0% 0% 0% 0% round 0px)'],
  )
  const imgScale = useTransform(p, [0, 0.7], [1.45, 1])
  // Monochrome while the words sit on it (keeps the blended text neutral), colour as it opens up
  const filter = useTransform(p, [0.35, 0.65], ['grayscale(1)', 'grayscale(0)'])
  const leftX = useTransform(p, [0, 0.6], ['0vw', '-60vw'])
  const rightX = useTransform(p, [0, 0.6], ['0vw', '60vw'])
  const wordsOpacity = useTransform(p, [0.4, 0.6], [1, 0])
  const shade = useTransform(p, [0.5, 0.8], [0, 0.55])
  const captionY = useTransform(p, [0.68, 0.88], [60, 0])
  const captionOpacity = useTransform(p, [0.68, 0.85], [0, 1])
  const labelOpacity = useTransform(p, [0, 0.15], [1, 0])

  return (
    <section ref={ref} aria-label="From vision to reality" className="relative h-[320vh] bg-paper">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-paper">
        <motion.span style={{ opacity: labelOpacity }} className="label absolute top-[18%] text-accent-deep">
          Concept · Design · Handover
        </motion.span>

        <motion.div style={{ clipPath: clip }} className="absolute inset-0 will-change-[clip-path]">
          <motion.img loading="lazy" decoding="async"
            src={IMG.vision}
            alt="A modern white villa with a pool and timber soffits, from concept to built reality"
            style={{ scale: imgScale, filter }}
            className="h-full w-full object-cover"
          />
          <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-ink" />
          <motion.div style={{ opacity: captionOpacity }} className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />
        </motion.div>

        <motion.h2
          style={{ opacity: wordsOpacity }}
          className="pointer-events-none relative z-10 flex flex-col items-center font-serif text-[clamp(3rem,10vw,10rem)] font-light leading-[0.9] tracking-[-0.03em] text-white mix-blend-difference"
        >
          <motion.span style={{ x: leftX }}>From vision</motion.span>
          <motion.span style={{ x: rightX }} className="italic">
            to reality.
          </motion.span>
        </motion.h2>

        <motion.div
          style={{ y: captionY, opacity: captionOpacity }}
          className="absolute inset-x-0 bottom-[12%] z-10 mx-auto max-w-3xl px-6 text-center text-white"
        >
          <span className="label text-accent-light">One team · One contract · One project manager</span>
          <p className="mt-6 font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] font-light leading-[1.1]">
            Every Apex Aora project is taken from the first sketch to the final handover by the same people.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
