import { useState } from 'react'
import { motion } from 'framer-motion'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'
import { NAV_LINKS } from '../../data/siteConfig'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useSite } from '../../lib/SiteContext'
import { EASE } from '../../lib/animations'

const IDS = NAV_LINKS.map((l) => l.href.slice(1))

/** Link whose label rolls up to a gold copy of itself on hover. */
function RollLink({ href, label, active }) {
  return (
    <a href={href} data-cursor="link" className="group relative flex items-center gap-2 py-2 text-[11.5px] font-medium uppercase tracking-[0.2em]">
      <span className={`h-1 w-1 rounded-full bg-gold transition-transform duration-500 ease-lux ${active ? 'scale-100' : 'scale-0'}`} />
      <span className="relative block overflow-hidden">
        <span className={`block transition-transform duration-500 ease-lux group-hover:-translate-y-full ${active ? 'text-white' : 'text-white/70'}`}>
          {label}
        </span>
        <span aria-hidden="true" className="absolute inset-0 translate-y-full text-gold transition-transform duration-500 ease-lux group-hover:translate-y-0">
          {label}
        </span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const { solid, hidden } = useScrollPosition()
  const { ready } = useSite()
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS)

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden && !open ? -110 : 0, opacity: 1 } : undefined}
        transition={{ duration: 0.8, ease: EASE, delay: ready && !solid ? 0.9 : 0 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-lux ${
          solid && !open ? 'border-b border-white/10 bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav className="container-site flex h-[84px] items-center justify-between gap-6">
          <a href="#top" aria-label="LAAD — back to top" data-cursor="link" className="relative z-[70]">
            <Logo className="h-12 sm:h-[52px]" withTagline />
          </a>

          <ul className="hidden items-center gap-7 lg:flex 2xl:gap-9">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <RollLink {...l} active={active === l.href.slice(1)} />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <div className="hidden xl:block">
              <Button href="#contact" variant="gold-outline" className="!px-6 !py-[14px]">
                Free Consultation
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              data-cursor="link"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="relative z-[70] flex h-12 w-12 flex-col items-center justify-center gap-[7px] lg:hidden"
            >
              <span className={`h-px w-7 bg-white transition-transform duration-500 ease-lux ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`h-px w-7 bg-white transition-transform duration-500 ease-lux ${open ? '-translate-y-[4px] -rotate-45' : 'w-5 translate-x-1'}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
