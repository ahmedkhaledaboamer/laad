/**
 * SEO for every page. Used in the browser (usePageMeta) and at build time
 * (scripts/seo.mjs writes a static HTML file per page with these tags,
 * plus sitemap.xml and robots.txt). Plain data only: no imports.
 *
 * TODO: set SITE_URL to Apex Aora's real domain before going live.
 */
export const SITE_URL = 'https://example.com'

export const SITE_NAME = 'Apex Aora – Architecture & Interior Design'
export const OG_IMAGE = '/og-image.jpg'

export const PAGES = {
  '/': {
    title: 'Apex Aora | Architecture & Interior Design in Dubai',
    description:
      'Architects and interior designers in Dubai. Design your space yourself, explore it with AI, or book a free consultation with an Apex Aora designer. Villas, interiors, home cinemas and auditoriums across the UAE and GCC.',
    priority: '1.0',
  },
  '/studio': {
    title: 'Design Studio: Create Your Own Concept | Apex Aora Dubai',
    description:
      'Choose a space, style, palette and materials and watch your concept board build itself. Download it, save it, or send it to an Apex Aora architect in Dubai.',
    priority: '0.8',
  },
  '/ai': {
    title: 'Apex Aora AI: Design Consultation Powered by AI | Dubai',
    description:
      'Describe the space you imagine and Apex Aora AI turns it into a design concept with a narrative, key moves, a palette and materials. Then refine it with an Apex Aora designer.',
    priority: '0.8',
  },
  '/consult': {
    title: 'Book a Free Design Consultation | Apex Aora Architects Dubai',
    description:
      'Meet an Apex Aora architect or interior designer at our Dubai studio, on a video call or on site. Your first design consultation is free and commits you to nothing.',
    priority: '0.9',
  },
}
