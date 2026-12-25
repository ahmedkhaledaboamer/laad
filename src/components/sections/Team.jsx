import { team } from '../../data/team'
import SectionHeader from '../ui/SectionHeader'
import TeamCard from '../ui/TeamCard'
import Reveal from '../ui/Reveal'

export default function Team() {
  const [lead, ...rest] = team
  if (!lead) return null

  return (
    <section id="team" className="relative bg-paper py-28 sm:py-36 lg:py-44">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader n="07" label="The Team" title="The people behind" accent="the spaces." className="lg:col-span-8" />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-mute">
              Architects, designers and project managers in one studio — dressed in black, obsessed with detail.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-12">
          <Reveal className="sm:col-span-2 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <TeamCard member={lead} featured />
            <p className="mt-8 max-w-sm font-serif text-2xl italic leading-snug text-mute">
              “We listen first. Then we design.”
            </p>
          </Reveal>
          <div className="grid gap-x-6 gap-y-14 sm:col-span-2 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-2 xl:grid-cols-3">
            {rest.map((m, i) => (
              <Reveal key={m.name} delay={0.08 * (i % 3)} className={i % 3 === 1 ? 'xl:mt-16' : ''}>
                <TeamCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
