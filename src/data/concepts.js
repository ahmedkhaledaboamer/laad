import { IMG } from './images'

/**
 * Design concepts for the Concept Explorer. These are design directions to explore,
 * not completed client projects. Each one carries the Studio settings it opens with.
 */
export const CATEGORIES = ['Featured', 'Architecture', 'Interiors', 'Luxury Living', 'Home Cinema', 'Auditorium', 'Custom Furniture', 'Innovation']

export const concepts = [
  { title: 'The Floating Residence', category: 'Architecture', space: 'villa', style: 'futurist', palette: 'mono', image: IMG.glassVilla, size: 'wide', featured: true,
    description: 'Long, low roofs that seem to float over a lit pool, with fire bowls at the water’s edge.' },
  { title: 'White Terrace Villa', category: 'Architecture', space: 'villa', style: 'italian', palette: 'stone', image: IMG.waterfront, size: 'wide',
    description: 'Stepped white volumes, glass balustrades and a pool that runs along the whole house.' },
  { title: 'Monolith House', category: 'Architecture', space: 'villa', style: 'minimal', palette: 'mono', image: IMG.villa, size: 'square', featured: true,
    description: 'Dark volumes, timber cladding and a glazed ground floor wrapped around a mature tree.' },
  { title: 'Quiet Marble Living', category: 'Interiors', space: 'residence', style: 'italian', palette: 'stone', image: IMG.interior, size: 'square', featured: true,
    description: 'Marble, soft curves and a crystal chandelier between living and dining.' },
  { title: 'Timber & Light', category: 'Interiors', space: 'residence', style: 'organic', palette: 'olive', image: IMG.livingOak, size: 'wide',
    description: 'A warm timber wall, a stone fireplace and a living room that slides open to the terrace.' },
  { title: 'The Modern Majlis', category: 'Luxury Living', space: 'majlis', style: 'arabic', palette: 'sand', image: IMG.majlis, size: 'wide', featured: true,
    description: 'Deep, low seating, layered timber and soft light, made for long evenings and big gatherings.' },
  { title: 'Infinity Terrace', category: 'Luxury Living', space: 'villa', style: 'futurist', palette: 'midnight', image: IMG.skylinePool, size: 'tall',
    description: 'A sky terrace where the edge of the pool disappears into the skyline.' },
  { title: 'Private Spa Ritual', category: 'Luxury Living', space: 'spa', style: 'organic', palette: 'stone', image: IMG.homeSpa, size: 'wide',
    description: 'Warm timber, hidden lines of light and a still pool, inside the home.' },
  { title: 'Starlight Cinema', category: 'Home Cinema', space: 'cinema', style: 'futurist', palette: 'midnight', image: IMG.homeTheater, size: 'wide', featured: true,
    description: 'A fibre-optic sky, tiered recliners and acoustics tuned for a reference-grade screening.' },
  { title: 'Acoustic Lounge Cinema', category: 'Home Cinema', space: 'cinema', style: 'minimal', palette: 'mono', image: IMG.acousticCinema, size: 'wide',
    description: 'Fabric-wrapped acoustic walls and soft downlights keep the focus on the screen.' },
  { title: 'Auditorium of Light', category: 'Auditorium', space: 'auditorium', style: 'futurist', palette: 'sand', image: IMG.auditoriumRender, size: 'wide', featured: true,
    description: 'Timber balconies and lines of light wrap every tier of seating.' },
  { title: 'From Sketch to Stage', category: 'Auditorium', space: 'auditorium', style: 'minimal', palette: 'mono', image: IMG.auditoriumSketch, size: 'wide',
    description: 'The drawing of a performance hall, before acoustics and sightlines are tested.' },
  { title: 'Tailored Recliner Series', category: 'Custom Furniture', space: 'furniture', style: 'italian', palette: 'stone', image: IMG.cinemaSeating, size: 'wide', featured: true,
    description: 'Made-to-measure cinema seating with wide armrests and built-in side tables.' },
  { title: 'Poolside Lounger', category: 'Custom Furniture', space: 'furniture', style: 'organic', palette: 'mono', image: IMG.spaLoungers, size: 'tall',
    description: 'A solid timber base and a deep cushion, designed for one room and one view.' },
  { title: 'Sustainable City', category: 'Innovation', space: 'office', style: 'futurist', palette: 'olive', image: IMG.city, size: 'wide', featured: true,
    description: 'Planted terraces on every level bring shade, cooler air and greenery into the city.' },
  { title: 'Living Facade Tower', category: 'Innovation', space: 'office', style: 'organic', palette: 'olive', image: IMG.tower, size: 'tall',
    description: 'An office tower with planted terraces that cool the building and soften the skyline.' },
]

export const conceptsIn = (cat) => (cat === 'Featured' ? concepts.filter((c) => c.featured) : concepts.filter((c) => c.category === cat))
