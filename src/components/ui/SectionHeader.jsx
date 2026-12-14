import SketchFrame from './SketchFrame'
import SplitText from './SplitText'
import Reveal from './Reveal'

/** "01 — About LAAD" label in a sketched square, then a split-reveal title. */
export function SectionLabel({ n, children, tone = 'dark' }) {
  const color = tone === 'dark' ? 'text-accent-deep' : 'text-accent'
  return (
    <Reveal className="flex items-center gap-4">
      {n && (
        <span className={`relative inline-flex h-10 w-10 items-center justify-center ${color}`}>
          <SketchFrame className="absolute inset-0 h-full w-full" draw="view" />
          <span className="font-serif text-base font-medium">{n}</span>
        </span>
      )}
      <span className={`h-px w-10 ${tone === 'dark' ? 'bg-accent-deep/50' : 'bg-accent/50'}`} />
      <span className={`label ${color}`}>{children}</span>
    </Reveal>
  )
}

export default function SectionHeader({ n, label, title, accent, tone = 'dark', className = '', titleClassName = '' }) {
  return (
    <div className={className}>
      <SectionLabel n={n} tone={tone}>
        {label}
      </SectionLabel>
      <h2 className={`h-display mt-10 ${tone === 'dark' ? 'text-ink' : 'text-white'} ${titleClassName}`}>
        <SplitText text={title} />
        {accent && (
          <>
            {' '}
            <SplitText text={accent} wordClassName={`italic ${tone === 'dark' ? 'text-mute' : 'text-white/55'}`} delay={title.split(' ').length * 0.06} />
          </>
        )}
      </h2>
    </div>
  )
}
