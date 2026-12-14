import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { EASE } from '../../lib/animations'

/** One discipline as a full-width row: hover slides it, click opens its services. */
export default function ServiceCard({ service, open, onToggle, onHover }) {
  const { n, title, icon: Icon, items, summary } = service
  return (
    <li className="group relative border-b border-white/10" onPointerEnter={() => onHover(service)} onPointerLeave={() => onHover(null)}>
      {/* gold line sweeps across on hover */}
      <span className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-lux group-hover:scale-x-100" />
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        data-cursor="link"
        className="flex w-full items-center gap-5 py-8 text-left sm:gap-10 lg:py-11"
      >
        <span className="w-10 font-serif text-lg text-gold sm:w-14 sm:text-xl">{n}</span>
        <span className="flex-1 font-serif text-[clamp(2rem,5.2vw,4.8rem)] leading-none tracking-[-0.02em] text-white transition-[transform,color] duration-700 ease-lux group-hover:translate-x-3 group-hover:text-gold-light lg:group-hover:translate-x-6">
          {title}
        </span>
        <span className="label hidden text-[10px] text-white/45 md:block">{String(items.length).padStart(2, '0')} services</span>
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-lux sm:h-14 sm:w-14 ${
            open ? 'rotate-45 border-gold bg-gold text-ink' : 'border-white/25 text-white group-hover:border-gold group-hover:text-gold'
          }`}
        >
          <Plus className="h-5 w-5" strokeWidth={1.25} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-10 pb-12 sm:pl-24 lg:grid-cols-12 lg:pb-14">
              <div className="lg:col-span-4">
                <Icon className="h-10 w-10 text-gold" strokeWidth={0.8} />
                <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-mute-dark">{summary}</p>
              </div>
              <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
                {items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.05 }}
                    className="flex items-baseline gap-4 border-t border-white/10 py-4 text-[15px] text-white/85"
                  >
                    <span className="h-px w-4 shrink-0 -translate-y-1 bg-gold" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}
