export const siteConfig = {
  name: 'Apex Aora',
  fullName: 'Apex Aora – Architecture & Interior Design',
  descriptor: 'Architecture | Interior | Consultancy',
  tagline: 'Where Vision Meets Design',
  heroLines: ['Imagine it.', "We'll design it."],
  vision: 'Whatever you imagine, Apex Aora helps you bring it to life.',
  taglines: [
    'From Imagination to Reality',
    'Where Vision Meets Design',
    'We Design Spaces. You Live Experiences.',
    'Designing the Future of Spaces',
    'Intelligent Spaces. Innovative Design.',
    'Beyond the Surface – A New Face of Architecture',
  ],
  promises: ['Creative Vision', 'Premium Quality', 'Trusted Expertise'],
  region: 'Dubai · UAE · GCC',

  // TODO: Apex Aora's own contact details. Anything left null is hidden on the site.
  phone: null, // { display: '+971 5X XXX XXXX', tel: '+9715XXXXXXXX' }
  whatsapp: null, // digits only: '9715XXXXXXXX'. Until it is set, forms open WhatsApp with no recipient.
  email: null,
  instagram: null, // { handle: '@…', url: 'https://instagram.com/…' }
  address: ['Dubai, UAE'],
}

/** Hrefs carry the path so they also work from the studio / AI / booking pages. */
export const NAV_LINKS = [
  { label: 'Start', href: '/#start' },
  { label: 'Tools', href: '/#tools' },
  { label: 'Concepts', href: '/#portfolio' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
]

export const waLink = (text = '') =>
  `https://wa.me/${siteConfig.whatsapp ?? ''}${text ? `?text=${encodeURIComponent(text)}` : ''}`
