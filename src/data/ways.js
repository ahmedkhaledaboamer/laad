import { IMG } from './images'

/** The three ways to work with Apex Aora (client brief, section 2). */
export const ways = [
  {
    n: '01',
    key: 'studio',
    title: 'DIY Design Studio',
    kicker: 'Design it yourself',
    description:
      'Describe your space, choose a style, palette and materials, and watch your own concept board build itself. Save it or download it in one click.',
    points: ['Interactive concept builder', 'Live visual preview', 'Download & save your designs'],
    cta: 'Open the Studio',
    href: '/studio',
    image: IMG.interior,
  },
  {
    n: '02',
    key: 'ai',
    title: 'AI Design Consultation',
    kicker: 'Explore with AI',
    description:
      'Tell our AI about your dream in your own words. It reads your brief, proposes a design concept, creative directions and a visual pitch you can refine.',
    points: ['Understands your brief', 'Generates design concepts', 'Visual proposals in seconds'],
    cta: 'Talk to Apex Aora AI',
    href: '/ai',
    image: IMG.waterfront,
    badge: 'Beta',
  },
  {
    n: '03',
    key: 'consult',
    title: 'Premium Human Consultation',
    kicker: 'Work with a designer',
    description:
      'Sit down with an Apex Aora architect or interior designer — at the studio, on a video call or on site — for a personal, professional design service.',
    points: ['One-to-one with a designer', 'Studio, video or site visit', 'First consultation free'],
    cta: 'Book a Designer',
    href: '/consult',
    image: IMG.majlis,
    badge: 'Premium',
  },
]
