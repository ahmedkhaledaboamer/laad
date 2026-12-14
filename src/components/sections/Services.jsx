import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { services, serviceCount } from '../../data/services'
import SectionHeader from '../ui/SectionHeader'
import ServiceCard from '../ui/ServiceCard'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'

export default function Services() {
  const [open, setOpen] = useState('01')
  const [hovered, setHovered] = useState(null)
  const [fine, setFine] = useState(false)

  // Floating preview image that trails the cursor over the list.
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 150, damping: 20, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 150, damping: 20, mass: 0.6 })

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches)
  }, [])

  const onMove = (e) => {
    x.set(e.clientX)
    y.set(e.clientY)
  }

  return (
    <section id="services" className="relative bg-ink py-28 text-white sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="02" label="Services" title="Everything from first sketch" accent="to final handover." tone="light" className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-mute-dark">
              <span className="font-serif text-3xl text-gold">{serviceCount}</span> specialist services across four
              disciplines — delivered by one team, under one contract, with one project manager.
            </p>
          </Reveal>
        </div>

        <ul className="mt-20 border-t border-white/10 lg:mt-24" onPointerMove={onMove}>
          {services.map((s) => (
            <ServiceCard
              key={s.n}
              service={s}
              open={open === s.n}
              onToggle={() => setOpen((o) => (o === s.n ? null : s.n))}
              onHover={setHovered}
            />
          ))}
        </ul>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <p className="font-serif text-2xl italic text-white/80 sm:text-3xl">Your first design consultation is free.</p>
          <Button href="#contact" variant="gold-outline">
            Discuss Your Project
          </Button>
        </Reveal>
      </div>

      {fine && (
        <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block">
          <AnimatePresence>
            {hovered && open !== hovered.n && (
              <motion.div
                key={hovered.n}
                initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                className="absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden"
                style={{ width: 340, height: 230, left: 40, top: -40 }}
              >
                <img src={hovered.image} alt="" className="h-full w-full object-cover grayscale-[40%]" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  )
}
