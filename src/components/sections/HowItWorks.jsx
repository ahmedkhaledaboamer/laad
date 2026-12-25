import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { chosen, edit, options, pieces, scenes, share, shared, sketch, strip } from '../../data/overview'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import '../../styles/overview.css'

const aed = new Intl.NumberFormat('en-US')
const NIGHT = 'brightness(0.42) saturate(0.6) contrast(1.15)'

/** Places a full-width layer at x/y (%) of the frame, scaled to w% of its width. */
function layer(x, y, w, on, extra = '', delay = 0, radius = 12) {
  const k = w / 100
  return {
    transform: `translate(${x}%, ${y}%) scale(${k})${extra ? ` ${extra}` : ''}`,
    opacity: on ? 1 : 0,
    transitionDelay: `${delay}ms`,
    '--layer-rad': `calc(${(radius / k).toFixed(1)} * var(--u))`,
    '--layer-shadow-y': `calc(${(18 / k).toFixed(1)} * var(--u))`,
    '--layer-shadow-blur': `calc(${(40 / k).toFixed(1)} * var(--u))`,
  }
}

/** The chosen render, with the edited timber wall once the edit has been made. */
function Render({ edited, night }) {
  return (
    <span className="ov-render">
      <img src={options[0].src} alt="" style={{ filter: night ? NIGHT : undefined }} />
      <img src={options[0].src} alt="" className="ov-patch" style={{ clipPath: edit.clip, filter: night ? `${edit.filter} ${NIGHT}` : edit.filter, opacity: edited ? 1 : 0 }} />
      {night && <span className="ov-night-tint" />}
    </span>
  )
}

function Scene({ scene: s }) {
  const at = s === 7 ? shared : chosen
  const show = (on) => ({ opacity: on ? 1 : 0 })
  return (
    <>
      <div className="ov-drop" style={show(s === 0)}>
        Drop a sketch, a plan or a photo
      </div>

      {options.map((o, i) => {
        const style =
          s === 0
            ? layer(42, 35, 16, false, 'scale(.6)')
            : s === 1
              ? layer(o.x, o.y, 26, true, '', i * 120)
              : i === 0
                ? layer(at.x, at.y, at.w, true)
                : layer(o.x, o.y, 26, false, 'scale(.9)')
        return (
          <div key={o.src} className="ov-layer" style={style}>
            {i === 0 ? <Render edited={s >= 3} /> : <img src={o.src} alt="" className="ov-shadow" />}
          </div>
        )
      })}

      <div className="ov-layer" style={layer(at.x, at.y, at.w, s === 4)}>
        <Render edited night />
      </div>

      <div className="ov-layer" style={s === 0 ? layer(37, 24, 26, true, '', 0, 10) : layer(3, 6, 14, s !== 7, '', 0, 10)}>
        <img src={sketch} alt="" className="ov-shadow ov-paper" />
      </div>
      <span className="ov-input" style={show(s >= 1 && s <= 6)}>
        Input
      </span>

      {/* Edit: a selection, the instruction, and the cursor that made it */}
      <span className="ov-marquee" style={{ ...show(s === 3), left: `${edit.box.left}%`, top: `${edit.box.top}%`, width: `${edit.box.width}%`, height: `${edit.box.height}%`, transform: s === 3 ? 'scale(1)' : 'scale(.85)' }} />
      <span className="ov-chip" style={{ ...show(s === 3), left: `${edit.box.left}%`, top: `${edit.box.top + edit.box.height + 2}%`, transform: s === 3 ? 'none' : 'translateY(10px)' }}>
        {edit.label}
      </span>
      <div className="ov-cursor" style={{ ...show(s === 3), transform: s === 3 ? 'translate(74%, 38%)' : 'translate(80%, 70%)' }}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 3l7 18 2.5-7.5L21 11z" />
        </svg>
      </div>

      {/* Relight */}
      <div className="ov-dial" style={{ ...show(s === 4), transform: s === 4 ? 'rotate(180deg)' : 'none' }}>
        <span className="ov-sun" />
        <span className="ov-moon" />
      </div>
      <span className="ov-dial-label" style={show(s === 4)}>
        Day to evening
      </span>

      {/* Animate */}
      <div className="ov-strip" style={show(s === 5)}>
        <div style={{ transform: s === 5 ? 'translateX(-28%)' : 'none', transition: s === 5 ? 'transform 3000ms linear' : 'none' }}>
          {strip.map((src, i) => (
            <img key={i} src={src} alt="" />
          ))}
        </div>
      </div>
      <span className="ov-play" style={{ ...show(s === 5), transform: s === 5 ? 'scale(1)' : 'scale(.6)' }}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>

      {/* Source */}
      {pieces.map((p, i) => (
        <span key={p.code} className="ov-dot" style={{ left: `${p.x}%`, top: `${p.y}%`, ...show(s === 6), transform: s === 6 ? 'scale(1)' : 'scale(.4)', transitionDelay: s === 6 ? `${i * 150}ms` : '0ms' }}>
          {i + 1}
        </span>
      ))}
      <div className="ov-schedule" style={{ ...show(s === 6), transform: s === 6 ? 'none' : 'translateX(24px)' }}>
        <b>FF&amp;E schedule · AED</b>
        {pieces.map((p) => (
          <span key={p.code}>
            <span>
              {p.code} {p.name}
            </span>
            <span>{aed.format(p.total)}</span>
          </span>
        ))}
      </div>

      {/* Share */}
      <div className="ov-share" style={{ ...show(s === 7), transform: s === 7 ? 'none' : 'translateY(16px)' }}>
        <span>
          <b>{share.title}</b>
          <span>{share.note}</span>
        </span>
        <span className="ov-shared">Shared</span>
      </div>

      <div className="ov-caption" aria-hidden="true">
        <span>{scenes[s].label}</span>
        <span>{scenes[s].caption}</span>
      </div>
    </>
  )
}

/** Soft chimes, one phrase per scene. Off until the visitor turns sound on. */
function createChimes() {
  const PHRASES = [[392, 587.3], [523.3, 659.3, 784, 987.8], [659.3, 880], [1318.5, 987.8], [220, 329.6, 440], [440, 554.4, 659.3], [784, 880, 987.8, 1174.7], [523.3, 784, 1046.5]]
  const LEVEL = 0.16
  let ctx = null
  let out = null
  const tone = (freq, at, dur) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'triangle'
    o.frequency.value = freq
    g.gain.setValueAtTime(0.0001, at)
    g.gain.exponentialRampToValueAtTime(0.35, at + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
    o.connect(g).connect(out)
    o.start(at)
    o.stop(at + dur + 0.05)
  }
  return {
    cue(i) {
      if (!ctx) {
        ctx = new AudioContext()
        out = ctx.createGain()
        out.gain.value = LEVEL
        out.connect(ctx.destination)
      }
      if (ctx.state === 'suspended') ctx.resume()
      const t = ctx.currentTime + 0.05
      PHRASES[i].forEach((f, k) => tone(f, t + k * 0.13, 1.1))
    },
    hush() {
      if (!ctx) return
      const t = ctx.currentTime
      out.gain.cancelScheduledValues(t)
      out.gain.setValueAtTime(out.gain.value, t)
      out.gain.linearRampToValueAtTime(0, t + 0.1)
      out.gain.setValueAtTime(LEVEL, t + 1.4)
    },
    dispose() {
      ctx?.close()
      ctx = null
    },
  }
}

/** How it works: one room, from a sketch to a shared concept, playing scene by scene. */
export default function HowItWorks() {
  const reduce = useReducedMotion()
  const [scene, setScene] = useState(0)
  const [restart, setRestart] = useState(0)
  const [visible, setVisible] = useState(false)
  const [held, setHeld] = useState(false)
  const [sound, setSound] = useState(false)
  const section = useRef(null)
  const chimes = useRef(null)
  const playing = !reduce && visible

  // Play only while the section is on screen and the tab is visible.
  useEffect(() => {
    const el = section.current
    if (!el || !('IntersectionObserver' in window)) return
    let inView = false
    const update = () => setVisible(inView && document.visibilityState === 'visible')
    const io = new IntersectionObserver(
      ([e]) => {
        inView = Boolean(e?.isIntersecting)
        update()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    document.addEventListener('visibilitychange', update)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  useEffect(() => {
    if (playing && sound) chimes.current?.cue(scene)
  }, [scene, restart]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!playing || !sound) chimes.current?.hush()
  }, [playing, sound])
  useEffect(() => () => chimes.current?.dispose(), [])

  const toggleSound = () => {
    const on = !sound
    if (on) {
      chimes.current ??= createChimes()
      if (playing) chimes.current.cue(scene)
    }
    setSound(on)
  }

  const next = () => setScene((s) => (s + 1) % scenes.length)
  const hold = { onPointerEnter: () => setHeld(true), onPointerLeave: () => setHeld(false), onFocus: () => setHeld(true), onBlur: () => setHeld(false) }

  return (
    <section ref={section} id="how-it-works" className="ov relative py-28 text-white sm:py-36 lg:py-44">
      <div className="container-site">
        <SectionHeader label="How it works" title="From first line" accent="to finished room." tone="light" />
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-[620px] text-[17px] leading-relaxed text-white/60">
            Visualise, edit, animate and source a room in one place. Watch one go from a sketch to a concept you can share.
          </p>
        </Reveal>

        <Reveal className="ov-crop mt-14">
          <div className="ov-frame" role="img" aria-label="Animation: a sketch is uploaded, Apex Aora AI proposes options, one is chosen, edited, relit, animated, its furniture is scheduled, and it is shared" {...hold}>
            <Scene scene={scene} />
          </div>
          {!reduce && (
            <button type="button" className="ov-sound" aria-label="Sound" aria-pressed={sound} data-on={sound ? '' : undefined} onClick={toggleSound}>
              {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span className="ov-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          )}
        </Reveal>

        <p className="ov-now" aria-live="polite">
          <span>{scenes[scene].label}</span>
          {scenes[scene].caption}
        </p>

        <Reveal className="ov-timeline" delay={0.1}>
          {scenes.map((sc, i) => {
            const state = i < scene ? 'done' : i > scene ? undefined : playing ? (held ? 'paused' : 'run') : 'done'
            return (
              <button
                key={sc.label}
                type="button"
                aria-pressed={i === scene}
                onClick={() => {
                  setScene(i)
                  setRestart((r) => r + 1)
                }}
              >
                <span className="ov-track">
                  <span key={i === scene ? `on-${restart}` : 'off'} data-state={state} onAnimationEnd={i === scene && playing ? next : undefined} />
                </span>
                {sc.label}
              </button>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
