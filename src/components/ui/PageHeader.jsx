import { motion } from 'framer-motion'
import SplitText from './SplitText'
import { useSite } from '../../lib/SiteContext'
import { EASE } from '../../lib/animations'

/** Opening block for the Studio / AI / booking pages. */
export default function PageHeader({ label, title, accent, text, children }) {
  const { ready } = useSite()
  return (
    <header className="container-site pb-14 pt-36 sm:pt-44">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
        className="label flex items-center gap-4 text-mute-dark"
      >
        <span className="h-px w-10 bg-white/40" />
        {label}
      </motion.p>
      <h1 className="mt-8 max-w-5xl font-serif text-[clamp(3rem,7.5vw,7rem)] font-light leading-[0.95] tracking-[-0.025em]">
        <SplitText text={title} play={ready} delay={0.35} className="block" />
        {accent && <SplitText text={accent} play={ready} delay={0.55} className="block" wordClassName="italic text-white/55" />}
      </h1>
      {text && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.8 }}
          className="mt-8 max-w-2xl text-[17px] leading-relaxed text-white/65"
        >
          {text}
        </motion.p>
      )}
      {children}
    </header>
  )
}
