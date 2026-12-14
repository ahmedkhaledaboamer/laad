import { IMG } from './images'

/**
 * Design concepts for the Concept Explorer. These are design directions to explore,
 * not completed client projects. Each one carries the Studio settings it opens with.
 */
export const CATEGORIES = ['Featured', 'Architecture', 'Interiors', 'Luxury Living', 'Home Cinema', 'Auditorium', 'Custom Furniture', 'Innovation']

export const concepts = [
  { title: 'The Floating Residence', category: 'Architecture', space: 'villa', style: 'futurist', palette: 'mono', image: IMG.glassVilla, size: 'wide', featured: true,
    description: 'Stacked glass volumes that seem to hover over a reflecting pool, with terraces on every level.' },
  { title: 'Skyline Courtyard Villa', category: 'Architecture', space: 'villa', style: 'italian', palette: 'stone', image: IMG.waterfront, size: 'wide',
    description: 'Curved white walls wrapped around a lit courtyard pool, framed by the city skyline.' },
  { title: 'Monolith House', category: 'Architecture', space: 'villa', style: 'minimal', palette: 'mono', image: IMG.villa, size: 'square', featured: true,
    description: 'Stone monoliths, timber louvres and a cantilevered roof that turns the entrance into a garden.' },
  { title: 'Quiet Marble Living', category: 'Interiors', space: 'residence', style: 'italian', palette: 'stone', image: IMG.interior, size: 'square', featured: true,
    description: 'Marble floors, mirrored detail and a sculpted screen between living and dining.' },
  { title: 'Oak & Light', category: 'Interiors', space: 'residence', style: 'organic', palette: 'olive', image: IMG.livingOak, size: 'wide',
    description: 'Wide-plank oak, floor-to-ceiling glazing and a living room that opens onto the garden.' },
  { title: 'The Modern Majlis', category: 'Luxury Living', space: 'majlis', style: 'arabic', palette: 'sand', image: IMG.majlis, size: 'wide', featured: true,
    description: 'A contemporary majlis beneath a suspended light sculpture, made for long evenings and big gatherings.' },
  { title: 'Infinity Terrace', category: 'Luxury Living', space: 'villa', style: 'futurist', palette: 'midnight', image: IMG.skylinePool, size: 'tall',
    description: 'A sky terrace where the pool edge disappears into the Dubai skyline.' },
  { title: 'Private Spa Ritual', category: 'Luxury Living', space: 'spa', style: 'organic', palette: 'stone', image: IMG.homeSpa, size: 'wide',
    description: 'Warm stone, soft light and a sunken pool for a spa that lives inside the home.' },
  { title: 'Starlight Cinema', category: 'Home Cinema', space: 'cinema', style: 'futurist', palette: 'midnight', image: IMG.homeTheater, size: 'wide', featured: true,
    description: 'A fibre-optic sky, tiered recliners and acoustics tuned for a reference-grade screening.' },
  { title: 'Acoustic Lounge Cinema', category: 'Home Cinema', space: 'cinema', style: 'minimal', palette: 'mono', image: IMG.acousticCinema, size: 'wide',
    description: 'Sculpted acoustic panels become the decoration in a calm, lounge-style cinema.' },
  { title: 'Auditorium of Light', category: 'Auditorium', space: 'auditorium', style: 'futurist', palette: 'sand', image: IMG.auditoriumRender, size: 'wide', featured: true,
    description: 'Timber ribbons and light lines sweep from the stage over every seat.' },
  { title: 'From Sketch to Stage', category: 'Auditorium', space: 'auditorium', style: 'minimal', palette: 'mono', image: IMG.auditoriumSketch, size: 'wide',
    description: 'The first hand sketch of a performance hall, before acoustics and sightlines are tested.' },
  { title: 'Tailored Recliner Series', category: 'Custom Furniture', space: 'furniture', style: 'italian', palette: 'stone', image: IMG.cinemaSeating, size: 'wide', featured: true,
    description: 'Made-to-measure cinema seating with quilted leather and integrated side tables.' },
  { title: 'Sculpted Lounger', category: 'Custom Furniture', space: 'furniture', style: 'organic', palette: 'mono', image: IMG.spaLoungers, size: 'tall',
    description: 'A single flowing line for a wellness lounger, designed for one room and one view.' },
  { title: 'Sustainable City', category: 'Innovation', space: 'office', style: 'futurist', palette: 'olive', image: IMG.city, size: 'wide', featured: true,
    description: 'A master-plan concept built on green corridors, solar roofs, smart mobility and walkable streets.' },
  { title: 'Living Facade Tower', category: 'Innovation', space: 'office', style: 'organic', palette: 'olive', image: IMG.tower, size: 'tall',
    description: 'An office tower with planted terraces that cool the building and soften the skyline.' },
]

export const conceptsIn = (cat) => (cat === 'Featured' ? concepts.filter((c) => c.featured) : concepts.filter((c) => c.category === cat))
