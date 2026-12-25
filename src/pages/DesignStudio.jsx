import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Download, MessageSquareText, Minus, Plus, Save, Send, Sparkles, Trash2 } from 'lucide-react'
import { MATERIALS, PALETTES, SPACES, STYLES, byId } from '../data/studio'
import { composeConcept } from '../lib/conceptEngine'
import { renderBoard } from '../lib/renderBoard'
import { waLink } from '../data/siteConfig'
import { EASE } from '../lib/animations'
import PageHeader from '../components/ui/PageHeader'

const STORE = 'apex-aora-studio-designs'
const readSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE) || '[]')
  } catch {
    return []
  }
}

function Step({ n, title, hint, children }) {
  return (
    <section className="border-t border-white/10 py-10">
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-lg text-white/50">{n}</span>
        <h2 className="font-serif text-3xl font-light">{title}</h2>
      </div>
      {hint && <p className="mt-2 pl-9 text-[14px] text-mute-dark">{hint}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Chip({ on, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}

      aria-pressed={on}
      className={`rounded-full border px-4 py-2.5 text-[13px] transition-[background-color,border-color,color] duration-300 ${
        on ? 'border-white bg-white text-ink' : 'border-white/20 text-white/75 hover:border-white/50 hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}

/** Option 1 — DIY Design Studio: build, preview, save and download your own concept board. */
export default function DesignStudio() {
  const [params] = useSearchParams()
  const [space, setSpace] = useState(params.get('space') || 'villa')
  const [style, setStyle] = useState(params.get('style') || 'minimal')
  const [palette, setPalette] = useState(params.get('palette') || 'mono')
  const [materials, setMaterials] = useState(() => params.get('materials')?.split(',').filter((m) => MATERIALS.includes(m)) || ['Microcement', 'Black Steel', 'Fluted Glass'])
  const [area, setArea] = useState(Number(params.get('area')) || 350)
  const [rooms, setRooms] = useState(4)
  const [notes, setNotes] = useState(params.get('from') ? `Inspired by the "${params.get('from')}" concept.` : '')
  const [saved, setSaved] = useState(readSaved)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const isVenue = space === 'cinema' || space === 'auditorium'
  const concept = useMemo(
    () => composeConcept({ space, style, palette, materials, area, text: notes }),
    [space, style, palette, materials, area, notes],
  )
  const design = { ...concept, area, rooms, notes, materials }
  const pal = byId(PALETTES, palette)
  const st = byId(STYLES, style)

  const toggleMaterial = (m) =>
    setMaterials((list) => (list.includes(m) ? list.filter((x) => x !== m) : list.length >= 5 ? list : [...list, m]))

  const download = async () => {
    setBusy(true)
    try {
      const url = await renderBoard(design)
      const a = document.createElement('a')
      a.href = url
      a.download = `Apex-Aora-concept-${design.number}.png`
      a.click()
      setToast('Concept board downloaded')
    } catch {
      setToast('Could not render the board — please try again')
    } finally {
      setBusy(false)
    }
  }

  const save = () => {
    const entry = { id: Date.now(), name: design.name, number: design.number, space, style, palette, materials, area, rooms, notes, savedAt: new Date().toISOString() }
    const next = [entry, ...saved.filter((s) => s.number !== entry.number)].slice(0, 12)
    setSaved(next)
    localStorage.setItem(STORE, JSON.stringify(next))
    setToast('Saved to this device')
  }

  const loadDesign = (s) => {
    setSpace(s.space)
    setStyle(s.style)
    setPalette(s.palette)
    setMaterials(s.materials)
    setArea(s.area)
    setRooms(s.rooms)
    setNotes(s.notes)
    window.scrollTo({ top: 0 })
  }

  const remove = (id) => {
    const next = saved.filter((s) => s.id !== id)
    setSaved(next)
    localStorage.setItem(STORE, JSON.stringify(next))
  }

  const summary = `Hello Apex Aora, I designed a concept in your Design Studio:\n\n${design.name} (No. ${design.number})\nSpace: ${byId(SPACES, space).label}\nStyle: ${st.label}\nPalette: ${pal.label}\nMaterials: ${materials.join(', ')}\nScale: ${area} m², ${rooms} ${isVenue ? 'seats' : 'rooms'}${notes ? `\nNotes: ${notes}` : ''}\n\nI'd like to take it further.`
  const consultHref = `/consult?concept=${encodeURIComponent(`${design.name} (No. ${design.number})`)}`
  const aiHref = `/ai?prompt=${encodeURIComponent(`I'm working on a ${st.label.toLowerCase()} ${byId(SPACES, space).label.toLowerCase()} of about ${area} m² with ${materials.join(', ').toLowerCase()}. ${notes} Can you suggest a concept?`)}`

  return (
    <div className="bg-ink text-white">
      <PageHeader
        label="Option 01 · DIY Design Studio"
        title="Shape your idea."
        accent="See it come to life."
        text="Choose a space, a style, a palette and the materials you love. Your concept board builds itself as you go — save it, download it, or send it to an Apex Aora designer."
      />

      <div className="container-site grid gap-12 pb-32 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-5">
          <Step n="01" title="The space" hint="What are we designing?">
            <div className="grid grid-cols-2 gap-3">
              {SPACES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSpace(s.id)}

                  aria-pressed={space === s.id}
                  className={`group relative h-28 overflow-hidden border text-left transition-colors duration-300 ${space === s.id ? 'border-white' : 'border-white/10 hover:border-white/40'}`}
                >
                  <img loading="lazy" decoding="async" src={s.images[0]} alt="" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-lux group-hover:scale-105 ${space === s.id ? 'opacity-60' : 'opacity-25 grayscale'}`} />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                  <span className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[14px]">
                    {s.label}
                    {space === s.id && <Check className="h-4 w-4" strokeWidth={1.5} />}
                  </span>
                </button>
              ))}
            </div>
          </Step>

          <Step n="02" title="The style" hint="The mood and language of the space.">
            <div className="grid gap-2">
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStyle(s.id)}

                  aria-pressed={style === s.id}
                  className={`flex items-start justify-between gap-4 border px-5 py-4 text-left transition-colors duration-300 ${style === s.id ? 'border-white bg-white/[0.06]' : 'border-white/10 hover:border-white/40'}`}
                >
                  <span>
                    <span className="block text-[15px]">{s.label}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-mute-dark">{s.idea}</span>
                  </span>
                  <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${style === s.id ? 'border-white bg-white text-ink' : 'border-white/30'}`}>
                    {style === s.id && <Check className="h-3 w-3" strokeWidth={2} />}
                  </span>
                </button>
              ))}
            </div>
          </Step>

          <Step n="03" title="The palette">
            <div className="grid gap-2">
              {PALETTES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPalette(p.id)}

                  aria-pressed={palette === p.id}
                  className={`flex items-center justify-between border px-5 py-3.5 transition-colors duration-300 ${palette === p.id ? 'border-white' : 'border-white/10 hover:border-white/40'}`}
                >
                  <span className="text-[14px]">{p.label}</span>
                  <span className="flex">
                    {p.colors.map((c) => (
                      <span key={c} className="-ml-1.5 h-7 w-7 rounded-full border border-white/20" style={{ background: c }} />
                    ))}
                  </span>
                </button>
              ))}
            </div>
          </Step>

          <Step n="04" title="Materials" hint={`Pick up to five · ${materials.length}/5 selected`}>
            <div className="flex flex-wrap gap-2">
              {MATERIALS.map((m) => (
                <Chip key={m} on={materials.includes(m)} onClick={() => toggleMaterial(m)}>
                  {m}
                </Chip>
              ))}
            </div>
          </Step>

          <Step n="05" title="Scale">
            <label className="block">
              <span className="flex items-baseline justify-between text-[14px] text-white/70">
                Area <span className="font-serif text-3xl text-white">{area.toLocaleString()} m²</span>
              </span>
              <input type="range" min={20} max={3000} step={10} value={area} onChange={(e) => setArea(Number(e.target.value))} className="mt-4 w-full accent-white" />
            </label>
            <div className="mt-8 flex items-center justify-between">
              <span className="text-[14px] text-white/70">{isVenue ? 'Seats' : 'Rooms'}</span>
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setRooms((r) => Math.max(1, r - (isVenue ? 10 : 1)))} aria-label="Fewer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:border-white">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-serif text-3xl tabular-nums">{rooms}</span>
                <button type="button" onClick={() => setRooms((r) => r + (isVenue ? 10 : 1))} aria-label="More" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:border-white">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Step>

          <Step n="06" title="Your notes" hint="Anything we should know — how you live, what you love, what to avoid.">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="A calm family villa with a big kitchen, a cinema for movie nights and lots of daylight…"
              className="w-full resize-none border border-white/15 bg-transparent p-4 text-[15px] text-white outline-none placeholder:text-white/30 focus:border-white/50"
            />
          </Step>
        </div>

        {/* Live board */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <motion.div layout className="bg-paper p-5 text-ink shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)] sm:p-8">
              <div className="flex items-center justify-between border-b border-ink/15 pb-4">
                <span className="flex items-center gap-3">
                  <img loading="lazy" decoding="async" src="/images/logo/apex-aora-mark.webp" alt="Apex Aora" className="h-8 w-auto" />
                  <span className="label hidden text-[9px] text-ink/60 sm:inline">Concept Board</span>
                </span>
                <span className="label text-[10px] text-ink/60">No. {design.number}</span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="relative col-span-2 aspect-[4/3] overflow-hidden bg-ink">
                  <AnimatePresence mode="popLayout">
                    <motion.img loading="lazy" decoding="async"
                      key={design.images[0] + style}
                      src={design.images[0]}
                      alt={`${byId(SPACES, space).label} concept`}
                      style={{ filter: st.filter }}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.9, ease: EASE }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="relative flex-1 overflow-hidden bg-ink">
                    <AnimatePresence mode="popLayout">
                      <motion.img loading="lazy" decoding="async"
                        key={design.images[1] + style}
                        src={design.images[1]}
                        alt=""
                        style={{ filter: st.filter }}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </AnimatePresence>
                  </div>
                  <div className="flex">
                    {pal.colors.map((c, i) => (
                      <motion.span
                        key={palette + c}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
                        className="h-14 flex-1 origin-bottom"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.h3
                  key={design.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="mt-7 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-none"
                >
                  {design.name}
                </motion.h3>
              </AnimatePresence>
              <p className="mt-4 font-serif text-xl italic leading-snug text-ink/75">{design.narrative}</p>

              <div className="mt-6 grid gap-6 border-t border-ink/15 pt-5 sm:grid-cols-3">
                <div>
                  <p className="label text-[9px] text-ink/50">Space · Style</p>
                  <p className="mt-2 text-[14px]">{byId(SPACES, space).label}</p>
                  <p className="text-[14px] text-ink/70">{st.label}</p>
                </div>
                <div>
                  <p className="label text-[9px] text-ink/50">Materials</p>
                  <p className="mt-2 text-[14px] leading-relaxed">{materials.join(' · ') || '—'}</p>
                </div>
                <div>
                  <p className="label text-[9px] text-ink/50">Scale</p>
                  <p className="mt-2 text-[14px]">{area.toLocaleString()} m²</p>
                  <p className="text-[14px] text-ink/70">
                    {rooms} {isVenue ? 'seats' : 'rooms'}
                  </p>
                </div>
              </div>
              <ul className="mt-6 grid gap-2 border-t border-ink/15 pt-5 sm:grid-cols-2">
                {design.moves.map((m) => (
                  <li key={m} className="flex gap-3 text-[13px] leading-relaxed text-ink/75">
                    <span className="mt-2 h-px w-3 shrink-0 bg-ink" />
                    {m}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Actions */}
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <button type="button" onClick={download} disabled={busy} className="flex items-center justify-center gap-2 bg-white px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-85 disabled:opacity-50">
                <Download className="h-4 w-4" strokeWidth={1.5} /> {busy ? 'Rendering…' : 'Download'}
              </button>
              <button type="button" onClick={save} className="flex items-center justify-center gap-2 border border-white/25 px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-white">
                <Save className="h-4 w-4" strokeWidth={1.5} /> Save
              </button>
              <a href={waLink(summary)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 border border-white/25 px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-white">
                <Send className="h-4 w-4" strokeWidth={1.5} /> Send
              </a>
              <a href={consultHref} className="flex items-center justify-center gap-2 border border-white/25 px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-white">
                <MessageSquareText className="h-4 w-4" strokeWidth={1.5} /> Designer
              </a>
            </div>
            <a href={aiHref} className="mt-3 flex items-center justify-center gap-2 py-3 text-[13px] text-white/60 transition-colors hover:text-white">
              <Sparkles className="h-4 w-4" strokeWidth={1.25} /> Ask Apex Aora AI to develop this concept
            </a>

            {saved.length > 0 && (
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="label text-[10px] text-mute-dark">Saved on this device</p>
                <ul className="mt-4 divide-y divide-white/10">
                  {saved.map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-4 py-3">
                      <button type="button" onClick={() => loadDesign(s)} className="text-left">
                        <span className="block font-serif text-xl">{s.name}</span>
                        <span className="text-[12px] text-white/45">
                          No. {s.number} · {new Date(s.savedAt).toLocaleDateString('en-GB')}
                        </span>
                      </button>
                      <button type="button" onClick={() => remove(s.id)} aria-label={`Delete ${s.name}`} className="text-white/40 transition-colors hover:text-white">
                        <Trash2 className="h-4 w-4" strokeWidth={1.25} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 left-1/2 z-[90] -translate-x-1/2 bg-white px-6 py-3 text-[13px] text-ink shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
