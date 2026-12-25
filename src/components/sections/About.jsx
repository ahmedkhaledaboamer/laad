import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { IMG } from '../../data/images'
import { highlights } from '../../data/group'
import { SectionLabel } from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import ParallaxImage from '../ui/ParallaxImage'
import ScribbleUnderline from '../ui/ScribbleUnderline'
import SplitText from '../ui/SplitText'

export default function About() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const floatY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 120, reduce ? 0 : -120])
  const bigY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-paper py-28 sm:py-36 lg:py-44">
      {/* Huge outlined word drifting behind */}
      <motion.span
        aria-hidden="true"
        style={{ y: bigY }}
        className="text-outline pointer-events-none absolute -right-[4vw] top-10 select-none font-serif text-[24vw] leading-none text-ink/[0.06]"
      >
        Studio
      </motion.span>

      <div className="container-site relative grid gap-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <SectionLabel n="05">About Apex Aora</SectionLabel>
          <h2 className="h-display mt-10 text-ink">
            <SplitText text="Architecture and interior design, under" />{' '}
            <ScribbleUnderline>
              <SplitText text="one roof." wordClassName="italic" delay={0.36} />
            </ScribbleUnderline>
          </h2>

          <div className="mt-12 grid gap-8 text-[17px] leading-[1.8] text-mute md:grid-cols-2 md:gap-10">
            <Reveal delay={0.1}>
              <p>
                <span className="font-semibold text-ink">Apex Aora</span> is an architecture consultancy and interior design
                studio based in Dubai, working across the UAE and the GCC. Architects and interior designers sit in the
                same office and take every project from design to handover — so nothing gets lost between teams.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                We don't impose a ready-made style. We listen first, then design. Every detail and material carries a
                touch of <span className="italic text-ink">Italian craftsmanship</span>, and every drawing is built
                around UAE building codes.
              </p>
            </Reveal>
          </div>

          <ul className="mt-16 grid border-t border-ink/15 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <Reveal
                as="li"
                key={h.title}
                delay={0.08 * i}
                className={`group relative border-b border-ink/15 py-8 sm:pr-8 ${i % 2 === 1 ? 'sm:border-l sm:pl-8' : ''}`}
              >
                <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-accent-deep transition-transform duration-700 ease-lux group-hover:scale-x-100" />
                <p className="flex items-baseline gap-3 font-serif text-3xl text-ink">
                  <span className="font-sans text-[11px] text-accent-deep">0{i + 1}</span>
                  {h.title}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{h.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Layered editorial images */}
        <div className="relative lg:col-span-5 lg:col-start-8 lg:pt-16">
          <div className="relative">
            <Reveal className="absolute -bottom-6 -right-6 h-full w-full border border-ink/25 sm:-bottom-8 sm:-right-8" y={0}>
              <span />
            </Reveal>
            <ParallaxImage src={IMG.about} alt="Contemporary house with dark cladding and warm timber at dusk" className="aspect-[4/5] w-full" imgClassName="grayscale" />
          </div>

          <motion.div style={{ y: floatY }} className="absolute -left-10 bottom-[-12%] z-10 hidden w-[46%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] sm:block lg:-left-24">
            <ParallaxImage src={IMG.aboutDetail} alt="Living room with a crystal chandelier and marble walls" className="aspect-[3/4] w-full" imgClassName="grayscale" amount={10} />
          </motion.div>

          {/* Rotating seal */}
          <div className="absolute -top-10 right-6 z-10 flex h-32 w-32 items-center justify-center rounded-full bg-ink text-white sm:h-36 sm:w-36 lg:-right-10">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow text-accent">
              <defs>
                <path id="seal" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text className="fill-current text-[7.5px] uppercase tracking-[0.22em]" style={{ fontFamily: 'Manrope' }}>
                <textPath href="#seal">Italian Touch · UAE Compliant · Turnkey ·</textPath>
              </text>
            </svg>
            <span className="text-center font-serif leading-none">
              <img src="/images/logo/apex-aora-mark.webp" alt="" loading="lazy" className="w-16 sm:w-[72px]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
