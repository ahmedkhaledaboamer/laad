import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react'
import { siteConfig, waLink } from '../../data/siteConfig'
import { SectionLabel } from '../ui/SectionHeader'
import SplitText from '../ui/SplitText'
import ScribbleUnderline from '../ui/ScribbleUnderline'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { EASE } from '../../lib/animations'

const PROJECT_TYPES = ['Villa', 'Apartment', 'Commercial / Office', 'Interior Fit-Out', 'Hospitality', 'Acoustic / Auditorium', 'Other']

function Field({ label, name, type = 'text', required, autoComplete, textarea }) {
  const Comp = textarea ? 'textarea' : 'input'
  return (
    <label className="group relative block">
      <Comp
        name={name}
        type={textarea ? undefined : type}
        required={required}
        autoComplete={autoComplete}
        rows={textarea ? 3 : undefined}
        placeholder=" "
        className="peer w-full resize-none border-b border-white/20 bg-transparent pb-3 pt-7 text-[17px] text-white outline-none transition-colors duration-300 focus:border-gold"
      />
      <span className="pointer-events-none absolute left-0 top-7 origin-left text-[15px] text-white/45 transition-all duration-300 ease-lux peer-focus:top-0 peer-focus:scale-[0.8] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-[0.8]">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-lux peer-focus:scale-x-100" />
    </label>
  )
}

function Detail({ icon: Icon, term, children }) {
  return (
    <div className="group flex gap-5 border-b border-white/10 py-6">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-gold transition-colors duration-300 group-hover:border-gold">
        <Icon className="h-4 w-4" strokeWidth={1.25} />
      </span>
      <div>
        <dt className="label text-[10px] text-mute-dark">{term}</dt>
        <dd className="mt-2 text-[16px] leading-relaxed text-white [&_a:hover]:text-gold [&_a]:transition-colors">{children}</dd>
      </div>
    </div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const [type, setType] = useState('Villa')
  const [sent, setSent] = useState(false)

  // Gold light follows the pointer across the section.
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const lines = [
      'Hello LAAD, I would like to book a free design consultation.',
      '',
      `Name: ${f.get('name')}`,
      f.get('phone') && `Phone: ${f.get('phone')}`,
      f.get('email') && `Email: ${f.get('email')}`,
      `Project type: ${type}`,
      f.get('location') && `Location: ${f.get('location')}`,
      f.get('message') && `\n${f.get('message')}`,
    ].filter(Boolean)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section
      id="contact"
      ref={ref}
      onPointerMove={onMove}
      className="relative overflow-hidden bg-ink py-28 text-white [--mx:50%] [--my:30%] sm:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--mx)_var(--my),rgba(176,141,87,0.14),transparent_60%)]"
      />
      <div className="container-site relative">
        <SectionLabel n="07" tone="light">
          Contact
        </SectionLabel>
        <h2 className="mt-10 max-w-6xl font-serif text-[clamp(2.8rem,7.4vw,7rem)] font-light leading-[0.95] tracking-[-0.025em]">
          <SplitText text="Book a Free Design" />{' '}
          <ScribbleUnderline>
            <SplitText text="Consultation." wordClassName="italic text-gold-light" delay={0.24} />
          </ScribbleUnderline>
        </h2>
        <Reveal delay={0.2}>
          <p className="mt-8 font-serif text-2xl italic text-white/70">Discussing your project doesn't commit you to anything.</p>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.1} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="flex min-h-[460px] flex-col items-start justify-center border border-white/10 p-10"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink">
                    <Check className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <p className="mt-8 font-serif text-5xl font-light">Thank you.</p>
                  <p className="mt-4 max-w-md text-[16px] leading-relaxed text-mute-dark">
                    WhatsApp opened with your details ready to send. Prefer email? Write to{' '}
                    <a href={`mailto:${siteConfig.email}`} className="text-gold underline-offset-4 hover:underline">
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                  <button type="button" onClick={() => setSent(false)} data-cursor="link" className="label mt-10 text-[10px] text-white/60 hover:text-gold">
                    ← Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
                  <Field label="Full name" name="name" required autoComplete="name" />
                  <Field label="Phone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
                  <Field label="Email" name="email" type="email" autoComplete="email" />
                  <Field label="Project location" name="location" />

                  <fieldset className="sm:col-span-2">
                    <legend className="text-[12px] text-white/45">Project type</legend>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setType(t)}
                          data-cursor="link"
                          aria-pressed={type === t}
                          className={`rounded-full border px-4 py-2.5 text-[13px] transition-[background-color,border-color,color] duration-300 ${
                            type === t ? 'border-gold bg-gold text-ink' : 'border-white/20 text-white/75 hover:border-white/50 hover:text-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="sm:col-span-2">
                    <Field label="Tell us about your space, size and timeline" name="message" textarea />
                  </div>
                  <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
                    <Button type="submit" variant="gold">
                      Request My Consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Button>
                    <span className="text-[13px] text-white/45">Sends instantly via WhatsApp.</span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-white/10">
              <Detail icon={Phone} term="Phone & WhatsApp">
                <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a>
                <br />
                <a href={`tel:${siteConfig.phoneAlt.tel}`} className="text-white/60">
                  {siteConfig.phoneAlt.display}
                </a>
              </Detail>
              <Detail icon={Mail} term="Email">
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </Detail>
              <Detail icon={MapPin} term="Studio">
                <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                  {siteConfig.address[0]}
                  <br />
                  {siteConfig.address[1]}
                </a>
              </Detail>
            </dl>
            <p className="mt-8 text-[14px] leading-relaxed text-mute-dark">
              Working across the UAE and the GCC. Visits to the studio by appointment.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
