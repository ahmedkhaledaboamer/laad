import { IMG } from './images'

export const groupCompanies = [
  {
    name: 'LAAD',
    discipline: 'Architecture & Design Consultancy',
    description: 'Architects and interior designers under one roof, from concept to handover.',
    items: ['Architecture', 'Interior Design', 'Approvals', 'Project Management'],
    current: true,
    image: IMG.waterfront,
  },
  {
    name: 'Live Arch',
    discipline: 'Luxury Amenities',
    description: 'The amenities that turn a house into a private resort.',
    items: ['Home Cinema', 'Gym', 'Sauna & Steam', 'Jacuzzi', 'Spa', 'Swimming Pools', "Kids' Play Area", 'Smart Home'],
    image: IMG.homeTheater,
  },
  {
    name: 'LA Trading',
    discipline: 'Materials & Supply',
    description: 'The materials behind the finish, sourced and supplied in-house.',
    items: ['Building Materials & Flooring', 'Acoustic Insulation', 'Auditorium Seating', 'Silent Pods'],
    image: IMG.acoustics,
  },
]

/** Only confirmed figures. Add projects / clients / awards once LAAD confirms them. */
export const stats = [
  { value: 15, suffix: '+', label: 'Years of Experience', note: 'Across the UAE and the GCC' },
  { value: 200, suffix: '+', label: 'People in the Group', note: 'LAAD, Live Arch & LA Trading' },
  { value: 16, suffix: '', label: 'Specialist Services', note: 'From master plan to acoustics' },
  { value: 3, suffix: '', label: 'Group Companies', note: 'One partner for every stage' },
]

export const highlights = [
  { title: '15+ Years', text: 'of architecture and interior experience across the UAE and GCC.' },
  { title: 'One Team', text: 'Architects and interior designers in the same studio, no handoffs.' },
  { title: 'Full Compliance', text: 'UAE building codes, permits and paperwork handled by us.' },
  { title: 'One Manager', text: 'A dedicated project manager from first consultation to handover.' },
]
