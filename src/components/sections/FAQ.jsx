import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../../data/experience'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import { EASE } from '../../lib/animations'

/** Questions visitors ask before they start, with a way to start right after. */
export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="relative bg-bone py-28 sm:py-36 lg:py-44">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader n="08" label="Questions" title="Before you" accent="begin." />
          <Reveal delay={0.2} className="mt-10 space-y-3">
            <p className="text-[15px] leading-relaxed text-mute">Still wondering where to start?</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a href="/ai" className="rounded-full border border-ink/20 px-5 py-2.5 text-[13px] transition-colors hover:border-ink">Ask Apex Aora AI</a>
              <a href="/consult" className="rounded-full bg-ink px-5 py-2.5 text-[13px] text-white transition-opacity hover:opacity-85">Book a designer</a>
            </div>
          </Reveal>
        </div>

        <ul className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={f.q} delay={i * 0.04} className="border-t border-ink/15 last:border-b">
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 py-7 text-left">
                  <span className="font-serif text-2xl font-light sm:text-[1.75rem]">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease: EASE }} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${isOpen ? 'border-accent bg-accent text-ink' : 'border-ink/20'}`}>
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                      <p className="max-w-2xl pb-8 text-[16px] leading-relaxed text-ink/70">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
