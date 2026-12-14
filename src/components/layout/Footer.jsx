import { ArrowUp } from 'lucide-react'
import { NAV_LINKS, siteConfig } from '../../data/siteConfig'
import { useSite, scrollToTarget } from '../../lib/SiteContext'
import Logo from '../ui/Logo'
import Magnetic from '../ui/Magnetic'
import SplitText from '../ui/SplitText'

function InstagramIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

/**
 * On desktop the footer sits fixed under the page and is uncovered
 * as the last section scrolls away (curtain reveal).
 */
export default function Footer() {
  const { lenis } = useSite()
  const year = new Date().getFullYear()

  return (
    <div className="relative lg:h-[620px] lg:[clip-path:polygon(0%_0,100%_0%,100%_100%,0_100%)]">
      <footer className="w-full bg-charcoal text-white lg:fixed lg:bottom-0 lg:h-[620px]">
        <div className="container-site flex h-full flex-col justify-between gap-16 py-16 lg:py-14">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-4xl font-serif text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[0.98] tracking-[-0.02em]">
              <SplitText text="Let's design spaces" />{' '}
              <SplitText text="you'll live in." wordClassName="italic text-gold-light" delay={0.2} />
            </p>
            <Magnetic strength={0.5}>
              <button
                type="button"
                onClick={() => scrollToTarget(lenis, 0, { duration: 2.2 })}
                data-cursor="link"
                aria-label="Back to top"
                className="group flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-full border border-white/20 transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-ink"
              >
                <ArrowUp className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.25} />
                <span className="label text-[9px]">Top</span>
              </button>
            </Magnetic>
          </div>

          <div className="grid gap-12 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Logo className="h-20" />
              <p className="label mt-6 text-[10px] text-white/50">{siteConfig.descriptor}</p>
            </div>
            <nav aria-label="Footer" className="lg:col-span-3">
              <p className="label text-[10px] text-gold">Navigate</p>
              <ul className="mt-5 grid grid-cols-2 gap-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} data-cursor="link" className="text-[14px] text-white/70 transition-colors hover:text-gold">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="lg:col-span-3">
              <p className="label text-[10px] text-gold">Studio</p>
              <address className="mt-5 text-[14px] not-italic leading-relaxed text-white/70">
                {siteConfig.address[0]}
                <br />
                {siteConfig.address[1]}
                <br />
                <a href={`tel:${siteConfig.phone.tel}`} className="mt-3 inline-block hover:text-gold">{siteConfig.phone.display}</a>
                <br />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">{siteConfig.email}</a>
              </address>
            </div>
            <div className="lg:col-span-2">
              <p className="label text-[10px] text-gold">Follow</p>
              <a
                href={siteConfig.social.instagram.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="mt-5 inline-flex items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-gold"
              >
                <InstagramIcon className="h-5 w-5" /> {siteConfig.social.instagram.handle}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[12.5px] text-white/45 sm:flex-row sm:justify-between">
            <p>© {year} {siteConfig.fullName}</p>
            <p>Designed in Dubai · Part of LA Group of Companies</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
