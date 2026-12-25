import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { ways } from '../../data/ways'
import SectionHeader from '../ui/SectionHeader'
import Reveal from '../ui/Reveal'
import { EASE } from '../../lib/animations'

/** The three ways to work with Apex Aora: DIY studio, AI consultation, human designer. */
export default function Ways() {
  return (
    <section id="start" className="relative bg-ink py-28 text-white sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="01" label="Start Your Design" title="Three ways to bring" accent="your idea to life." tone="light" className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-mute-dark">
              Whatever you imagine, there is a way to start today — on your own, with our AI, or side by side with an
              Apex Aora designer.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-5 lg:grid-cols-3">
          {ways.map((w, i) => (
            <motion.a
              key={w.key}
              href={w.href}


              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
              className="group relative isolate flex min-h-[560px] flex-col overflow-hidden border border-white/10 p-8 transition-[border-color,transform] duration-700 ease-lux hover:-translate-y-2 hover:border-white/40 lg:min-h-[640px] lg:p-10"
            >
              <img
                src={w.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover opacity-30 grayscale transition-[transform,opacity,filter] duration-[1.4s] ease-lux group-hover:scale-110 group-hover:opacity-55"
              />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />

              <div className="flex items-start justify-between">
                <span className="font-serif text-[5.5rem] font-light leading-none text-white/90">{w.n}</span>
                {w.badge && <span className="label rounded-full border border-white/40 px-3 py-1.5 text-[9px] text-white">{w.badge}</span>}
              </div>

              <div className="mt-auto">
                <p className="label text-[10px] text-mute-dark">{w.kicker}</p>
                <h3 className="mt-4 font-serif text-4xl leading-[1.05] lg:text-[2.6rem]">{w.title}</h3>
                <p className="mt-5 text-[15px] leading-relaxed text-white/70">{w.description}</p>
                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
                  {w.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[14px] text-white/80">
                      <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="label text-[11px]">{w.cta}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition-[transform,background-color,color] duration-500 ease-lux group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight className="h-5 w-5" strokeWidth={1.25} />
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
