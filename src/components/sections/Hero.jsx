import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { IMG } from '../../data/images'
import { siteConfig } from '../../data/siteConfig'
import { useSite, scrollToTarget } from '../../lib/SiteContext'
import { EASE, EASE_EXPO } from '../../lib/animations'
import SplitText from '../ui/SplitText'
import SketchFrame from '../ui/SketchFrame'
import Button from '../ui/Button'

/** Round badge with text running along its edge, spinning slowly. */
function ScrollBadge({ onClick }) {
  return (
    <button type="button" onClick={onClick} data-cursor="link" aria-label="Scroll to About" className="group relative h-28 w-28 sm:h-32 sm:w-32">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow text-white/70">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-current text-[8.5px] uppercase tracking-[0.32em]" style={{ fontFamily: 'Manrope' }}>
          <textPath href="#badge-circle">Scroll · Discover · LAAD · Dubai ·</textPath>
        </text>
      </svg>
      <span className="absolute inset-[34%] flex items-center justify-center rounded-full border border-gold text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
        <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          ↓
        </motion.span>
      </span>
    </button>
  )
}

export default function Hero() {
  const { ready, lenis } = useSite()
  const reduce = useReducedMotion()
  const ref = useRef(null)

  // Scroll: the hero stays pinned while the next section slides over it like a curtain.
  // As it is covered it shrinks, rounds its corners and dims; the copy lifts away first.
  const { scrollY } = useScroll()
  const [vh, setVh] = useState(900)
  useEffect(() => {
    const set = () => setVh(window.innerHeight)
    set()
    window.addEventListener('resize', set)
    return () => window.removeEventListener('resize', set)
  }, [])
  const still = reduce
  const imgY = useTransform(scrollY, [0, vh], ['0%', still ? '0%' : '12%'])
  const imgScale = useTransform(scrollY, [0, vh], [1, still ? 1 : 1.12])
  const copyY = useTransform(scrollY, [0, vh * 0.8], ['0%', still ? '0%' : '-35%'])
  const copyOpacity = useTransform(scrollY, [0, vh * 0.55], [1, 0])
  const shellScale = useTransform(scrollY, [0, vh], [1, still ? 1 : 0.9])
  const shellRadius = useTransform(scrollY, [0, vh], [0, still ? 0 : 28])
  const dim = useTransform(scrollY, [0, vh], [0, 0.65])

  // Mouse: the image drifts against the pointer for depth.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const frameX = useTransform(sx, (v) => v * -1.8)
  const frameY = useTransform(sy, (v) => v * -1.8)

  useEffect(() => {
    if (reduce) return
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * -24)
      my.set((e.clientY / window.innerHeight - 0.5) * -24)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, mx, my])

  const [l1, l2] = siteConfig.heroLines

  return (
    <section id="top" ref={ref} className="sticky top-0 h-[100svh] min-h-[680px] overflow-hidden bg-ink">
     <motion.div
      style={{ scale: shellScale, borderRadius: shellRadius }}
      className="relative isolate flex h-full origin-[50%_0%] flex-col overflow-hidden bg-ink text-white will-change-transform"
     >
      {/* Background image: curtain reveal on load, then mouse + scroll parallax */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ clipPath: 'inset(12% 12% 12% 12%)' }}
        animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.6, ease: EASE_EXPO }}
      >
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute -inset-[4%]">
          <motion.img
            src={IMG.hero}
            alt="Luxury waterfront villa overlooking the Dubai skyline"
            style={{ x: sx, y: sy }}
            className="h-full w-full scale-[1.06] object-cover grayscale-[85%]"
            initial={{ scale: 1.35 }}
            animate={ready ? { scale: 1.06 } : undefined}
            transition={{ duration: 2.6, ease: EASE }}
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,11,11,0.8)_0%,rgba(11,11,11,0.25)_38%,rgba(11,11,11,0.55)_70%,rgba(11,11,11,0.95)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_60%,transparent_30%,rgba(11,11,11,0.6)_100%)]" />

      {/* Sketched frame floating with the mouse, echoing the logo */}
      <motion.div style={{ x: frameX, y: frameY }} className="pointer-events-none absolute right-[7%] top-[16%] -z-10 hidden h-[56%] w-[28%] text-gold/40 lg:block">
        <SketchFrame className="h-full w-full" draw="mount" play={ready} delay={0.6} strokeWidth={1.2} />
      </motion.div>


      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="container-site flex flex-1 flex-col justify-end pb-10 pt-32 sm:pb-14">
        <motion.p
          className="label flex items-center gap-4 text-gold"
          initial={{ opacity: 0, x: -20 }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
        >
          <motion.span className="h-px bg-gold" initial={{ width: 0 }} animate={ready ? { width: 40 } : undefined} transition={{ duration: 1, ease: EASE, delay: 0.5 }} />
          {siteConfig.region}
        </motion.p>

        <h1 className="mt-7 font-serif text-[clamp(3.1rem,9.4vw,9.5rem)] font-light leading-[0.9] tracking-[-0.03em]">
          <SplitText text={l1} by="char" play={ready} delay={0.55} stagger={0.028} className="block" />
          <SplitText text={l2} by="char" play={ready} delay={0.85} stagger={0.028} className="block" wordClassName="italic text-gold-light" />
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 1.5 }}
            className="flex flex-col gap-8"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-white/70 sm:text-base">
              Architects and interior designers under one roof — taking villas, residences and commercial spaces
              from the first sketch to the final handover.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="#contact" variant="gold">
                Book a Free Consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
              <Button href="#portfolio" variant="outline">
                View Our Work
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 1.4, ease: EASE, delay: 1.6 }}
            className="hidden self-end md:block"
          >
            <ScrollBadge onClick={() => scrollToTarget(lenis, '#about')} />
          </motion.div>
        </div>

        {/* Promise strip */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.9 }}
          className="mt-12 flex flex-wrap items-center gap-y-3 border-t border-white/15 pt-6"
        >
          {siteConfig.promises.map((p, i) => (
            <li key={p} className="flex items-center">
              {i > 0 && <span className="mx-4 h-3 w-px bg-gold/60 sm:mx-8" aria-hidden="true" />}
              <span className="label text-[10px] text-white/75">{p}</span>
            </li>
          ))}
          <li className="label ml-auto hidden text-[10px] text-white/40 md:block">Est. 15+ Years</li>
        </motion.ul>
      </motion.div>
      <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-black" />
     </motion.div>
    </section>
  )
}
