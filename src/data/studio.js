import { IMG } from './images.js'

/**
 * The building blocks shared by the DIY Design Studio, the AI consultation
 * and the Concept Explorer, so a concept can move between them.
 */
export const SPACES = [
  { id: 'villa', label: 'Luxury Villa', ar: 'فيلا فاخرة', images: [IMG.waterfront, IMG.glassVilla], noun: ['Residence', 'Villa', 'House'], blurb: 'architecture shaped around light, water and privacy' },
  { id: 'residence', label: 'Private Residence', ar: 'سكن خاص', images: [IMG.interior, IMG.livingOak], noun: ['Living', 'Apartment', 'Residence'], blurb: 'interiors for everyday living, tailored to how you move through a home' },
  { id: 'majlis', label: 'Majlis & Lounge', ar: 'مجلس وصالة', images: [IMG.majlis, IMG.villaTerrace], noun: ['Majlis', 'Lounge', 'Salon'], blurb: 'a place to gather, host and be generous with space' },
  { id: 'cinema', label: 'Home Cinema', ar: 'سينما منزلية', images: [IMG.homeTheater, IMG.acousticCinema], noun: ['Cinema', 'Screening Room', 'Theatre'], blurb: 'a private screening room where acoustics and comfort come first' },
  { id: 'auditorium', label: 'Auditorium', ar: 'قاعة عروض', images: [IMG.auditoriumRender, IMG.auditoriumSketch], noun: ['Auditorium', 'Hall', 'Stage'], blurb: 'a hall that sounds as good as it looks, for every seat' },
  { id: 'spa', label: 'Spa & Wellness', ar: 'سبا واسترخاء', images: [IMG.homeSpa, IMG.spaLoungers], noun: ['Spa', 'Retreat', 'Sanctuary'], blurb: 'a calm, warm retreat for rest and ritual' },
  { id: 'office', label: 'Office & Commercial', ar: 'مكاتب وتجاري', images: [IMG.tower, IMG.sketch], noun: ['Workplace', 'Tower', 'Studio'], blurb: 'workplaces that give a brand presence and people room to think' },
  { id: 'furniture', label: 'Custom Furniture', ar: 'أثاث مخصص', images: [IMG.cinemaSeating, IMG.spaSuite], noun: ['Collection', 'Piece', 'Series'], blurb: 'one-off pieces drawn, detailed and made for one space' },
]

export const STYLES = [
  { id: 'minimal', label: 'Monochrome Minimal', ar: 'بسيط أحادي اللون', adjective: ['Quiet', 'Pure', 'Still'], filter: 'grayscale(1) contrast(1.05)', idea: 'pared-back volumes, hidden storage and a strict black-and-white material palette' },
  { id: 'arabic', label: 'Contemporary Arabic', ar: 'عربي معاصر', adjective: ['Mashrabiya', 'Desert', 'Courtyard'], filter: 'sepia(0.25) saturate(0.95)', idea: 'filtered light through patterned screens, courtyards and generous hosting spaces' },
  { id: 'italian', label: 'Italian Luxe', ar: 'إيطالي فاخر', adjective: ['Marble', 'Milano', 'Velvet'], filter: 'saturate(1.05) contrast(1.05)', idea: 'book-matched marble, fine metal detailing and tailored, upholstered furniture' },
  { id: 'futurist', label: 'Futurist', ar: 'مستقبلي', adjective: ['Floating', 'Lumen', 'Orbit'], filter: 'grayscale(0.55) contrast(1.2) brightness(0.92)', idea: 'sculpted curves, integrated light lines and seamless, technology-led surfaces' },
  { id: 'organic', label: 'Warm Organic', ar: 'طبيعي دافئ', adjective: ['Oak', 'Dune', 'Linen'], filter: 'sepia(0.3) saturate(0.85)', idea: 'natural timber, textured plaster and soft, tactile fabrics' },
]

export const PALETTES = [
  { id: 'mono', label: 'Monochrome', colors: ['#0b0b0b', '#3a3a3a', '#8e8e8e', '#d9d9d6', '#ffffff'] },
  { id: 'stone', label: 'Warm Stone', colors: ['#2b2723', '#6e655b', '#b5a998', '#e3dbcf', '#f7f4ef'] },
  { id: 'sand', label: 'Sand & Bronze', colors: ['#3b2a1c', '#8a6239', '#c49a6c', '#e8d3b5', '#faf5ec'] },
  { id: 'midnight', label: 'Midnight', colors: ['#05070d', '#141b2d', '#2e3a59', '#8792b0', '#e6e9f2'] },
  { id: 'olive', label: 'Olive & Oak', colors: ['#24261c', '#4f5636', '#8c8a5e', '#c9b994', '#f1ece0'] },
]

export const MATERIALS = [
  'Calacatta Marble', 'Travertine', 'Smoked Oak', 'Walnut', 'Brushed Bronze', 'Microcement',
  'Fluted Glass', 'Natural Linen', 'Bouclé', 'Limestone', 'Acoustic Fabric', 'Black Steel',
]

export const byId = (list, id) => list.find((x) => x.id === id) ?? list[0]

/** Small deterministic hash so the same choices always give the same concept name / number. */
export function seedOf(...parts) {
  let h = 7
  for (const ch of parts.join('|')) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h
}

export function conceptName(spaceId, styleId) {
  const s = byId(SPACES, spaceId)
  const st = byId(STYLES, styleId)
  const h = seedOf(spaceId, styleId)
  return `The ${st.adjective[h % st.adjective.length]} ${s.noun[(h >>> 3) % s.noun.length]}`
}
