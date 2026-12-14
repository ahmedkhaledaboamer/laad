import { Building2, Sofa, ClipboardCheck, AudioLines } from 'lucide-react'
import { IMG } from './images'

/** The 16 services from LAAD's official poster, grouped into four disciplines. */
export const services = [
  {
    n: '01',
    title: 'Architecture',
    icon: Building2,
    image: IMG.tower,
    summary: 'Villas, residences and commercial buildings, planned from the master plan down to the last drawing.',
    items: [
      'Architectural Design & Planning',
      'Villa & Residential Design',
      'Commercial & Office Design',
      'Concept & Schematic Design',
      '2D Drawings & 3D Visualization',
      'Landscape Design',
      'Master Planning',
    ],
  },
  {
    n: '02',
    title: 'Interior',
    icon: Sofa,
    image: IMG.interior,
    summary: 'Interiors with an Italian sensibility for detail and material, delivered turnkey.',
    items: [
      'Interior Design & Space Planning',
      'Material Selection & Specifications',
      'Renovation, Refurbishment & Fit-Out / Turnkey',
      'BOQ & Cost Estimation',
    ],
  },
  {
    n: '03',
    title: 'Approvals & Management',
    icon: ClipboardCheck,
    image: IMG.sketch,
    summary: 'UAE code compliance, permits and paperwork handled for you, with one dedicated project manager.',
    items: [
      'Authority Approvals (Dubai Municipality, Dubai Civil Defence)',
      'MEP & Structural Coordination',
      'Project Management & Site Supervision',
    ],
  },
  {
    n: '04',
    title: 'Specialized',
    icon: AudioLines,
    image: IMG.auditorium,
    summary: 'Acoustics, auditoriums, theatres and hospitality spaces that sound and feel right.',
    items: ['Acoustic Consultancy, Auditorium & Theatre Design', 'Hospitality & Restaurant Design'],
  },
]

export const serviceCount = services.reduce((n, s) => n + s.items.length, 0)
