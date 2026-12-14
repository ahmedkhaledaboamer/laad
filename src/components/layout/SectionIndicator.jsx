import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '../../data/siteConfig'
import { useActiveSection } from '../../hooks/useActiveSection'

const IDS = NAV_LINKS.map((l) => l.href.slice(1))

/** Fixed numbered rail on the right showing which section you are in. Desktop only. */
export default function SectionIndicator() {
  const active = useActiveSection(IDS)
  const index = IDS.indexOf(active)

  return (
    <AnimatePresence>
      {index >= 0 && (
        <motion.nav
          aria-label="Sections"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.5 }}
          className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 mix-blend-difference xl:block"
        >
          <ul className="flex flex-col items-end gap-3">
            {NAV_LINKS.map((l, i) => {
              const on = i === index
              return (
                <li key={l.href}>
                  <a href={l.href} data-cursor="link" className="group flex items-center gap-3 py-1 text-white">
                    <span
                      className={`label text-[9px] transition-[opacity,transform] duration-500 ease-lux ${
                        on ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-70'
                      }`}
                    >
                      {l.label}
                    </span>
                    <span className="font-serif text-xs tabular-nums opacity-70">0{i + 1}</span>
                    <span className={`h-px bg-white transition-[width,opacity] duration-500 ease-lux ${on ? 'w-10 opacity-100' : 'w-4 opacity-40 group-hover:w-6'}`} />
                  </a>
                </li>
              )
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
