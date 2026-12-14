import { siteConfig } from '../../data/siteConfig'
import VelocityMarquee from '../ui/VelocityMarquee'

/** Giant tagline band that reacts to scroll speed and direction. */
export default function Statement() {
  return (
    <section aria-label="Taglines" className="relative border-y border-white/10 bg-ink py-10 text-white sm:py-14">
      <VelocityMarquee
        items={siteConfig.taglines}
        baseVelocity={-1.6}
        itemClassName="font-serif text-[clamp(2.75rem,7vw,6.5rem)] font-light italic leading-none tracking-[-0.02em]"
      />
      <VelocityMarquee
        items={['Architecture', 'Interior', 'Consultancy', 'Approvals', 'Fit-Out', 'Acoustics']}
        baseVelocity={1.4}
        className="mt-4 text-white/25"
        itemClassName="label text-[clamp(1rem,2vw,1.4rem)] tracking-[0.5em]"
        separator="—"
      />
    </section>
  )
}
