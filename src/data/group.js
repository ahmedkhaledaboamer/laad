import { IMG } from './images'

/** The three disciplines of the studio, shown as expanding panels. */
export const disciplines = [
  {
    name: 'Architecture',
    discipline: 'Villas, residences & commercial',
    description: 'Buildings planned from the master plan down to the last drawing.',
    items: ['Concept Design', 'Planning', '3D Visualisation', 'Landscape', 'Approvals'],
    image: IMG.waterfront,
  },
  {
    name: 'Interiors',
    discipline: 'Design, materials & fit-out',
    description: 'Rooms, materials and furniture drawn together, then delivered turnkey.',
    items: ['Space Planning', 'Material Selection', 'Custom Furniture', 'Renovation & Fit-Out'],
    image: IMG.livingOak,
  },
  {
    name: 'Experiences',
    discipline: 'Cinemas, auditoriums & spas',
    description: 'Specialised spaces where sound, light and comfort come first.',
    items: ['Home Cinema', 'Auditorium', 'Acoustics', 'Spa & Wellness', 'Hospitality'],
    image: IMG.homeTheater,
  },
]

/** Only confirmed facts. Add years, projects or awards once they are confirmed. */
export const highlights = [
  { title: 'Based in Dubai', text: 'Working on projects across the UAE and the GCC.' },
  { title: 'One Team', text: 'Architects and interior designers in the same studio, no handoffs.' },
  { title: 'Full Compliance', text: 'UAE building codes, permits and paperwork handled by us.' },
  { title: 'One Manager', text: 'A dedicated project manager from first consultation to handover.' },
]
