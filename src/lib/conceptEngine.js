import { MATERIALS, PALETTES, SPACES, STYLES, byId, conceptName, seedOf } from '../data/studio'

/**
 * LAAD AI — concept engine.
 *
 * Today this runs in the browser: it reads the client's brief, recognises the space, style,
 * palette, materials, size and location, and composes a design concept from LAAD's design
 * vocabulary. It is written so a real language model can replace it later: keep the same
 * input (brief text + previous brief) and output shape, and call your backend from
 * `generateConcept` instead (never put an AI API key in front-end code).
 */

// Most specific first: "a home cinema in my villa" is a cinema project, not a villa.
const SPACE_WORDS = {
  cinema: ['cinema', 'theater', 'theatre', 'movie', 'screening', 'media room'],
  auditorium: ['auditorium', 'concert', 'stage', 'school hall', 'performance', 'conference hall', 'hall'],
  spa: ['spa', 'sauna', 'steam', 'wellness', 'jacuzzi', 'hammam', 'gym'],
  majlis: ['majlis', 'lounge', 'reception', 'guest room', 'diwan'],
  furniture: ['furniture', 'sofa', 'chair', 'table', 'wardrobe', 'recliner', 'lounger', 'bed frame', 'cabinet', 'joinery'],
  office: ['office', 'workplace', 'commercial', 'retail', 'shop', 'store', 'restaurant', 'cafe', 'café', 'hotel', 'tower', 'city'],
  residence: ['apartment', 'flat', 'penthouse', 'living room', 'bedroom', 'kitchen', 'interior', 'dining'],
  villa: ['villa', 'house', 'mansion', 'palace', 'facade', 'façade', 'exterior', 'architecture', 'building', 'home design'],
}
const STYLE_WORDS = {
  minimal: ['minimal', 'simple', 'clean', 'monochrome', 'black and white', 'scandinavian', 'modern'],
  arabic: ['arabic', 'arabian', 'emirati', 'islamic', 'mashrabiya', 'traditional', 'heritage', 'moroccan', 'andalusian'],
  italian: ['italian', 'luxury', 'luxurious', 'classic', 'elegant', 'opulent', 'royal', 'marble', 'neoclassical'],
  futurist: ['futur', 'smart', 'tech', 'innovative', 'curved', 'curves', 'sci-fi', 'parametric', 'led', 'space-age'],
  organic: ['natural', 'warm', 'wood', 'cozy', 'cosy', 'organic', 'earthy', 'japandi', 'boho', 'rustic', 'calm'],
}
const PALETTE_WORDS = {
  mono: ['black', 'white', 'monochrome', 'grey', 'gray', 'charcoal'],
  stone: ['beige', 'cream', 'stone', 'neutral', 'ivory', 'taupe'],
  sand: ['gold', 'bronze', 'brass', 'sand', 'desert', 'champagne', 'caramel'],
  midnight: ['blue', 'navy', 'night', 'starry', 'stars', 'midnight', 'dark'],
  olive: ['green', 'olive', 'garden', 'plants', 'botanical', 'forest'],
}
const MATERIAL_WORDS = {
  'Calacatta Marble': ['marble'], Travertine: ['travertine'], 'Smoked Oak': ['oak', 'wood', 'timber'], Walnut: ['walnut'],
  'Brushed Bronze': ['bronze', 'brass', 'gold'], Microcement: ['concrete', 'microcement', 'cement'], 'Fluted Glass': ['glass'],
  'Natural Linen': ['linen'], Bouclé: ['boucle', 'bouclé'], Limestone: ['limestone', 'stone'], 'Acoustic Fabric': ['acoustic', 'soundproof'],
  'Black Steel': ['steel', 'metal', 'iron'],
}
const PLACES = ['Palm Jumeirah', 'Emirates Hills', 'Downtown', 'Dubai Hills', 'Al Barari', 'Jumeirah', 'Marina', 'Business Bay', 'Abu Dhabi', 'Sharjah', 'Saadiyat', 'Riyadh', 'Doha', 'Muscat', 'Dubai']

const DEFAULT_MATERIALS = {
  minimal: ['Microcement', 'Black Steel', 'Fluted Glass'],
  arabic: ['Limestone', 'Brushed Bronze', 'Natural Linen'],
  italian: ['Calacatta Marble', 'Brushed Bronze', 'Walnut'],
  futurist: ['Microcement', 'Fluted Glass', 'Black Steel'],
  organic: ['Smoked Oak', 'Travertine', 'Natural Linen'],
}
const DEFAULT_PALETTE = { minimal: 'mono', arabic: 'sand', italian: 'stone', futurist: 'midnight', organic: 'olive' }

const MOVES = {
  villa: ['Orient every main room toward the best view and the evening breeze', 'Pull the pool into the architecture so water reflects the facade at night', 'Use deep overhangs and screens to keep glazing shaded through summer', 'Give the arrival a moment: a framed garden walk to a double-height entrance', 'Stack private terraces so every level has its own outdoor room'],
  residence: ['Open living, dining and kitchen into one flowing volume with zones, not walls', 'Hide storage in full-height joinery so surfaces stay calm', 'Layer lighting — ambient, task and accent — on separate scenes', 'Frame the main view with a single, oversized opening', 'Design the bedroom as a suite: dressing, bath and rest in sequence'],
  majlis: ['Plan seating for conversation circles, not rows', 'Mark the space with a statement ceiling or light sculpture', 'Separate guest and family flows with a discreet service route', 'Use rich, tactile fabrics and low, generous seating', 'Open the majlis onto a shaded terrace for cooler evenings'],
  cinema: ['Tune acoustics first: room ratios, bass control and diffusion', 'Tier the seating so every eye line clears the row in front', 'Hide speakers and equipment behind acoustically transparent fabric', 'Add a starlit or light-line ceiling that dims with the film', 'Design a lounge bar at the back for intermissions'],
  auditorium: ['Shape the hall for natural sound reflection to every seat', 'Check sightlines from the last row before finalising the rake', 'Integrate stage lighting and acoustic clouds into the ceiling design', 'Choose seating that balances comfort, acoustics and durability', 'Plan the foyer as a gathering space, not just a corridor'],
  spa: ['Sequence the space: warm, hot, cool and rest', 'Use stone and timber that age well with heat and water', 'Keep lighting low and indirect, at eye level and below', 'Hide technical rooms behind a seamless wall of joinery', 'Bring daylight in from above through a private skylight'],
  office: ['Give the brand a clear arrival: reception as a statement', 'Mix focus rooms, open studios and quiet acoustic pods', 'Bring planting and daylight deep into the floor plate', 'Design flexible furniture so teams can rearrange themselves', 'Use the facade to cut solar gain while keeping the views'],
  furniture: ['Start from the body: measure how the piece will actually be used', 'Detail joints and edges so the craftsmanship shows', 'Combine one hero material with one quiet support material', 'Integrate light, power or storage invisibly', 'Prototype at full scale before final production'],
}

const has = (text, words) => words.some((w) => text.includes(w))
const firstMatch = (text, map) => Object.keys(map).find((k) => has(text, map[k]))

/** Read a free-text brief and merge it into what we already know. */
export function parseBrief(text, prev = {}) {
  const t = ` ${text.toLowerCase()} `
  const brief = { ...prev, materials: [...(prev.materials ?? [])] }

  brief.space = firstMatch(t, SPACE_WORDS) ?? brief.space
  brief.style = firstMatch(t, STYLE_WORDS) ?? brief.style
  brief.palette = firstMatch(t, PALETTE_WORDS) ?? brief.palette

  for (const [m, words] of Object.entries(MATERIAL_WORDS)) {
    if (has(t, words) && !brief.materials.includes(m)) brief.materials.push(m)
  }
  brief.materials = brief.materials.slice(0, 5)

  const area = t.match(/(\d[\d,.]*)\s*(sqm|sq\.?\s?m|m2|m²|square met(?:er|re)s?|sq\.?\s?ft|sqft|square feet)/)
  if (area) {
    const n = parseFloat(area[1].replace(/,/g, ''))
    brief.area = /ft|feet/.test(area[2]) ? Math.round(n * 0.0929) : Math.round(n)
  }
  const rooms = t.match(/(\d+)\s*(?:-|\s)?(bed(?:room)?s?|br\b|rooms?)/)
  if (rooms) brief.rooms = parseInt(rooms[1], 10)
  const seats = t.match(/(\d+)\s*(seats?|seater|people|guests)/)
  if (seats) brief.seats = parseInt(seats[1], 10)

  const place = PLACES.find((p) => t.includes(p.toLowerCase()))
  if (place) brief.location = place

  brief.text = [prev.text, text].filter(Boolean).join(' ')
  return brief
}

/** Turn a brief into a full design concept (the "pitch"). */
export function composeConcept(brief) {
  const space = byId(SPACES, brief.space ?? 'residence')
  const style = byId(STYLES, brief.style ?? 'minimal')
  const palette = byId(PALETTES, brief.palette ?? DEFAULT_PALETTE[style.id])
  const materials = brief.materials?.length ? brief.materials : DEFAULT_MATERIALS[style.id]
  const seed = seedOf(space.id, style.id, palette.id, brief.text ?? '')
  const moves = [...MOVES[space.id]].sort((a, b) => seedOf(seed, a) - seedOf(seed, b)).slice(0, 4)
  const where = brief.location ? ` in ${brief.location}` : ''
  const scale = brief.area ? ` of around ${brief.area.toLocaleString()} m²` : ''

  return {
    name: conceptName(space.id, style.id),
    number: String((seed % 900) + 100),
    space: space.id,
    style: style.id,
    palette: palette.id,
    materials,
    images: space.images,
    filter: style.filter,
    headline: `A ${style.label.toLowerCase()} ${space.label.toLowerCase()}${where}${scale}.`,
    narrative: `We imagine ${space.blurb}, expressed through ${style.idea}. The palette moves from ${palette.label.toLowerCase()} tones, grounded in ${materials.slice(0, 3).join(', ').toLowerCase()}, so the space feels considered rather than decorated.`,
    moves,
  }
}

/** The questions a designer would ask next, based on what is still missing. */
export function nextQuestion(brief) {
  if (!brief.space) return 'What kind of space are we designing — a villa, an apartment, a majlis, a home cinema, an office…?'
  if (!brief.style) return 'Which mood fits you best: monochrome minimal, contemporary Arabic, Italian luxe, futurist or warm organic?'
  if (!brief.area && !brief.seats) return 'Roughly how big is the space? An approximate area in m² (or seats, for a cinema or hall) helps me scale the concept.'
  if (!brief.location) return 'Where is the project? Location helps us think about climate, views and approvals.'
  return 'Want to push it further? Tell me about materials you love, how you will use the space, or anything you want to avoid.'
}

/**
 * Main entry point used by the AI page. Async on purpose: swap the body for a call to
 * your backend (e.g. POST /api/concept with { message, brief }) when a live model is connected.
 */
export async function generateConcept(message, prevBrief = {}) {
  const brief = parseBrief(message, prevBrief)
  const concept = composeConcept(brief)
  return { brief, concept, followUp: nextQuestion(brief) }
}

export { MATERIALS }
