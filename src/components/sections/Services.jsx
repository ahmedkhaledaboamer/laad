import { useState } from 'react'
import { services, serviceCount } from '../../data/services'
import SectionHeader from '../ui/SectionHeader'
import ServiceCard from '../ui/ServiceCard'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'

export default function Services() {
  const [open, setOpen] = useState('01')
  return (
    <section id="services" className="relative bg-ink py-28 text-white sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="06" label="Services" title="Everything from first sketch" accent="to final handover." tone="light" className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-mute-dark">
              <span className="font-serif text-3xl text-accent">{serviceCount}</span> specialist services across four
              disciplines — delivered by one team, under one contract, with one project manager.
            </p>
          </Reveal>
        </div>

        <ul className="mt-20 border-t border-white/10 lg:mt-24">
          {services.map((s) => (
            <ServiceCard
              key={s.n}
              service={s}
              open={open === s.n}
              onToggle={() => setOpen((o) => (o === s.n ? null : s.n))}
            />
          ))}
        </ul>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <p className="font-serif text-2xl italic text-white/80 sm:text-3xl">Your first design consultation is free.</p>
          <Button href="#contact" variant="light-outline">
            Discuss Your Project
          </Button>
        </Reveal>
      </div>

    </section>
  )
}
