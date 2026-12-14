import Magnetic from './Magnetic'

const VARIANTS = {
  gold: { base: 'bg-gold text-ink', sweep: 'bg-white', hover: 'hover:text-ink' },
  outline: { base: 'border border-white/35 text-white', sweep: 'bg-white', hover: 'hover:text-ink' },
  'gold-outline': { base: 'border border-gold text-gold', sweep: 'bg-gold', hover: 'hover:text-ink' },
  dark: { base: 'bg-ink text-white', sweep: 'bg-gold', hover: 'hover:text-ink' },
  'dark-outline': { base: 'border border-ink/30 text-ink', sweep: 'bg-ink', hover: 'hover:text-white' },
}

/**
 * Magnetic button with a curved fill that sweeps up from below on hover,
 * and a label that rolls to a second copy of itself.
 */
export default function Button({
  children,
  href,
  variant = 'gold',
  type = 'button',
  className = '',
  onClick,
  magnetic = true,
  external = false,
  ...rest
}) {
  const v = VARIANTS[variant]
  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap px-7 py-[18px] text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-500 ease-lux ${v.base} ${v.hover} ${className}`

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute left-1/2 top-full aspect-square w-[160%] -translate-x-1/2 rounded-[50%] ${v.sweep} transition-transform duration-700 ease-lux group-hover:-translate-y-[60%]`}
      />
      <span className="relative z-10 block overflow-hidden">
        <span className="flex items-center gap-3 transition-transform duration-500 ease-lux group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 flex translate-y-full items-center gap-3 transition-transform duration-500 ease-lux group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </>
  )

  const el = href ? (
    <a
      href={href}
      className={cls}
      onClick={onClick}
      data-cursor="link"
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...rest}
    >
      {inner}
    </a>
  ) : (
    <button type={type} className={cls} onClick={onClick} data-cursor="link" {...rest}>
      {inner}
    </button>
  )

  return magnetic ? <Magnetic strength={0.25} className={className.includes('w-full') ? 'block w-full' : 'inline-block'}>{el}</Magnetic> : el
}
