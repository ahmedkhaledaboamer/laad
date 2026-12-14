export const siteConfig = {
  name: 'LAAD',
  fullName: 'LAAD – Live Arc Architecture & Design Consultancy',
  descriptor: 'Architecture | Interior | Consultancy',
  tagline: 'Where Vision Meets Design',
  heroLines: ['We Design Spaces.', 'You Live Experiences.'],
  taglines: [
    'Where Vision Meets Design',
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

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Team', href: '#team' },
  { label: 'Group', href: '#group' },
  { label: 'Contact', href: '#contact' },
]

export const waLink = (text = '') =>
  `https://wa.me/${siteConfig.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
