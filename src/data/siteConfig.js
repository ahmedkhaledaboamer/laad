export const siteConfig = {
  name: 'LAAD',
  fullName: 'LAAD – Live Arc Architecture & Design Consultancy',
  descriptor: 'Architecture | Interior | Consultancy',
  tagline: 'Where Vision Meets Design',
  heroLines: ['Imagine it.', "We'll design it."],
  vision: 'Whatever you imagine, LAAD helps you bring it to life.',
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

  // Primary number (phone + WhatsApp).
  phone: { display: '+971 55 568 5634', tel: '+971555685634' },
  // TODO: confirm with LAAD whether this second number should stay on the site.
  phoneAlt: { display: '+971 52 270 3144', tel: '+971522703144' },
  whatsapp: '971555685634',
  email: 'nijas@live-arch.com',
  address: ['Dry Docks Warehouse 139B', 'Al Jaddaf, Dubai, UAE'],
  mapUrl: 'https://maps.google.com/?q=Dry+Docks+Warehouse+Al+Jaddaf+Dubai',
  social: {
    instagram: { handle: '@laad_dubai', url: 'https://instagram.com/laad_dubai' },
  },
  groupSite: 'https://live-arch.com',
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
  `https://wa.me/${siteConfig.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
