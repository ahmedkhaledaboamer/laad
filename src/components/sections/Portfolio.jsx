import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { laadProjects, groupProjects } from '../../data/projects'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useSite } from '../../lib/SiteContext'
import { EASE, EASE_EXPO } from '../../lib/animations'
import { SectionLabel } from '../ui/SectionHeader'
import SplitText from '../ui/SplitText'
import ProjectCard from '../ui/ProjectCard'
import Button from '../ui/Button'

const TABS = [
  { key: 'laad', label: 'LAAD Projects', projects: laadProjects },
  { key: 'group', label: 'Group Projects', projects: groupProjects },
]

function Tabs({ tab, setTab }) {
  return (
    <div role="tablist" aria-label="Project type" className="inline-flex rounded-full border border-white/20 p-1">
      {TABS.map((t) => (
        <button
          key={t.key}
          role="tab"
          type="button"
          aria-selected={tab === t.key}
          onClick={() => setTab(t.key)}
          data-cursor="link"
          className="relative whitespace-nowrap rounded-full px-5 py-3 text-[10.5px] font-semibold uppercase tracking-[0.2em] sm:px-6"
        >
          {tab === t.key && (
            <motion.span layoutId="portfolio-tab" className="absolute inset-0 rounded-full bg-gold" transition={{ duration: 0.5, ease: EASE }} />
          )}
          <span className={`relative z-10 transition-colors duration-300 ${tab === t.key ? 'text-ink' : 'text-white/70 hover:text-white'}`}>{t.label}</span>
        </button>
      ))}
    </div>
  )
}

function IntroCard({ tab }) {
  return (
    <div className="flex h-full w-[min(380px,80vw)] shrink-0 flex-col justify-between border border-white/10 p-8 lg:p-10">
      <span className="label text-[10px] text-gold">{tab === 'laad' ? 'LAAD Studio' : 'LA Group · Live Arch'}</span>
      <p className="font-serif text-3xl font-light leading-snug text-white/90 lg:text-4xl">
        {tab === 'laad'
          ? 'Villas, interiors and master plans — designed in Dubai, built for the way you live.'
          : 'Auditoriums, cinemas and facades delivered by Live Arch, our sister company.'}
      </p>
      <span className="label flex items-center gap-3 text-[10px] text-white/50">
        Scroll <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>
    </div>
  )
}

function EndCard() {
  return (
    <div className="flex h-full w-[min(460px,85vw)] shrink-0 flex-col items-start justify-center gap-8 bg-gold p-10 text-ink">
      <span className="label text-[10px]">Your space, next</span>
      <p className="font-serif text-4xl leading-tight lg:text-5xl">Have a project in mind?</p>
      <Button href="#contact" variant="dark">
        Book a Free Consultation
      </Button>
    </div>
  )
}

function Lightbox({ list, index, onClose, onStep }) {
  const p = list[index]
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onStep])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      className="fixed inset-0 z-[95] flex flex-col bg-ink/95 text-white backdrop-blur-md"
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.9, ease: EASE_EXPO }}
      data-lenis-prevent
    >
      <div className="container-site flex h-20 items-center justify-between">
        <span className="font-serif text-lg text-white/60 tabular-nums">
          <span className="text-white">{String(index + 1).padStart(2, '0')}</span> / {String(list.length).padStart(2, '0')}
        </span>
        <button type="button" onClick={onClose} data-cursor="link" aria-label="Close" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-gold hover:text-gold">
          <X className="h-5 w-5" strokeWidth={1.25} />
        </button>
      </div>
      <div className="container-site grid flex-1 items-center gap-10 overflow-y-auto pb-10 lg:grid-cols-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.title}
            className="relative aspect-[4/3] overflow-hidden lg:col-span-8 lg:aspect-[16/10]"
            initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 0% 100%)' }}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
          >
            <motion.img
              src={p.image}
              alt={p.alt}
              style={{ objectPosition: p.position }}
              className="h-full w-full object-cover"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, ease: EASE }}
            />
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div
            key={p.title + '-text'}
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.8, ease: EASE } }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
          >
            <span className="label text-[10px] text-gold">{p.category}</span>
            <h3 className="mt-5 font-serif text-5xl font-light leading-[1.02] lg:text-6xl">{p.title}</h3>
            {p.client && <p className="mt-4 text-white/60">{p.client}</p>}
            {p.description && <p className="mt-8 text-[17px] leading-relaxed text-white/75">{p.description}</p>}
            <div className="mt-12 flex gap-3">
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onStep(d)}
                  data-cursor="link"
                  aria-label={d < 0 ? 'Previous project' : 'Next project'}
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  {d < 0 ? <ArrowLeft className="h-5 w-5" strokeWidth={1.25} /> : <ArrowRight className="h-5 w-5" strokeWidth={1.25} />}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const [tab, setTab] = useState('laad')
  const [openIndex, setOpenIndex] = useState(null)
  const [distance, setDistance] = useState(0)
  const [current, setCurrent] = useState(1)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const { lenis } = useSite()
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const projects = TABS.find((t) => t.key === tab).projects

  // How far the track has to travel sideways.
  useLayoutEffect(() => {
    if (!isDesktop || !trackRef.current) return
    const measure = () => setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [isDesktop, tab])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  // The gallery leans into the direction of travel, more the faster you scroll.
  const speed = useVelocity(scrollYProgress)
  const skewX = useSpring(useTransform(speed, [-1.2, 0, 1.2], [5, 0, -5], { clamp: true }), { stiffness: 220, damping: 30 })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setCurrent(Math.min(projects.length, Math.max(1, Math.ceil(v * projects.length + 0.0001)))))

  const changeTab = (k) => {
    if (k === tab) return
    setTab(k)
    const top = sectionRef.current.getBoundingClientRect().top
    if (isDesktop && top < 0 && lenis) lenis.scrollTo(sectionRef.current, { duration: 1.2 })
  }

  useEffect(() => {
    if (openIndex !== null) lenis?.stop()
    else lenis?.start()
  }, [openIndex, lenis])

  const step = useCallback((d) => setOpenIndex((i) => (i + d + projects.length) % projects.length), [projects.length])

  const header = (
    <div className="container-site flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <SectionLabel n="03" tone="light">
          Selected Work
        </SectionLabel>
        <h2 className="h-display mt-8 text-white lg:mt-6">
          <SplitText text="Spaces we've" /> <SplitText text="shaped." wordClassName="italic text-gold-light" delay={0.15} />
        </h2>
      </div>
      <div className="flex flex-col items-start gap-6 lg:items-end">
        <Tabs tab={tab} setTab={changeTab} />
        {isDesktop && (
          <div className="flex items-center gap-4">
            <span className="font-serif text-lg tabular-nums text-white">{String(current).padStart(2, '0')}</span>
            <span className="relative h-px w-40 bg-white/15">
              <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-gold" />
            </span>
            <span className="font-serif text-lg tabular-nums text-white/40">{String(projects.length).padStart(2, '0')}</span>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative bg-charcoal text-white"
      style={isDesktop ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      {isDesktop ? (
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden pb-10 pt-28">
          {header}
          <div className="mt-10 min-h-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                ref={trackRef}
                style={{ x, skewX }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex h-full w-max gap-6 pl-12 pr-12"
              >
                <IntroCard tab={tab} />
                {projects.map((p, i) => (
                  <ProjectCard key={p.title} project={p} index={i} onOpen={() => setOpenIndex(i)} />
                ))}
                <EndCard />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="py-28 sm:py-36">
          {header}
          <div className="container-site mt-14 grid gap-5 sm:grid-cols-2">
            {projects.map((p, i) => (
              <motion.div
                key={tab + p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: EASE, delay: (i % 2) * 0.08 }}
              >
                <ProjectCard project={p} index={i} onOpen={() => setOpenIndex(i)} />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {openIndex !== null && <Lightbox list={projects} index={openIndex} onClose={() => setOpenIndex(null)} onStep={step} />}
      </AnimatePresence>
    </section>
  )
}
