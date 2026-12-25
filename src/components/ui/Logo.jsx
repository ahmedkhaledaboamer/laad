/**
 * The logo mark (symbol only), which works on dark and light backgrounds.
 * withName adds the company name beside it.
 */
export default function Logo({ className = 'h-12', withName = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <img src="/images/logo/apex-aora-mark.webp" alt="Apex Aora" width="900" height="395" className={`w-auto select-none ${className}`} draggable="false" />
      {withName && (
        <span aria-hidden="true" className="whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.26em] text-white lg:hidden xl:inline">
          Apex Aora
        </span>
      )}
    </span>
  )
}
