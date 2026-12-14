import { stats } from '../../data/group'
import Counter from '../ui/Counter'
import Reveal from '../ui/Reveal'

export default function Stats() {
  return (
    <section aria-label="LAAD in numbers" className="border-t border-white/10 bg-ink text-white">
      <div className="container-site grid sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={0.08 * i}
            className={`group relative border-white/10 py-14 sm:py-20 ${i > 0 ? 'border-t sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l sm:pl-10' : ''} ${i === 2 ? 'sm:border-t lg:border-l lg:border-t-0 lg:pl-10' : ''} ${i === 3 ? 'sm:border-t lg:border-t-0' : ''}`}
          >
            <Counter to={s.value} suffix={s.suffix} className="font-serif text-[clamp(4.5rem,8vw,7.5rem)] font-light leading-[0.85] tracking-[-0.03em]" />
            <p className="label mt-6 text-gold">{s.label}</p>
            <p className="mt-2 text-[14px] text-mute-dark">{s.note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
