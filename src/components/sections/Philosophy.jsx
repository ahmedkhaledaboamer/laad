import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { IMG } from '../../data/images'
import SketchFrame from '../ui/SketchFrame'

const QUOTE = 'Design is not a decorative layer. It is the core of the experience.'

function Word({ children, progress, range, accent }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${accent ? 'italic text-accent-light' : ''}`}>
      {children}&nbsp;
    </motion.span>
  )
}

/** A pinned quote that lights up word by word as you scroll through it. */
export default function Philosophy() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const words = QUOTE.split(' ')
  const accentFrom = words.indexOf('It')

  const frameDraw = useTransform(scrollYProgress, [0, 0.6], [0, 1])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1])
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.08, 0.2, 0.1])
  const bylineOpacity = useTransform(scrollYProgress, [0.75, 0.88], [0, 1])
  const bylineY = useTransform(scrollYProgress, [0.75, 0.88], [24, 0])

  return (
    <section ref={ref} className="relative h-[260vh] bg-ink text-white" aria-label="Design philosophy">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.img loading="lazy" decoding="async"
          src={IMG.philosophy}
          alt=""
          aria-hidden="true"
          style={{ scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
        <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(88vw,780px)] -translate-x-1/2 -translate-y-1/2 text-white/[0.12]">
          <SketchFrame className="h-full w-full" strokeWidth={1.3} draw={frameDraw} />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="label text-accent">Design Philosophy</span>
          <p className="mt-10 font-serif text-[clamp(2.2rem,6vw,5.6rem)] font-light leading-[1.05] tracking-[-0.02em]">
            <span className="text-accent">“</span>
            {words.map((w, i) => {
              const start = 0.08 + (i / words.length) * 0.6
              return (
                <Word key={i} progress={scrollYProgress} range={[start, start + 0.06]} accent={i >= accentFrom}>
                  {w}
                </Word>
              )
            })}
            <span className="text-accent">”</span>
          </p>
          <motion.div style={{ opacity: bylineOpacity, y: bylineY }}>
            <div className="mt-12 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-accent" />
              <cite className="label not-italic text-white/80">Nijas Ebrahim — Design Director</cite>
              <span className="h-px w-10 bg-accent" />
            </div>
            <p className="mx-auto mt-10 max-w-xl text-[17px] leading-relaxed text-mute-dark">
              The best design is the kind nobody notices — because the space simply works, naturally and comfortably.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
