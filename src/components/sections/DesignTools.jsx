import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { Link2, MoveHorizontal, Pause, Play } from 'lucide-react'
import { ffe, moodPalette, toolSteps } from '../../data/experience'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import '../../styles/tools.css'

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']
const TOOL_COUNT = toolSteps.filter((s) => s.unit === 'tools').reduce((n, s) => n + s.tools.length, 0)

/** CSS treatments that turn one render into another state of it. */
const LOOKS = {
  mono: { filter: 'grayscale(1) contrast(1.05) brightness(1.04)' },
  night: { filter: 'brightness(0.42) saturate(0.6) contrast(1.15)', tint: 'rgba(12, 26, 66, 0.45)' },
  dim: { filter: 'brightness(0.3) saturate(0.7) contrast(1.1)' },
  soft: { filter: 'blur(2.5px) saturate(0.8) contrast(0.92)', scale: 1.04 },
}

// Each tool is coloured by its family, shaded by its place in that family's list.
// Tools borrowed from another step (the mood board) go to the end of their family.
const families = {}
for (const borrowed of [false, true]) {
  for (const s of toolSteps) {
    for (const t of s.tools) if (Boolean(t.family) === borrowed) (families[t.family ?? s.key] ??= []).push(t.name)
  }
}
function colourOf(tool, stepKey) {
  const family = tool.family ?? stepKey
  const list = families[family]
  const i = list.indexOf(tool.name)
  return { 'data-family': family, style: { '--t-step': list.length > 1 ? `${Math.round((i / (list.length - 1)) * 100)}%` : '0%' } }
}

const aed = new Intl.NumberFormat('en-US')

function Board({ kind, split }) {
  if (kind === 'palette') {
    return (
      <div className="tl-board tl-palette">
        <div>
          {moodPalette.colors.map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </div>
        <p>{moodPalette.label}</p>
      </div>
    )
  }
  if (kind === 'materials') {
    return (
      <div className={`tl-board tl-materials${split ? ' tl-split' : ''}`}>
        <p className="tl-board-title">
          Material board <small>· Living room</small>
        </p>
        <ul>
          {ffe.items.map((it, i) => (
            <li key={it.code} style={{ animationDelay: `${i * 50}ms` }}>
              <span className="tl-swatch" style={{ backgroundColor: it.swatch }} />
              <b>{it.material}</b>
              <small>
                {it.code} · {it.category}
              </small>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  const total = ffe.items.reduce((n, it) => n + it.qty * it.price, 0)
  return (
    <div className={`tl-board tl-schedule${split ? ' tl-split' : ''}`}>
      <p className="tl-board-title">
        FF&amp;E schedule <small>· Living room · Indicative, AED</small>
      </p>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Item</th>
            <th className="tl-num-col">Qty</th>
            <th className="tl-num-col">AED</th>
          </tr>
        </thead>
        <tbody>
          {ffe.items.map((it, i) => (
            <tr key={it.code} style={{ animationDelay: `${i * 45}ms` }}>
              <td className="tl-code">{it.code}</td>
              <td>
                <span className="tl-dot" style={{ background: it.swatch }} />
                {it.name}
              </td>
              <td className="tl-num-col">
                {it.qty} {it.unit}
              </td>
              <td className="tl-num-col">{aed.format(it.qty * it.price)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td />
            <td>{ffe.items.length} items</td>
            <td />
            <td className="tl-num-col">{aed.format(total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

/** One image, with its look, zoom or changed area applied. */
function Shot({ shot, alt = '', style, split }) {
  if (shot.board) return <Board kind={shot.board} split={split} />
  const look = shot.look && LOOKS[shot.look]
  const transform = [look?.scale && `scale(${look.scale})`, shot.zoom && `scale(${shot.zoom.scale})`].filter(Boolean).join(' ')
  return (
    <span className="tl-shot" style={style}>
      <img src={shot.src} alt={alt} loading="lazy" decoding="async" draggable={false} style={{ filter: look?.filter, transform: transform || undefined, transformOrigin: shot.zoom?.origin }} />
      {look?.tint && <span className="tl-tint" style={{ background: look.tint }} />}
      {shot.patch && <img src={shot.src} alt="" aria-hidden="true" draggable={false} style={{ clipPath: shot.patch.clip, filter: shot.patch.filter }} />}
    </span>
  )
}

function Compare({ media }) {
  const [pos, setPos] = useState(50)
  const ref = useRef(null)
  const moveTo = (clientX) => {
    const r = ref.current?.getBoundingClientRect()
    if (r) setPos(Math.round(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100))))
  }
  return (
    <>
      <div
        ref={ref}
        role="img"
        aria-label={`${media.beforeLabel} and ${media.afterLabel} compared`}
        className="tl-stage tl-compare"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          moveTo(e.clientX)
        }}
        onPointerMove={(e) => e.buttons && moveTo(e.clientX)}
      >
        <Shot shot={media.after} />
        <Shot shot={media.before} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="tl-compare-line" style={{ left: `${pos}%` }} aria-hidden="true" />
        <span className="tl-compare-knob" style={{ left: `${pos}%` }} aria-hidden="true">
          <MoveHorizontal className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className="tl-tag tl-tag-dark">{media.beforeLabel}</span>
        <span className="tl-tag tl-tag-light">{media.afterLabel}</span>
      </div>
      <label className="tl-foot tl-range">
        Compare
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={`Compare ${media.beforeLabel} and ${media.afterLabel}`} />
      </label>
    </>
  )
}

const HOLD = 3.6 // seconds each frame leads the film
const FADE = 1.2
const TAIL = 2.4 // extra time on the last frame
const WIPE = 2.4
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function FilmFrame({ shot, i, t, total, media }) {
  const start = i * HOLD
  // Everything above the first frame fades out at the end, so the loop is seamless.
  const opacity = useTransform(t, (v) => {
    if (i === 0) return 1
    const out = clamp01((total - v) / FADE)
    return media.transition === 'wipe' ? out : clamp01((v - start) / FADE) * out
  })
  const clipPath = useTransform(t, (v) => (media.transition === 'wipe' && i > 0 ? `inset(${(1 - clamp01((v - start) / WIPE)) * 100}% 0 0 0)` : 'none'))
  // A slow push-in on each frame of a walk-through (frame 0 restarts as it comes back into view).
  const scale = useTransform(t, (v) => {
    if (!media.drift) return 1
    const local = i === 0 ? (v + FADE) % total : v - start
    return 1 + 0.07 * clamp01(local / (HOLD + 2 * FADE))
  })
  return (
    <motion.div className="tl-shot" style={{ opacity, clipPath, scale, transformOrigin: i % 2 ? '30% 50%' : '70% 50%' }}>
      <Shot shot={shot} />
    </motion.div>
  )
}

/** A looping film made from frames, with a player bar. Plays while it is on screen. */
function Film({ media, name }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { amount: 0.4 })
  const [playing, setPlaying] = useState(!reduce)
  const [second, setSecond] = useState(0)
  const t = useMotionValue(0)
  const total = media.frames.length * HOLD + TAIL
  const progress = useTransform(t, (v) => v / total)
  // Frames that line up (sketch and render) share one slow zoom, so they stay aligned.
  const zoom = useTransform(t, (v) => (media.drift ? 1 : 1 + 0.05 * Math.sin((Math.PI * v) / total)))

  useAnimationFrame((_, delta) => {
    if (!playing || !inView) return
    const v = (t.get() + Math.min(delta, 100) / 1000) % total
    t.set(v)
    if (Math.floor(v) !== second) setSecond(Math.floor(v))
  })

  if (media.src) {
    return (
      <>
        <div className="tl-stage">
          <video src={media.src} poster={media.poster} muted loop playsInline controls preload="none" aria-label={name} />
        </div>
        <div className="tl-foot" aria-hidden="true" />
      </>
    )
  }

  return (
    <>
      <div ref={ref} className="tl-stage" role="img" aria-label={`${name}: a looping sequence`}>
        <motion.div className="tl-film-frames" style={{ scale: zoom }}>
          {media.frames.map((shot, i) => (
            <FilmFrame key={i} shot={shot} i={i} t={t} total={total} media={media} />
          ))}
        </motion.div>
        <div className="tl-film-bar">
          <button type="button" className="tl-film-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause className="h-4 w-4" fill="currentColor" strokeWidth={0} /> : <Play className="h-4 w-4 translate-x-px" fill="currentColor" strokeWidth={0} />}
          </button>
          <span>
            {clock(second)} / {clock(total)}
          </span>
          <span className="tl-film-track" aria-hidden="true">
            <motion.span style={{ scaleX: progress }} />
          </span>
        </div>
      </div>
      <div className="tl-foot" aria-hidden="true" />
    </>
  )
}

function Media({ tool }) {
  const { media } = tool
  if (media.mode === 'compare') return <Compare media={media} />
  if (media.mode === 'film') return <Film media={media} name={tool.name} />
  return (
    <>
      <div className="tl-stage">
        <Shot shot={media.main} alt={media.mainLabel ?? tool.name} split={Boolean(media.inset)} />
        {media.overlay === 'pins' &&
          ffe.items.map((it, i) => (
            <span key={it.code} className="tl-pin" style={{ left: `${it.x}%`, top: `${it.y}%`, animationDelay: `${150 + i * 70}ms` }} title={it.name} aria-hidden="true">
              {i + 1}
            </span>
          ))}
        {media.overlay === 'share' && (
          <div className="tl-share">
            <span className="tl-share-icon">
              <Link2 className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <b>Your villa, concept review</b>
              <small>8 stills · 1 film · FF&amp;E schedule</small>
            </span>
            <span className="tl-share-state">Shared</span>
          </div>
        )}
        {media.inset && (
          <figure className={`tl-inset${media.main.board ? ' tl-inset-board' : ''}`}>
            <div className="tl-inset-media">
              <Shot shot={media.inset} alt={media.insetLabel} />
            </div>
            <figcaption>{media.insetLabel}</figcaption>
          </figure>
        )}
        {media.mainLabel && !media.main.board && <span className="tl-tag tl-tag-light">{media.mainLabel}</span>}
      </div>
      <div className="tl-foot" aria-hidden="true" />
    </>
  )
}

/** Image files a step will show, so they can load before they are picked. */
function sourcesOf(step) {
  const out = []
  const add = (shot) => shot?.src && out.push(shot.src)
  for (const { media: m } of step.tools) [m.main, m.inset, m.before, m.after, ...(m.frames ?? [])].forEach(add)
  return out
}

/** Every Apex Aora design tool, grouped by the six steps of a project. */
export default function DesignTools() {
  const [stepIndex, setStepIndex] = useState(0)
  const [toolIndex, setToolIndex] = useState(0)
  const tabs = useRef([])
  const section = useRef(null)
  const near = useInView(section, { once: true, margin: '300px 0px' })

  const step = toolSteps[stepIndex]
  const tool = step.tools[toolIndex] ?? step.tools[0]
  const colour = colourOf(tool, step.key)

  useEffect(() => {
    if (!near) return
    for (const src of sourcesOf(step)) new Image().src = src
  }, [near, step])

  const pickStep = (i) => {
    setStepIndex(i)
    setToolIndex(0)
  }

  const onKeyDown = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const i = (stepIndex + d + toolSteps.length) % toolSteps.length
    pickStep(i)
    tabs.current[i]?.focus()
  }

  return (
    <section ref={section} id="tools" className="tl relative py-28 sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="02" label="Design Tools" title="Every tool," accent="step by step." className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="max-w-[420px] text-[16px] leading-relaxed text-[var(--tl-muted)]">
              {WORDS[TOOL_COUNT] ?? TOOL_COUNT} tools across the {WORDS[toolSteps.length].toLowerCase()} steps of an Apex Aora project. Choose a step, then a tool.
            </p>
          </Reveal>
        </div>

        <Reveal className="tl-steps mt-14" role="tablist" aria-label="Project steps">
          {toolSteps.map((s, i) => (
            <button
              key={s.key}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`tl-tab-${i}`}
              aria-selected={i === stepIndex}
              aria-controls="tl-panel"
              tabIndex={i === stepIndex ? 0 : -1}
              onKeyDown={onKeyDown}
              onClick={() => pickStep(i)}
              className="tl-color"
              data-family={s.key}
              style={{ '--t-step': '40%' }}
            >
              <span className="tl-num">{i + 1}</span>
              <span className="tl-step-name">
                <b>{s.name}</b>
                <small>
                  {s.tools.length} {s.unit}
                </small>
              </span>
            </button>
          ))}
        </Reveal>

        <Reveal className="mt-8">
          <div role="tabpanel" id="tl-panel" aria-labelledby={`tl-tab-${stepIndex}`} className="tl-body tl-color" {...colour}>
            <div className="tl-visual">
              <div key={`${step.key}-${tool.name}`} className="tl-media">
                <Media tool={tool} />
              </div>
            </div>

            <div className="tl-side">
              <ul className="tl-list" aria-label={`${step.name} step`}>
                {step.tools.map((t, i) => (
                  <li key={t.name}>
                    <button type="button" aria-pressed={i === toolIndex} onClick={() => setToolIndex(i)} className="tl-color" {...colourOf(t, step.key)}>
                      {t.name}
                    </button>
                  </li>
                ))}
              </ul>

              <div key={tool.name} className="tl-detail" aria-live="polite">
                <h3>{tool.name}</h3>
                <p>{tool.text}</p>
              </div>

              <dl className="tl-ways">
                <dt>
                  <a href="/studio">Online · DIY &amp; AI</a>
                </dt>
                <dd>{step.diy}</dd>
                <dt>
                  <a href="/consult">Apex Aora Designer</a>
                </dt>
                <dd>{step.designer}</dd>
              </dl>
              <p className="tl-note">Concept imagery.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
