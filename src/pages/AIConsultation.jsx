import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ImagePlus, MessageSquareText, RotateCcw, Sparkles, Wand2, X } from 'lucide-react'
import { PALETTES, SPACES, STYLES, byId } from '../data/studio'
import { generateConcept } from '../lib/conceptEngine'
import { useSite } from '../lib/SiteContext'
import { EASE } from '../lib/animations'
import PageHeader from '../components/ui/PageHeader'

const GREETING = {
  role: 'ai',
  text: "Hello — I'm LAAD AI. Tell me about the space you're dreaming of: what it is, how it should feel, where it is and how big. Describe it in your own words, the way you'd tell a friend. I'll turn it into a design concept you can refine, take into the Studio or bring to one of our designers.",
}

const SUGGESTIONS = [
  'A futurist home cinema for 12 people with a starry ceiling',
  'A warm, organic villa on Palm Jumeirah, around 900 sqm, with lots of oak and stone',
  'A contemporary Arabic majlis for hosting big family gatherings',
  'An Italian luxe penthouse living room with marble and bronze',
]

const THINKING = ['Reading your brief…', 'Matching spaces and styles…', 'Choosing materials and palette…', 'Composing your concept…']

function Thinking() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => Math.min(v + 1, THINKING.length - 1)), 650)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex items-center gap-4 py-2 text-[14px] text-white/60">
      <span className="flex gap-1">
        {[0, 1, 2].map((d) => (
          <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-white" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }} />
        ))}
      </span>
      <AnimatePresence mode="wait">
        <motion.span key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
          {THINKING[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function ConceptCard({ c }) {
  const st = byId(STYLES, c.style)
  const pal = byId(PALETTES, c.palette)
  const studio = `/studio?space=${c.space}&style=${c.style}&palette=${c.palette}&materials=${encodeURIComponent(c.materials.join(','))}&from=${encodeURIComponent(c.name)}`
  const consult = `/consult?concept=${encodeURIComponent(`${c.name} (AI concept No. ${c.number})`)}`
  return (
    <div className="overflow-hidden border border-white/15 bg-white/[0.03]">
      <div className="grid grid-cols-3 gap-1">
        {c.images.map((src, i) => (
          <motion.div
            key={src}
            className={`relative overflow-hidden ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-auto'}`}
            initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.1 + i * 0.15 }}
          >
            <img loading="lazy" decoding="async" src={src} alt="" style={{ filter: st.filter }} className="absolute inset-0 h-full w-full object-cover" />
          </motion.div>
        ))}
      </div>
      <div className="p-6 sm:p-8">
        <p className="label text-[9px] text-mute-dark">
          AI Concept · No. {c.number} · {byId(SPACES, c.space).label}
        </p>
        <h3 className="mt-3 font-serif text-4xl font-light leading-none sm:text-5xl">{c.name}</h3>
        <p className="mt-3 font-serif text-xl italic text-white/70">{c.headline}</p>
        <p className="mt-5 text-[15px] leading-relaxed text-white/75">{c.narrative}</p>

        <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
          <div>
            <p className="label text-[9px] text-mute-dark">Design moves</p>
            <ul className="mt-3 space-y-2">
              {c.moves.map((m) => (
                <li key={m} className="flex gap-3 text-[14px] leading-relaxed text-white/80">
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-white" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-[9px] text-mute-dark">Palette · {pal.label}</p>
            <div className="mt-3 flex">
              {pal.colors.map((col) => (
                <span key={col} className="h-10 flex-1" style={{ background: col }} />
              ))}
            </div>
            <p className="label mt-6 text-[9px] text-mute-dark">Materials</p>
            <p className="mt-3 text-[14px] leading-relaxed text-white/80">{c.materials.join(' · ')}</p>
            <p className="label mt-6 text-[9px] text-mute-dark">Style</p>
            <p className="mt-3 text-[14px] text-white/80">{st.label}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-2 sm:grid-cols-2">
          <a href={studio} className="flex items-center justify-center gap-2 bg-white px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-85">
            <Wand2 className="h-4 w-4" strokeWidth={1.5} /> Open in Design Studio
          </a>
          <a href={consult} className="flex items-center justify-center gap-2 border border-white/25 px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-white">
            <MessageSquareText className="h-4 w-4" strokeWidth={1.5} /> Take it to a designer
          </a>
        </div>
      </div>
    </div>
  )
}

/** Option 2 — AI Design Consultation. */
export default function AIConsultation() {
  const [params] = useSearchParams()
  const { lenis } = useSite()
  const [messages, setMessages] = useState([GREETING])
  const [brief, setBrief] = useState({})
  const [input, setInput] = useState('')
  const [attachment, setAttachment] = useState(null)
  const [thinking, setThinking] = useState(false)
  const endRef = useRef(null)
  const fileRef = useRef(null)
  const sentInitial = useRef(false)

  const scrollToEnd = () => setTimeout(() => endRef.current && (lenis ? lenis.scrollTo(endRef.current, { offset: -window.innerHeight * 0.55 }) : endRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })), 80)

  const send = async (text) => {
    const msg = text.trim()
    if ((!msg && !attachment) || thinking) return
    setMessages((m) => [...m, { role: 'user', text: msg, image: attachment }])
    setInput('')
    const hadImage = !!attachment
    setAttachment(null)
    setThinking(true)
    scrollToEnd()
    const [result] = await Promise.all([generateConcept(msg || 'reference image', brief), new Promise((r) => setTimeout(r, 2600))])
    setBrief(result.brief)
    setThinking(false)
    setMessages((m) => [
      ...m,
      {
        role: 'ai',
        text: hadImage
          ? "Thank you for the reference image — I've attached it to your brief so a LAAD designer can review it alongside this concept. Here is my first direction:"
          : m.filter((x) => x.concept).length
            ? "I've updated the concept with what you told me:"
            : "Here's a first concept based on what you described:",
      },
      { role: 'ai', concept: result.concept },
      { role: 'ai', text: result.followUp },
    ])
    scrollToEnd()
  }

  useEffect(() => {
    const p = params.get('prompt')
    if (p && !sentInitial.current) {
      sentInitial.current = true
      setTimeout(() => send(p), 900)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => setAttachment(reader.result)
    reader.readAsDataURL(f)
    e.target.value = ''
  }

  const reset = () => {
    setMessages([GREETING])
    setBrief({})
  }

  const facts = [
    ['Space', brief.space && byId(SPACES, brief.space).label],
    ['Style', brief.style && byId(STYLES, brief.style).label],
    ['Palette', brief.palette && byId(PALETTES, brief.palette).label],
    ['Size', brief.area ? `${brief.area.toLocaleString()} m²` : brief.seats ? `${brief.seats} seats` : null],
    ['Rooms', brief.rooms],
    ['Location', brief.location],
    ['Materials', brief.materials?.length ? brief.materials.join(', ') : null],
  ]
  const understood = Math.round((facts.filter(([, v]) => v).length / facts.length) * 100)

  return (
    <div className="bg-ink text-white">
      <PageHeader
        label="Option 02 · AI Design Consultation · Beta"
        title="Describe your dream."
        accent="We'll design the first draft."
        text="LAAD AI listens to your brief, understands the space you imagine and composes a design concept — narrative, design moves, palette and materials — ready to refine with our team."
      />

      <div className="container-site grid gap-10 pb-32 lg:grid-cols-12">
        {/* Conversation */}
        <div className="lg:col-span-8">
          <div className="space-y-6">
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className={m.role === 'user' ? 'flex justify-end' : ''}
              >
                {m.concept ? (
                  <ConceptCard c={m.concept} />
                ) : m.role === 'user' ? (
                  <div className="max-w-[85%] bg-white px-5 py-4 text-[15px] leading-relaxed text-ink">
                    {m.image && <img loading="lazy" decoding="async" src={m.image} alt="Your reference" className="mb-3 max-h-56 w-auto" />}
                    {m.text}
                  </div>
                ) : (
                  <div className="flex gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <p className="max-w-2xl font-serif text-[1.35rem] font-light leading-snug text-white/90">{m.text}</p>
                  </div>
                )}
              </motion.div>
            ))}
            {thinking && <Thinking />}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-white/15 px-4 py-2.5 text-left text-[13px] text-white/70 transition-colors hover:border-white/50 hover:text-white">
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="sticky bottom-4 z-20 mt-10 border border-white/20 bg-graphite/95 p-3"
          >
            {attachment && (
              <div className="relative mb-3 inline-block">
                <img loading="lazy" decoding="async" src={attachment} alt="Attached reference" className="h-20 w-auto" />
                <button type="button" onClick={() => setAttachment(null)} aria-label="Remove image" className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
            <div className="flex items-end gap-2">
              <button type="button" onClick={() => fileRef.current?.click()} aria-label="Attach a sketch or photo" className="flex h-11 w-11 shrink-0 items-center justify-center text-white/60 transition-colors hover:text-white">
                <ImagePlus className="h-5 w-5" strokeWidth={1.25} />
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    send(input)
                  }
                }}
                rows={1}
                placeholder="Describe the space you imagine…"
                className="max-h-40 min-h-[44px] flex-1 resize-none bg-transparent py-2.5 text-[16px] text-white outline-none placeholder:text-white/35"
              />
              <button type="submit" disabled={thinking || (!input.trim() && !attachment)} aria-label="Send" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-opacity disabled:opacity-30">
                <ArrowUp className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </form>
        </div>

        {/* Brief panel */}
        <aside className="lg:col-span-4">
          <div className="border border-white/10 p-7 lg:sticky lg:top-28">
            <div className="flex items-center justify-between">
              <p className="label text-[10px] text-mute-dark">Your brief</p>
              <button type="button" onClick={reset} className="flex items-center gap-2 text-[12px] text-white/50 hover:text-white">
                <RotateCcw className="h-3.5 w-3.5" /> Start over
              </button>
            </div>
            <div className="mt-5 flex items-baseline justify-between">
              <span className="font-serif text-5xl font-light tabular-nums">{understood}%</span>
              <span className="text-[12px] text-white/50">understood</span>
            </div>
            <div className="mt-3 h-px bg-white/10">
              <motion.div className="h-px bg-white" animate={{ width: `${understood}%` }} transition={{ duration: 0.8, ease: EASE }} />
            </div>
            <dl className="mt-6 divide-y divide-white/10">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3 text-[14px]">
                  <dt className="text-white/50">{k}</dt>
                  <dd className={`text-right ${v ? 'text-white' : 'text-white/25'}`}>{v || '—'}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[12px] leading-relaxed text-white/40">
              LAAD AI is in beta. Concepts are a creative starting point — every project is developed and checked by a
              LAAD architect or designer before anything is built.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
