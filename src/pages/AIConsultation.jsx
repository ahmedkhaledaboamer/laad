import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ImagePlus, MessageSquareText, RotateCcw, Sparkles, Wand2, X } from 'lucide-react'
import { MATERIALS, PALETTES, SPACES, STYLES, byId } from '../data/studio'
import { generateConcept, readImage } from '../lib/conceptClient'
import { useSite } from '../lib/SiteContext'
import { EASE } from '../lib/animations'
import PageHeader from '../components/ui/PageHeader'
import ZonePlan from '../components/ui/ZonePlan'

const GREETING = {
  role: 'ai',
  text: "Hello — I'm Apex Aora AI. Tell me about the space you're dreaming of: what it is, how it should feel, where it is and how big. Describe it in your own words, the way you'd tell a friend. I'll turn it into a design concept you can refine, take into the Studio or bring to one of our designers.",
}

const REPLIES = {
  en: {
    image: "I can't read images right now, so this concept is based on your words. When you take it to a designer, attach the image to the message.",
    updated: "I've updated the concept with what you told me:",
    first: "Here's a first concept based on what you described:",
    limit: "You've reached the limit for now. Please try again later, or take your concept to one of our designers.",
  },
  ar: {
    image: 'لا أستطيع قراءة الصور الآن، لذلك يعتمد هذا التصور على وصفك. أرفق الصورة بالرسالة عندما ترسل التصور إلى المصمم.',
    updated: 'حدّثت التصور بناءً على ما أخبرتني به:',
    first: 'هذا تصور أولي بناءً على وصفك (تفاصيله بالإنجليزية حاليًا):',
    limit: 'وصلت إلى الحد المسموح به الآن. حاول مرة أخرى لاحقًا، أو خذ التصور إلى أحد مصممينا.',
  },
}

const LABELS = {
  en: { ai: 'AI Concept', draft: 'Quick draft', moves: 'Design moves', palette: 'Palette', materials: 'Materials', style: 'Style', zones: 'How the space is shared', note: 'Zones by share of area. A designer turns this into a real floor plan.', mood: 'Mood photos show the direction, not a render of your project.', studio: 'Open in Design Studio', consult: 'Take it to a designer', unit: 'm²' },
  ar: { ai: 'تصور بالذكاء الاصطناعي', draft: 'مسودة سريعة', moves: 'أفكار التصميم', palette: 'الألوان', materials: 'الخامات', style: 'الطراز', zones: 'توزيع المساحة', note: 'نسب تقريبية من المساحة، ويحوّلها المصمم إلى مخطط فعلي.', mood: 'الصور توضح الاتجاه العام وليست تصميمًا نهائيًا لمشروعك.', studio: 'افتحه في الاستوديو', consult: 'خذه إلى مصمم', unit: 'م²' },
}

const SUGGESTIONS = [
  'A futurist home cinema for 12 people with a starry ceiling',
  'A warm, organic villa on Palm Jumeirah, around 900 sqm, with lots of oak and stone',
  'A contemporary Arabic majlis for hosting big family gatherings',
  'An Italian luxe penthouse living room with marble and bronze',
  'فيلا مودرن في دبي مساحتها 500 متر',
]

const THINKING = ['Reading your brief…', 'Matching spaces and styles…', 'Choosing materials and palette…', 'Composing your concept…', 'Adding the finishing touches…']

function Thinking() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => Math.min(v + 1, THINKING.length - 1)), 2200)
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

function ConceptCard({ c, hasReference }) {
  const st = byId(STYLES, c.style)
  const pal = byId(PALETTES, c.palette)
  const colors = c.colors ?? pal.colors.map((hex) => ({ hex }))
  const ar = /[\u0621-\u064a]/.test(c.narrative)
  const t = LABELS[ar ? 'ar' : 'en']
  // Spaced-out capitals suit Latin letters only: they break Arabic words apart.
  const label = ar ? 'text-[13px] text-mute-dark' : 'label text-[9px] text-mute-dark'
  const inStudio = c.materials.filter((m) => MATERIALS.includes(m))
  const studio = `/studio?space=${c.space}&style=${c.style}&palette=${c.palette}${inStudio.length ? `&materials=${encodeURIComponent(inStudio.join(','))}` : ''}${c.area ? `&area=${c.area}` : ''}&from=${encodeURIComponent(c.name)}`
  const consult = `/consult?concept=${encodeURIComponent(`${c.name} (AI concept No. ${c.number})`)}${hasReference ? '&ref=1' : ''}`
  return (
    <div dir={ar ? 'rtl' : 'ltr'} className="overflow-hidden border border-white/15 bg-white/[0.03]">
      <div dir="ltr" className="grid grid-cols-3 gap-1">
        {c.images.map((src, i) => (
          <motion.div
            key={src}
            className={`relative overflow-hidden ${i === 0 ? `col-span-2 aspect-[16/10] ${c.images.length > 2 ? 'row-span-2' : ''}` : 'aspect-auto'}`}
            initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.1 + i * 0.15 }}
          >
            <img loading="lazy" decoding="async" src={src} alt="" style={{ filter: c.live ? undefined : st.filter }} className="absolute inset-0 h-full w-full object-cover" />
          </motion.div>
        ))}
      </div>
      <div className="p-6 sm:p-8">
        <p className={label}>
          {c.live ? t.ai : t.draft} · {ar ? 'رقم' : 'No.'} {c.number} · {byId(SPACES, c.space)[ar ? 'ar' : 'label']}
        </p>
        <h3 className="mt-3 font-serif text-4xl font-light leading-none sm:text-5xl">{c.name}</h3>
        <p className="mt-3 font-serif text-xl italic text-white/70">{c.headline}</p>
        <p className="mt-5 text-[15px] leading-relaxed text-white/75">{c.narrative}</p>

        {c.zones && (
          <div className="mt-6 border-t border-white/10 pt-6">
            <p className={`${label} mb-3`}>{t.zones}</p>
            <ZonePlan zones={c.zones} area={c.area} color={colors[Math.floor(colors.length / 2)].hex} unit={t.unit} rtl={ar} />
            <p className="mt-3 text-[12px] text-white/45">{t.note}</p>
          </div>
        )}

        <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
          <div>
            <p className={label}>{t.moves}</p>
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
            <p className={label}>{t.palette} · {c.paletteName || pal.label}</p>
            <div className="mt-3 flex">
              {colors.map((col, i) => (
                <span key={i} className="h-10 flex-1" style={{ background: col.hex }} />
              ))}
            </div>
            {c.colors && (
              <ul className="mt-3 space-y-1.5 text-[12px] text-white/60">
                {colors.map((col, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/25" style={{ background: col.hex }} />
                    <span className="flex-1">{col.use}</span>
                    <span dir="ltr" className="uppercase tabular-nums text-white/40">{col.hex}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className={`${label} mt-6`}>{t.materials}</p>
            {c.materialUse ? (
              <ul className="mt-3 space-y-1.5 text-[14px] leading-relaxed text-white/80">
                {c.materials.map((m, i) => (
                  <li key={i}>
                    {m} <span className="text-white/45">· {c.materialUse[i]}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[14px] leading-relaxed text-white/80">{c.materials.join(' · ')}</p>
            )}
            <p className={`${label} mt-6`}>{t.style}</p>
            <p className="mt-3 text-[14px] text-white/80">{st[ar ? 'ar' : 'label']}</p>
          </div>
        </div>

        <p className="mt-6 text-[12px] text-white/45">{t.mood}</p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <a href={studio} className="flex items-center justify-center gap-2 bg-white px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-85">
            <Wand2 className="h-4 w-4" strokeWidth={1.5} /> {t.studio}
          </a>
          <a href={consult} className="flex items-center justify-center gap-2 border border-white/25 px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-white">
            <MessageSquareText className="h-4 w-4" strokeWidth={1.5} /> {t.consult}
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
  const [notice, setNotice] = useState('')
  const [hasReference, setHasReference] = useState(false)
  const endRef = useRef(null)
  const fileRef = useRef(null)
  const sentInitial = useRef(false)
  const chat = useRef(0) // changes on "Start over", so a late answer is dropped

  const scrollToEnd = () => setTimeout(() => endRef.current && (lenis ? lenis.scrollTo(endRef.current, { offset: -window.innerHeight * 0.55 }) : endRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })), 80)

  const send = async (text) => {
    const msg = text.trim()
    if ((!msg && !attachment) || thinking) return
    const image = attachment
    const id = chat.current
    const design = messages.findLast((m) => m.concept)?.concept
    const history = messages
      .slice(1)
      .filter((m) => !m.concept)
      .map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', text: `${m.image ? '[Image attached] ' : ''}${m.text}` }))
    setMessages((m) => [...m, { role: 'user', text: msg, image }])
    setInput('')
    setAttachment(null)
    setNotice('')
    setThinking(true)
    scrollToEnd()
    const r = await generateConcept({ message: msg, image, history, brief, concept: design })
    if (id !== chat.current) return
    setThinking(false)
    setBrief(r.brief)
    if (image) setHasReference(true)
    const say = REPLIES[r.lang]
    const intro = r.limited ? say.limit : r.live ? r.reply : say[image ? 'image' : design ? 'updated' : 'first']
    setMessages((m) => [
      ...m,
      { role: 'ai', text: intro },
      ...(r.concept ? [{ role: 'ai', concept: { ...r.concept, area: r.brief.area } }] : []),
      ...(r.followUp ? [{ role: 'ai', text: r.followUp }] : []),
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

  const onFile = async (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setNotice('')
    try {
      setAttachment(await readImage(f))
    } catch {
      setNotice('That file could not be opened. Please use a JPG, PNG or WebP image.')
    }
  }

  const reset = () => {
    chat.current += 1
    setThinking(false)
    setNotice('')
    setAttachment(null)
    setMessages([GREETING])
    setBrief({})
    setHasReference(false)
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
        text="Apex Aora AI listens to your brief, understands the space you imagine and composes a design concept — narrative, design moves, palette and materials — ready to refine with our team."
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
                  <ConceptCard c={m.concept} hasReference={hasReference} />
                ) : m.role === 'user' ? (
                  <div className="max-w-[85%] bg-white px-5 py-4 text-[15px] leading-relaxed text-ink">
                    {m.image && <img loading="lazy" decoding="async" src={m.image} alt="Your reference" className="mb-3 max-h-56 w-auto" />}
                    <span dir="auto" className="block">{m.text}</span>
                  </div>
                ) : (
                  <div className="flex gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <p dir="auto" className="max-w-2xl font-serif text-[1.35rem] font-light leading-snug text-white/90">{m.text}</p>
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
                <button key={s} type="button" dir="auto" onClick={() => send(s)} className="rounded-full border border-white/15 px-4 py-2.5 text-left text-[13px] text-white/70 transition-colors hover:border-white/50 hover:text-white">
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
            {notice && <p role="alert" className="mb-2 px-2 text-[13px] text-white/70">{notice}</p>}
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
                maxLength={2000}
                dir="auto"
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
              Apex Aora AI is in beta. Concepts are a creative starting point — every project is developed and checked by an
              Apex Aora architect or designer before anything is built.
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-white/40">
              What you write and attach here is sent to our AI provider, Anthropic, to prepare your concept. Please leave out
              private details.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
