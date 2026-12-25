import { createContext, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { Download } from 'lucide-react'
import { ffe } from '../../data/experience'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import { EASE } from '../../lib/animations'

const aed = (n) => `AED ${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
const TOTAL = ffe.items.reduce((s, i) => s + i.qty * i.price, 0)

// Thumbnails are CSS backgrounds, which the browser cannot lazy-load: only set them near the section.
const Near = createContext(false)

/** A zoomed crop of the room centred on the piece, used for thumbnails. */
function Crop({ item, zoom = 420, className = '' }) {
  const near = useContext(Near)
  return (
    <span
      aria-hidden="true"
      className={`block bg-no-repeat ${className}`}
      style={{ backgroundImage: near ? `url(${ffe.image})` : undefined, backgroundSize: `${zoom}%`, backgroundPosition: `${item.x}% ${item.y}%` }}
    />
  )
}

function exportSchedule() {
  const rows = [
    ['Code', 'Category', 'Item', 'Material', 'Finish', 'Qty', 'Unit', 'Unit price (AED)', 'Total (AED)', 'Source'],
    ...ffe.items.map((i) => [i.code, i.category, i.name, i.material, i.finish, i.qty, i.unit, i.price, i.qty * i.price, i.source]),
    [],
    ['', '', '', '', '', '', '', 'Indicative total', TOTAL, ''],
    ['Indicative prices for an Apex Aora concept. Final pricing is confirmed after design development.'],
  ]
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }))
  a.download = 'Apex-Aora-FFE-schedule.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}

/** FF&E: every piece in a concept room identified, specified and scheduled. */
export default function Inspector() {
  const [active, setActive] = useState(3)
  const ref = useRef(null)
  const near = useInView(ref, { once: true, margin: '600px 0px' })
  const item = ffe.items[active]

  return (
    <Near.Provider value={near}>
    <section id="inspector" ref={ref} className="relative bg-paper py-28 sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="04" label="FF&E Intelligence" title="Every piece," accent="identified and scheduled." className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-mute">
              Furniture, fixtures and equipment, specified for every room. Choose a piece to see what it is, what it is made
              of, and the alternatives Apex Aora would offer.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {/* Room + thumbnails */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
              <img src={ffe.image} alt={ffe.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-0 bg-ink/10" />

              {ffe.items.map((p, i) => {
                const on = active === i
                return (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => setActive(i)}

                    aria-label={`${p.code} ${p.name}`}
                    aria-pressed={on}
                    style={{ left: `${p.x}%`, top: `${p.y}%`, zIndex: on ? 3 : 2 }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <span className={`relative flex items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums transition-all duration-500 ease-lux ${on ? 'h-10 w-10 border-accent-light bg-accent text-ink shadow-[0_0_0_6px_rgba(169,112,238,0.35)]' : 'h-8 w-8 border-white/80 bg-ink/70 text-white group-hover:bg-ink'}`}>
                      {i + 1}
                    </span>
                    <AnimatePresence>
                      {on && (
                        <motion.span
                          initial={{ opacity: 0, x: 6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-ink shadow-lg sm:block ${p.x > 60 ? 'right-full mr-2' : 'left-full ml-2'}`}
                        >
                          {p.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}

              <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-ink/75 px-4 py-2 text-[12px] text-white">
                {ffe.items.length} pieces identified in one room
              </span>
            </div>

            <div className="mt-3 flex items-stretch gap-2">
              <div className="-mx-1 flex flex-1 gap-2 overflow-x-auto px-1 pb-1" data-lenis-prevent>
                {ffe.items.map((p, i) => (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => setActive(i)}

                    aria-label={p.name}
                    className={`w-[68px] shrink-0 rounded-xl border p-1.5 text-left transition-colors duration-300 ${active === i ? 'border-accent bg-accent/20' : 'border-ink/10 bg-white/50 hover:border-ink/30'}`}
                  >
                    <Crop item={p} className="h-9 w-full rounded-md" />
                    <span className="mt-1 block text-[10px] font-semibold tracking-wide text-accent-deep">{p.code}</span>
                  </button>
                ))}
              </div>
              <div className="hidden shrink-0 flex-col justify-center pl-2 sm:flex">
                <span className="text-[11px] text-mute">{ffe.items.length} items</span>
                <span className="text-[14px] font-semibold tabular-nums">{aed(TOTAL)}</span>
                <span className="text-[10px] text-mute">indicative</span>
              </div>
            </div>
          </Reveal>

          {/* Specification card */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col rounded-[24px] bg-gradient-to-br from-[#dcd0f3] via-bone to-paper p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div key={item.code} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: EASE }} className="flex flex-1 flex-col">
                  <div className="flex gap-5">
                    <div className="relative h-[92px] w-[132px] shrink-0 overflow-hidden rounded-xl shadow-lg">
                      <Crop item={item} zoom={360} className="absolute inset-0" />
                      <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-ink">{item.code}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-accent-deep">{item.category}</p>
                      <h3 className="mt-0.5 font-serif text-3xl font-light leading-tight">{item.name}</h3>
                      <div className="mt-3 flex items-center gap-3">
                        <span className="h-8 w-8 shrink-0 rounded-md border border-ink/10 shadow-inner" style={{ background: item.swatch }} />
                        <span className="min-w-0">
                          <span className="block text-[14px] font-medium">{item.material}</span>
                          <span className="block truncate text-[12px] text-mute">{item.finish}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl bg-white/70">
                    <div className="grid grid-cols-2 gap-4 border-b border-ink/10 p-4">
                      <div>
                        <p className="text-[12px] text-mute">Quantity</p>
                        <p className="mt-1 text-[15px] tabular-nums">
                          {item.qty} {item.unit}
                        </p>
                      </div>
                      <div>
                        <p className="text-[12px] text-mute">Unit price (indicative)</p>
                        <p className="mt-1 text-[15px] tabular-nums">{aed(item.price)}</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-[12px] text-mute">Specified from</p>
                      <p className="mt-1 text-[15px]">{item.source}</p>
                      <p className="text-[12px] text-mute">{item.sourceNote}</p>
                    </div>
                  </div>

                  <p className="mt-6 text-[14px] font-semibold">Alternatives</p>
                  <ul className="mt-2">
                    {item.options.map(([name, note]) => (
                      <li key={name} className="border-t border-ink/10 py-3">
                        <p className="text-[14px]">{name}</p>
                        <p className="text-[12px] text-mute">{note}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="button" onClick={exportSchedule} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] font-medium text-white transition-opacity hover:opacity-85">
                  <Download className="h-4 w-4" strokeWidth={1.5} /> Export schedule
                </button>
                <a href={`/studio?space=furniture&materials=${encodeURIComponent(['Smoked Oak', 'Walnut', 'Natural Linen', 'Black Steel', 'Fluted Glass'].join(','))}`} className="rounded-full border border-ink/20 px-6 py-3.5 text-[13px] transition-colors hover:border-ink">
                  Design your own
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    </Near.Provider>
  )
}
