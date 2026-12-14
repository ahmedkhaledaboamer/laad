/**
 * The original LAAD logo (LA / AD in a hand-sketched square).
 * tone="light" → white logo for dark backgrounds, tone="dark" → black logo.
 */
export default function Logo({ tone = 'light', className = 'h-12', withTagline = false }) {
  const src = tone === 'light' ? '/images/logo/laad-logo-white.webp' : '/images/logo/laad-logo-black.webp'
  return (
    <span className="inline-flex items-center gap-4">
      <img src={src} alt="LAAD" className={`w-auto select-none ${className}`} draggable="false" />
      {withTagline && (
        <span
          className={`label hidden whitespace-nowrap border-l pl-4 text-[9px] leading-[1.9] tracking-[0.3em] xl:inline-block ${
            tone === 'light' ? 'border-white/20 text-white/60' : 'border-ink/20 text-ink/60'
          }`}
        >
          Architecture
          <br />
          Interior · Consultancy
        </span>
      )}
    </span>
  )
}
