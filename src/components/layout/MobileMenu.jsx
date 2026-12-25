import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS, siteConfig } from '../../data/siteConfig'
import { useSite } from '../../lib/SiteContext'
import { EASE, EASE_EXPO } from '../../lib/animations'
import Button from '../ui/Button'

/** Full-screen menu that wipes down like a curtain. */
export default function MobileMenu({ open, onClose }) {
  const { lenis } = useSite()

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.7, ease: EASE_EXPO, delay: 0.15 } }}
          transition={{ duration: 0.9, ease: EASE_EXPO }}
          className="fixed inset-0 z-[60] flex flex-col bg-ink px-6 pb-10 pt-28 text-white sm:px-10"
        >
          <ul className="flex flex-1 flex-col justify-center">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} className="overflow-hidden border-b border-white/10">
                <motion.a
                  href={l.href}
                  onClick={onClose}
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%', transition: { duration: 0.4, ease: EASE, delay: i * 0.03 } }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.3 + i * 0.06 }}
                  className="flex items-baseline gap-5 py-4 font-serif text-[clamp(2.5rem,9vw,4rem)] leading-none"
                >
                  <span className="font-sans text-xs text-accent">0{i + 1}</span>
                  {l.label}
                </motion.a>
              </li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.75, duration: 0.6 } }}
            exit={{ opacity: 0 }}
            className="mt-10 flex flex-col gap-6"
          >
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60">
              {siteConfig.phone && <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a>}
              {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
            </div>
            <Button href="/consult" onClick={onClose} className="w-full" magnetic={false}>
              Book a Designer
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
