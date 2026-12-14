import { IMG } from './images'

/**
 * size: 'wide' | 'tall' | 'square' controls the card shape in the horizontal gallery.
 * Images come from live-arch.com. TODO: confirm project names/locations with LAAD.
 */
export const laadProjects = [
  {
    title: 'Sustainable City Concept',
    category: 'Master Planning',
    client: 'Private client',
    description: 'A master plan built around green spaces, solar energy, smart mobility and pedestrian walkways.',
    image: IMG.city,
    alt: 'Aerial view of a green, solar-roofed master plan',
    size: 'wide',
  },
  {
    title: 'Contemporary Villa',
    category: 'Residential · Architecture',
    description: 'Stone, timber louvres and a cantilevered roof framing a private garden entrance.',
    image: IMG.villa,
    alt: 'Modern villa facade with stone cladding and timber louvres',
    size: 'square',
  },
  {
    title: 'Waterfront Residence',
    category: 'Luxury Villa · 3D Visualization',
    description: 'A sculpted villa wrapped around an infinity pool, lit for evenings by the water.',
    image: IMG.waterfront,
    alt: 'Curved luxury villa with an illuminated pool at dusk',
    size: 'wide',
  },
  {
    title: 'Commercial Tower',
    category: 'Commercial & Office',
    description: 'A glass office building softened with vertical gardens on its upper floors.',
    image: IMG.tower,
    alt: 'Glass office tower with green planted terraces',
    size: 'tall',
  },
  {
    title: 'Private Residence Interior',
    category: 'Interior Design',
    description: 'Marble, mirrored detail and a sculpted screen dividing the living and dining spaces.',
    image: IMG.interior,
    alt: 'Luxury living room with marble floor and decorative screen',
    size: 'square',
  },
  {
    title: 'Majlis Lounge',
    category: 'Interior · Hospitality',
    description: 'A contemporary majlis under a suspended sculptural light installation.',
    image: IMG.majlis,
    alt: 'Contemporary majlis lounge with a sculptural chandelier',
    size: 'wide',
  },
]

export const groupProjects = [
  { title: 'ADNOC Al Dana', category: 'Auditorium Revamp', image: IMG.adnoc, alt: 'Renovated ADNOC auditorium with blue seating and timber balconies', size: 'wide' },
  { title: 'Emirates Hills', category: 'Private Home Theatre', image: IMG.emiratesHills, alt: 'Home theatre with tan leather recliners', size: 'wide' },
  { title: 'Binghatti', category: 'WPC Cladding', image: IMG.binghatti, alt: 'Binghatti building entrance with timber-look WPC canopy', size: 'tall' },
  { title: 'GEMS School of Research & Innovation', category: 'Auditorium', image: IMG.gems, alt: 'School auditorium with curved light lines', size: 'wide' },
  { title: 'Al Yasmina British School', category: 'Auditorium · Aldar', image: IMG.alYasmina, alt: 'School auditorium with tiered seating and stage', size: 'tall' },
  { title: 'North Gate British School', category: 'Multipurpose Hall', image: IMG.northGate, alt: 'Multipurpose sports hall with acoustic wall panels', size: 'tall' },
  { title: 'Nikki Beach, Pearl Jumeirah', category: 'WPC Decking', image: IMG.nikkiBeach, alt: 'Beach club walkway with timber WPC decking', size: 'tall' },
]
