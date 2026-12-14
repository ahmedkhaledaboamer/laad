import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'
import { toolSteps } from '../../data/experience'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import { EASE } from '../../lib/animations'

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']
const TOTAL = toolSteps.reduce((n, s) => n + s.tools.length, 0)

/** CSS "looks" that turn a render into its own before state. */
const LOOKS = {
  mono: { filter: 'grayscale(1) contrast(1.05) brightness(1.02)' },
  night: { filter: 'brightness(0.42) saturate(0.6) contrast(1.15)', overlay: 'rgba(12, 26, 66, 0.45)' },
  dim: { filter: 'brightness(0.3) saturate(0.7) contrast(1.1)' },
  soft: { filter: 'blur(3px) saturate(0.75) contrast(0.92)', scale: 1.03 },
  cool: { filter: 'saturate(0.45) brightness(1.04)', overlay: 'rgba(140, 170, 215, 0.35)' },
}

function Before({ tool }) {
  if (tool.before.sketch) return <img loading="lazy" decoding="async" src={tool.before.sketch} alt={`${tool.name}: ${tool.labels[0]}`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
  const look = LOOKS[tool.before.look]
  return (
    <>
      <img loading="lazy" decoding="async" src={tool.image} alt={`${tool.name}: ${tool.labels[0]}`} draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ filter: look.filter, transform: look.scale ? `scale(${look.scale})` : undefined }} />
      {look.overlay && <span className="absolute inset-0 mix-blend-multiply" style={{ background: look.overlay }} />}
    </>
  )
}

/** Every LAAD design tool, grouped by project stage, each with a before / after comparison. */
export default function DesignTools() {
  const [stepIndex, setStepIndex] = useState(0)
  const [toolIndex, setToolIndex] = useState(0)
  const [pos, setPos] = useState(50)
  const frame = useRef(null)
  const dragging = useRef(false)
  const inView = useInView(frame, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()

  const step = toolSteps[stepIndex]
  const tool = step.tools[toolIndex]

  // A sweep each time a tool is shown, so the comparison explains itself.
  const sweep = () => {
    if (reduce) return setPos(50)
    const c = animate(88, 50, { duration: 1.4, ease: EASE, onUpdate: setPos })
    return () => c.stop()
  }
  useEffect(() => {
    if (inView) return sweep()
  }, [inView, stepIndex, toolIndex]) // eslint-disable-line react-hooks/exhaustive-deps

  const pickStep = (i) => {
    setStepIndex(i)
    setToolIndex(0)
  }

  const moveTo = (clientX) => {
    const r = frame.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }

  return (
    <section id="tools" className="relative bg-paper py-28 sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="02" label="Design Tools" title="Every idea," accent="step by step." className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-mute">
              {WORDS[TOTAL] ?? TOTAL} tools across the {WORDS[toolSteps.length].toLowerCase()} stages of a LAAD project. Choose a
              stage, then a tool, and drag to compare.
            </p>
          </Reveal>
        </div>

        {/* Stages */}
        <Reveal className="-mx-5 mt-14 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" data-lenis-prevent>
          <div className="grid min-w-[880px] grid-cols-6 gap-2.5">
            {toolSteps.map((s, i) => {
              const on = i === stepIndex
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => pickStep(i)}

                  aria-pressed={on}
                  className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-colors duration-500 ${on ? 'border-accent text-ink' : 'border-ink/10 bg-white/40 hover:border-ink/30'}`}
                >
                  <span aria-hidden="true" className={`absolute inset-0 bg-accent transition-[opacity,transform] duration-500 ease-lux ${on ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`} />
                  <span className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] tabular-nums transition-colors duration-500 ${on ? 'bg-ink text-accent-light' : 'border border-ink/20 text-mute'}`}>{i + 1}</span>
                  <span className="relative">
                    <span className="block text-[15px] font-medium leading-tight">{s.title}</span>
                    <span className={`block text-[12px] ${on ? 'text-ink/70' : 'text-mute'}`}>
                      {s.tools.length} {s.unit}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Panel */}
        <Reveal className="mt-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-bone via-[#efe8da] to-paper p-4 sm:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <div
                ref={frame}
                className="relative aspect-[4/3] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl bg-ink sm:aspect-[16/10]"
                onPointerDown={(e) => {
                  dragging.current = true
                  e.currentTarget.setPointerCapture(e.pointerId)
                  moveTo(e.clientX)
                }}
                onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
                onPointerUp={() => (dragging.current = false)}
                onPointerCancel={() => (dragging.current = false)}
              >
                <AnimatePresence initial={false}>
                  <motion.div key={`${step.key}-${toolIndex}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
                    <img loading="lazy" decoding="async" src={tool.image} alt={`${tool.name}: ${tool.labels[1]}`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                      <Before tool={tool} />
                    </div>
                  </motion.div>
                </AnimatePresence>

                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1.5 text-[12px] font-medium text-white">{tool.labels[0]}</span>
                <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-ink">{tool.labels[1]}</span>

                <div className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
                  <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg">
                    <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
              </div>

              <label className="mt-5 flex items-center gap-4">
                <span className="text-[13px] text-mute">Compare</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.5}
                  value={pos}
                  onChange={(e) => setPos(Number(e.target.value))}
                  aria-label={`Compare ${tool.labels[0]} and ${tool.labels[1]}`}
                  className="range-gold h-1.5 flex-1 cursor-pointer appearance-none rounded-full"
                  style={{ background: `linear-gradient(to right, #b08d57 ${pos}%, rgba(11,11,11,0.12) ${pos}%)` }}
                />
              </label>
            </div>

            <div className="flex min-w-0 flex-col lg:col-span-5">
              <ul className="space-y-1.5">
                {step.tools.map((t, i) => {
                  const on = i === toolIndex
                  return (
                    <li key={t.name}>
                      <button
                        type="button"
                        onClick={() => setToolIndex(i)}

                        aria-pressed={on}
                        className={`relative w-full overflow-hidden rounded-xl px-4 py-3 text-left text-[15px] transition-colors duration-300 ${on ? 'text-white' : 'bg-white/50 text-ink/80 hover:bg-white/80'}`}
                      >
                        <span aria-hidden="true" className={`absolute inset-0 bg-ink transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`} />
                        <span className="relative flex items-center justify-between gap-4">
                          {t.name}
                          {on && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              <AnimatePresence mode="wait">
                <motion.div key={tool.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: EASE }} className="mt-8 flex flex-1 flex-col">
                  <h3 className="font-serif text-4xl font-light">{tool.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{tool.text}</p>

                  <dl className="mt-auto pt-10 text-[14px]">
                    <div className="grid grid-cols-[150px_1fr] gap-4 border-t border-ink/15 py-3.5">
                      <dt className="text-accent-deep">
                        <a href="/studio" className="hover:underline">Online · DIY & AI</a>
                      </dt>
                      <dd>{tool.diy}</dd>
                    </div>
                    <div className="grid grid-cols-[150px_1fr] gap-4 border-t border-ink/15 py-3.5">
                      <dt className="text-accent-deep">
                        <a href="/consult" className="hover:underline">LAAD Designer</a>
                      </dt>
                      <dd>{tool.designer}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-[12px] text-mute">Concept imagery.</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
