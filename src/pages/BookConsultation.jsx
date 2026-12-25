import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Building2, CalendarPlus, Check, Mail, MapPin, Send, Video } from 'lucide-react'
import { SPACES } from '../data/studio'
import { siteConfig, waLink } from '../data/siteConfig'
import { useSite } from '../lib/SiteContext'
import { EASE } from '../lib/animations'
import PageHeader from '../components/ui/PageHeader'

const MEETINGS = [
  { id: 'studio', icon: Building2, title: 'Studio visit', text: 'At the Apex Aora studio in Dubai.' },
  { id: 'video', icon: Video, title: 'Video call', text: 'From anywhere in the UAE, the GCC or abroad.' },
  { id: 'site', icon: MapPin, title: 'Site visit', text: 'A designer meets you at your villa, apartment or site.' },
]
const EXPERTS = ['Architect', 'Interior Designer', 'Cinema & Acoustics Specialist', 'Furniture Designer', 'Design Director']
const SLOTS = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00']
const BUDGETS = ['Under AED 250k', 'AED 250k – 1M', 'AED 1M – 5M', 'AED 5M+', 'Not sure yet']

const fmtDay = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

function Block({ n, title, children }) {
  return (
    <section className="border-t border-white/10 py-10">
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-lg text-white/50">{n}</span>
        <h2 className="font-serif text-3xl font-light">{title}</h2>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Input({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-[12px] text-white/50">{label}</span>
      <input {...props} className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-[16px] text-white outline-none transition-colors focus:border-white" />
    </label>
  )
}

/**
 * Build a calendar file so the client can hold the slot in their own calendar.
 * Slots are Dubai time (UTC+4, no daylight saving), wherever the visitor is.
 */
function icsFor({ date, time, meeting, name }) {
  const [h, m] = time.split(':').map(Number)
  const start = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), h - 4, m))
  const end = new Date(start.getTime() + 60 * 60 * 1000)
  const z = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Apex Aora//Consultation//EN', 'BEGIN:VEVENT',
    `UID:${Date.now()}@apex-aora`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(start)}`, `DTEND:${z(end)}`,
    `SUMMARY:Apex Aora design consultation (${meeting}) — requested`,
    `DESCRIPTION:Requested by ${name}. Apex Aora will confirm this appointment.`,
    `LOCATION:${meeting === 'Studio visit' ? siteConfig.address.join(', ') : meeting}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
}

/** Option 3 — Premium human design consultation. */
export default function BookConsultation() {
  const [params] = useSearchParams()
  const days = useMemo(() => {
    const out = []
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    for (let i = 1; out.length < 18; i++) {
      const x = new Date(d)
      x.setDate(d.getDate() + i)
      out.push(x)
    }
    return out
  }, [])

  const [meeting, setMeeting] = useState('studio')
  const [expert, setExpert] = useState(params.get('concept') ? 'Interior Designer' : 'Architect')
  const [day, setDay] = useState(0)
  const [time, setTime] = useState('11:00')
  const [budget, setBudget] = useState('Not sure yet')
  const [space, setSpace] = useState('villa')
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: params.get('concept') ? `I'd like to discuss my concept: ${params.get('concept')}.` : '' })
  const [done, setDone] = useState(false)
  const hasReference = params.get('ref') === '1'

  // The confirmation is much shorter than the form: bring it into view when it replaces it.
  const { lenis } = useSite()
  const topRef = useRef(null)
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => {
      const top = topRef.current.getBoundingClientRect().top + window.scrollY - 120
      if (lenis) {
        lenis.resize()
        lenis.scrollTo(top, { duration: 0.8, force: true })
      } else window.scrollTo({ top, behavior: 'smooth' })
    }, 350)
    return () => clearTimeout(t)
  }, [done, lenis])

  const meetingObj = MEETINGS.find((m) => m.id === meeting)
  const date = days[day]
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const text = [
    'Hello Apex Aora, I would like to book a design consultation.',
    '',
    `Meeting: ${meetingObj.title}`,
    `With: ${expert}`,
    `When: ${fmtDay(date)} at ${time} (Dubai time)`,
    `Project: ${SPACES.find((s) => s.id === space).label}`,
    `Budget: ${budget}`,
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    form.message && `\n${form.message}`,
    hasReference && '\nI also have a reference image to share in this chat.',
  ]
    .filter((x) => x !== false && x !== undefined && x !== '')
    .join('\n')

  const downloadIcs = () => {
    const blob = new Blob([icsFor({ date, time, meeting: meetingObj.title, name: form.name })], { type: 'text/calendar' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'Apex-Aora-consultation.ics'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="bg-ink text-white">
      <PageHeader
        label="Option 03 · Premium Human Consultation"
        title="Sit down with"
        accent="an Apex Aora designer."
        text="For a professional touch from the first conversation: meet one of our architects or designers, talk through your ideas and get a personal design direction. Your first consultation is free and doesn't commit you to anything."
      />

      <div className="container-site grid gap-12 pb-32 lg:grid-cols-12">
        <div ref={topRef} className="min-w-0 lg:col-span-7">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }} className="border border-white/15 p-8 sm:p-12">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ink">
                  <Check className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h2 className="mt-8 font-serif text-5xl font-light">Your request is ready.</h2>
                <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/65">
                  Send it to the studio below. A member of the Apex Aora team will confirm your {meetingObj.title.toLowerCase()} on{' '}
                  {fmtDay(date)} at {time} Dubai time, or suggest the closest available time.
                </p>
                {hasReference && (
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-accent-light">
                    Remember to attach your reference image to the message: WhatsApp does not add it for you.
                  </p>
                )}
                <div className="mt-10 grid gap-2 sm:grid-cols-3">
                  <a href={waLink(text)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-accent px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                    <Send className="h-4 w-4" strokeWidth={1.5} /> WhatsApp
                  </a>
                  {siteConfig.email && <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent('Design consultation request')}&body=${encodeURIComponent(text)}`} className="flex items-center justify-center gap-2 border border-white/25 px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] hover:border-white">
                    <Mail className="h-4 w-4" strokeWidth={1.5} /> Email
                  </a>}
                  <button type="button" onClick={downloadIcs} className="flex items-center justify-center gap-2 border border-white/25 px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] hover:border-white">
                    <CalendarPlus className="h-4 w-4" strokeWidth={1.5} /> Calendar
                  </button>
                </div>
                <button type="button" onClick={() => setDone(false)} className="label mt-10 text-[10px] text-white/50 hover:text-white">
                  ← Edit my request
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={{ opacity: 0 }}
                onSubmit={(e) => {
                  e.preventDefault()
                  setDone(true)
                }}
              >
                <Block n="01" title="How would you like to meet?">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {MEETINGS.map(({ id, icon: Icon, title, text: t }) => (
                      <button key={id} type="button" onClick={() => setMeeting(id)} aria-pressed={meeting === id} className={`border p-5 text-left transition-colors duration-300 ${meeting === id ? 'border-white bg-white/[0.06]' : 'border-white/10 hover:border-white/40'}`}>
                        <Icon className="h-5 w-5" strokeWidth={1.25} />
                        <span className="mt-6 block text-[15px]">{title}</span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-white/50">{t}</span>
                      </button>
                    ))}
                  </div>
                </Block>

                <Block n="02" title="Who would you like to meet?">
                  <div className="flex flex-wrap gap-2">
                    {EXPERTS.map((x) => (
                      <button key={x} type="button" onClick={() => setExpert(x)} aria-pressed={expert === x} className={`rounded-full border px-4 py-2.5 text-[13px] transition-colors ${expert === x ? 'border-white bg-white text-ink' : 'border-white/20 text-white/75 hover:border-white/50'}`}>
                        {x}
                      </button>
                    ))}
                  </div>
                </Block>

                <Block n="03" title="Pick a day and time">
                  <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-3" data-lenis-prevent>
                    {days.map((d, i) => (
                      <button key={i} type="button" onClick={() => setDay(i)} className={`flex w-[74px] shrink-0 flex-col items-center border py-4 transition-colors ${day === i ? 'border-white bg-white text-ink' : 'border-white/10 hover:border-white/40'}`}>
                        <span className="label text-[9px] opacity-70">{d.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
                        <span className="mt-2 font-serif text-3xl leading-none">{d.getDate()}</span>
                        <span className="mt-1 text-[11px] opacity-70">{d.toLocaleDateString('en-GB', { month: 'short' })}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 grid grid-cols-4 gap-2">
                    {SLOTS.map((s) => (
                      <button key={s} type="button" onClick={() => setTime(s)} className={`border py-3 text-[14px] tabular-nums transition-colors ${time === s ? 'border-white bg-white text-ink' : 'border-white/10 hover:border-white/40'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[12px] text-white/40">Dubai time (GST). The studio will confirm availability.</p>
                </Block>

                <Block n="04" title="About your project">
                  <div className="flex flex-wrap gap-2">
                    {SPACES.map((s) => (
                      <button key={s.id} type="button" onClick={() => setSpace(s.id)} className={`rounded-full border px-4 py-2.5 text-[13px] transition-colors ${space === s.id ? 'border-white bg-white text-ink' : 'border-white/20 text-white/75 hover:border-white/50'}`}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-8 text-[12px] text-white/50">Indicative budget</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {BUDGETS.map((b) => (
                      <button key={b} type="button" onClick={() => setBudget(b)} className={`rounded-full border px-4 py-2.5 text-[13px] transition-colors ${budget === b ? 'border-white bg-white text-ink' : 'border-white/20 text-white/75 hover:border-white/50'}`}>
                        {b}
                      </button>
                    ))}
                  </div>
                </Block>

                <Block n="05" title="Your details">
                  <div className="grid gap-8 sm:grid-cols-2">
                    <Input label="Full name *" required value={form.name} onChange={set('name')} autoComplete="name" />
                    <Input label="Phone / WhatsApp *" required type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                    <Input label="Email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                  </div>
                  <label className="mt-8 block">
                    <span className="text-[12px] text-white/50">Tell us about your idea</span>
                    <textarea value={form.message} onChange={set('message')} rows={4} className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-[16px] text-white outline-none focus:border-white" />
                  </label>
                  <button type="submit" className="mt-10 w-full bg-accent py-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-opacity hover:opacity-85 sm:w-auto sm:px-12">
                    Request my consultation
                  </button>
                </Block>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="border border-white/10 lg:sticky lg:top-28">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img loading="lazy" decoding="async" src="/images/about/majlis-interior.webp" alt="" className="h-full w-full object-cover grayscale" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
              <span className="label absolute bottom-5 left-6 text-[10px]">Your appointment</span>
            </div>
            <dl className="divide-y divide-white/10 px-6 pb-4">
              {[
                ['Meeting', meetingObj.title],
                ['With', expert],
                ['Date', fmtDay(date)],
                ['Time', `${time} GST`],
                ['Project', SPACES.find((s) => s.id === space).label],
                ['Fee', 'First consultation free'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3.5 text-[14px]">
                  <dt className="text-white/50">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </div>
  )
}
