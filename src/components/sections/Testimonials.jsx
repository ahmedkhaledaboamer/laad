import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { SectionLabel } from '../ui/SectionHeader'
import TestimonialCard from '../ui/TestimonialCard'
import SketchFrame from '../ui/SketchFrame'
import Magnetic from '../ui/Magnetic'
import { useInView } from '../../hooks/useInView'

const DURATION = 7000

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ref, inView] = useInView({ amount: 0.4 })
  const go = (d) => setI((v) => (v + d + testimonials.length) % testimonials.length)

  // Auto-advance while visible and not hovered.
  useEffect(() => {
    if (paused || !inView) return
    const t = setTimeout(() => go(1), DURATION)
    return () => clearTimeout(t)
  }, [i, paused, inView])

  return (
    <section ref={ref} aria-label="Client testimonials" className="relative overflow-hidden bg-paper py-28 sm:py-36 lg:py-44">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel n="06">In Their Words</SectionLabel>
          <ol className="mt-12 hidden border-t border-ink/15 lg:block">
            {testimonials.map((t, idx) => (
              <li key={t.name}>
                <button
                  type="button"
                  onClick={() => setI(idx)}
                  data-cursor="link"
                  aria-current={idx === i}
                  className={`relative flex w-full items-baseline gap-4 overflow-hidden border-b border-ink/15 py-5 text-left transition-colors duration-300 ${idx === i ? 'text-ink' : 'text-mute hover:text-ink'}`}
                >
                  <span className={`font-serif text-sm ${idx === i ? 'text-gold-deep' : ''}`}>0{idx + 1}</span>
                  <span className="text-[15px] font-medium">{t.name}</span>
                  {idx === i && (
                    <motion.span
                      key={`${i}-${paused}-${inView}`}
                      className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gold"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || !inView ? 0 : 1 }}
                      transition={{ duration: DURATION / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative lg:col-span-9 lg:pl-12" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <SketchFrame className="pointer-events-none absolute -left-2 -top-8 h-24 w-24 text-gold/60 sm:h-32 sm:w-32" draw="view" />
          <motion.div
            className="relative min-h-[320px] cursor-grab pt-10 active:cursor-grabbing sm:min-h-[360px] sm:pl-12"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1)
              else if (info.offset.x > 60) go(-1)
            }}
          >
            <AnimatePresence mode="wait">
              <TestimonialCard key={i} item={testimonials[i]} />
            </AnimatePresence>
          </motion.div>

          <div className="mt-12 flex items-center justify-between border-t border-ink/15 pt-6 sm:ml-12">
            <span className="font-serif text-lg tabular-nums text-mute">
              <span className="text-ink">0{i + 1}</span> / 0{testimonials.length}
            </span>
            <div className="flex gap-3">
              {[-1, 1].map((d) => (
                <Magnetic key={d} strength={0.4}>
                  <button
                    type="button"
                    onClick={() => go(d)}
                    data-cursor="link"
                    aria-label={d < 0 ? 'Previous testimonial' : 'Next testimonial'}
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {d < 0 ? <ArrowLeft className="h-4 w-4" strokeWidth={1.5} /> : <ArrowRight className="h-4 w-4" strokeWidth={1.5} />}
                  </button>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
