import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, MessageSquareText, Sparkles, Wand2, X } from 'lucide-react'
import { CATEGORIES, conceptsIn } from '../../data/concepts'
import { byId, PALETTES, SPACES, STYLES } from '../../data/studio'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useSite } from '../../lib/SiteContext'
import { EASE, EASE_EXPO } from '../../lib/animations'
import { SectionLabel } from '../ui/SectionHeader'
import SplitText from '../ui/SplitText'
import ProjectCard from '../ui/ProjectCard'
import Button from '../ui/Button'

function Tabs({ tab, setTab }) {
  return (
    <div role="tablist" aria-label="Concept category" className="flex max-w-3xl flex-wrap gap-2 lg:justify-end">
      {CATEGORIES.map((c) => (
        <button
          key={c}
          role="tab"
          type="button"
          aria-selected={tab === c}
          onClick={() => setTab(c)}

          className="relative whitespace-nowrap rounded-full border border-white/15 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em]"
        >
          <span aria-hidden="true" className={`absolute inset-0 rounded-full bg-white transition-[opacity,transform] duration-500 ease-lux ${tab === c ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`} />
          <span className={`relative z-10 transition-colors duration-300 ${tab === c ? 'text-ink' : 'text-white/65 hover:text-white'}`}>{c}</span>
        </button>
      ))}
    </div>
  )
}

/** Links that carry a concept into the Studio, the AI consultation or a booking. */
export function conceptLinks(c) {
  const studio = `/studio?space=${c.space}&style=${c.style}&palette=${c.palette}&from=${encodeURIComponent(c.title)}`
  const prompt = `I love the "${c.title}" concept — ${c.description} I'd like something like this for my ${byId(SPACES, c.space).label.toLowerCase()}, in a ${byId(STYLES, c.style).label.toLowerCase()} style.`
  return { studio, ai: `/ai?prompt=${encodeURIComponent(prompt)}`, consult: `/consult?concept=${encodeURIComponent(c.title)}` }
}

function IntroCard({ tab }) {
  return (
    <div className="flex h-full w-[min(380px,80vw)] shrink-0 flex-col justify-between border border-white/10 p-8 lg:p-10">
      <span className="label text-[10px] text-accent">{tab}</span>
      <p className="font-serif text-3xl font-light leading-snug text-white/90 lg:text-4xl">
        Explore design directions, pick the one that feels like you — then make it yours.
      </p>
      <span>
        <span className="label flex items-center gap-3 text-[10px] text-white/50">
          Scroll to explore <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
        <span className="mt-4 block text-[12px] leading-relaxed text-white/45">Images illustrate a direction, not completed projects.</span>
      </span>
    </div>
  )
}

function EndCard() {
  return (
    <div className="flex h-full w-[min(460px,85vw)] shrink-0 flex-col items-start justify-center gap-8 bg-white p-10 text-ink">
      <span className="label text-[10px]">Your idea, next</span>
      <p className="font-serif text-4xl leading-tight lg:text-5xl">Imagine your own space.</p>
      <Button href="/studio" variant="dark">
        Open the Design Studio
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
      className="fixed inset-0 z-[95] flex flex-col bg-ink/95 text-white"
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
        <button type="button" onClick={onClose} aria-label="Close" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-accent hover:text-accent">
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
            <motion.img loading="lazy" decoding="async"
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
            <span className="label text-[10px] text-accent">Concept · {p.category}</span>
            <h3 className="mt-5 font-serif text-5xl font-light leading-[1.02] lg:text-6xl">{p.title}</h3>
            {p.description && <p className="mt-8 text-[17px] leading-relaxed text-white/75">{p.description}</p>}
            <div className="mt-6 flex gap-1.5">
              {byId(PALETTES, p.palette).colors.map((col) => (
                <span key={col} className="h-6 w-6 rounded-full border border-white/15" style={{ background: col }} />
              ))}
            </div>
            <div className="mt-10 grid gap-2">
              {[
                [conceptLinks(p).studio, Wand2, 'Design this in the Studio'],
                [conceptLinks(p).ai, Sparkles, 'Explore it with Apex Aora AI'],
                [conceptLinks(p).consult, MessageSquareText, 'Discuss it with a designer'],
              ].map(([href, Icon, label]) => (
                <a key={label} href={href} onClick={onClose} className="group flex items-center justify-between border-b border-white/15 py-4 text-[15px] transition-colors hover:text-white">
                  <span className="flex items-center gap-3 text-white/80 group-hover:text-white">
                    <Icon className="h-4 w-4" strokeWidth={1.25} /> {label}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1" strokeWidth={1.25} />
                </a>
              ))}
            </div>
            <div className="mt-10 flex gap-3">
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onStep(d)}

                  aria-label={d < 0 ? 'Previous project' : 'Next project'}
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-accent hover:bg-accent hover:text-ink"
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
  const [tab, setTab] = useState('Featured')
  const [openIndex, setOpenIndex] = useState(null)
  const [distance, setDistance] = useState(0)
  const [current, setCurrent] = useState(1)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const { lenis } = useSite()
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const projects = conceptsIn(tab)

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
          Concept Explorer
        </SectionLabel>
        <h2 className="h-display mt-8 text-white lg:mt-6">
          <SplitText text="Explore what" /> <SplitText text="could be." wordClassName="italic text-white/55" delay={0.15} />
        </h2>
      </div>
      <div className="flex flex-col items-start gap-6 lg:items-end">
        <Tabs tab={tab} setTab={changeTab} />
        {isDesktop && (
          <div className="flex items-center gap-4">
            <span className="font-serif text-lg tabular-nums text-white">{String(current).padStart(2, '0')}</span>
            <span className="relative h-px w-40 bg-white/15">
              <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-accent" />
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
                style={{ x }}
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
          <p className="container-site mt-8 text-[12px] text-white/45">Images illustrate a direction, not completed projects.</p>
          <div className="container-site mt-6 grid gap-5 sm:grid-cols-2">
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
