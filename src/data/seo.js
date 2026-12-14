/**
 * SEO for every page. Used in the browser (usePageMeta) and at build time
 * (scripts/seo.mjs writes a static HTML file per page with these tags,
 * plus sitemap.xml and robots.txt). Plain data only: no imports.
 *
 * TODO: set SITE_URL to LAAD's real domain before going live.
 */
export const SITE_URL = 'https://www.laad.ae'

export const SITE_NAME = 'LAAD – Live Arc Architecture & Design Consultancy'
export const OG_IMAGE = '/og-image.jpg'

export const PAGES = {
  '/': {
    title: 'LAAD | Architecture & Interior Design Consultancy in Dubai',
    description:
      'Architects and interior designers in Dubai. Design your space yourself, explore it with AI, or book a free consultation with a LAAD designer. Villas, interiors, home cinemas and auditoriums across the UAE and GCC.',
    priority: '1.0',
  },
  '/studio': {
    title: 'Design Studio: Create Your Own Concept | LAAD Dubai',
    description:
      'Choose a space, style, palette and materials and watch your concept board build itself. Download it, save it, or send it to a LAAD architect in Dubai.',
    priority: '0.8',
  },
  '/ai': {
    title: 'LAAD AI: Design Consultation Powered by AI | LAAD Dubai',
    description:
      'Describe the space you imagine and LAAD AI turns it into a design concept with a narrative, key moves, a palette and materials. Then refine it with a LAAD designer.',
    priority: '0.8',
  },
  '/consult': {
    title: 'Book a Free Design Consultation | LAAD Architects Dubai',
    description:
      'Meet a LAAD architect or interior designer at our Al Jaddaf studio, on a video call or on site. Your first design consultation is free and commits you to nothing.',
    priority: '0.9',
  },
}
