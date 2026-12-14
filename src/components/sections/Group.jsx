import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { groupCompanies } from '../../data/group'
import { siteConfig } from '../../data/siteConfig'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import { EASE } from '../../lib/animations'

/** Three companies as panels; on desktop the hovered panel widens to show everything. */
export default function Group() {
  const [active, setActive] = useState(0)
  return (
    <section id="group" className="relative bg-ink py-28 text-white sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="05" label="LA Group of Companies" title="One group." accent="Three disciplines." tone="light" className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4 lg:text-right">
            <p className="font-serif text-2xl italic text-white/75">200+ people, one partner for every stage of your project.</p>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-4 lg:h-[560px] lg:flex-row">
          {groupCompanies.map((c, i) => {
            const isActive = active === i
            return (
              <motion.article
                key={c.name}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
                data-cursor="link"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
                className={`group relative isolate flex min-h-[420px] flex-col overflow-hidden border p-8 transition-[flex-grow,background-color,border-color] duration-700 ease-lux lg:p-10 ${
                  isActive ? 'border-gold/60 bg-graphite lg:flex-[2.2]' : 'border-white/10 bg-charcoal lg:flex-1'
                }`}
              >
                {/* Background photo: dark and grayscale at rest, full colour on the open panel */}
                <img
                  src={c.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={`absolute inset-0 -z-10 h-full w-full object-cover transition-[transform,filter,opacity] duration-[1.4s] ease-lux ${
                    isActive ? 'scale-105 opacity-60 grayscale-0' : 'scale-100 opacity-35 grayscale'
                  }`}
                />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
                <div className="flex items-start justify-between">
                  <span className="font-serif text-[5rem] font-light leading-none text-gold/80 lg:text-[7rem]">0{i + 1}</span>
                  {c.current ? (
                    <span className="label rounded-full border border-gold px-3 py-1.5 text-[9px] text-gold">You are here</span>
                  ) : (
                    <a href={siteConfig.groupSite} target="_blank" rel="noreferrer" aria-label={`Visit ${c.name}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
                    </a>
                  )}
                </div>
                <div className="mt-auto pt-10">
                  <h3 className="whitespace-nowrap font-serif text-5xl lg:text-6xl">{c.name}</h3>
                  <p className="label mt-4 text-[10px] text-gold">{c.discipline}</p>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-lux grid-rows-[1fr] ${isActive ? '' : 'lg:grid-rows-[0fr] lg:opacity-0'}`}>
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/65">{c.description}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {c.items.map((it) => (
                          <li key={it} className="rounded-full border border-white/15 px-3.5 py-1.5 text-[12.5px] text-white/75">
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
