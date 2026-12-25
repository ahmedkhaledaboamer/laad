import { MATERIALS, PALETTES, SPACES, STYLES, byId, conceptName, seedOf } from '../data/studio'

/**
 * Apex Aora AI — built-in concept engine.
 *
 * It runs in the browser: it reads the client's brief, recognises the space, style, palette,
 * materials, size and location, and composes a concept from Apex Aora's design vocabulary.
 * The Design Studio uses it, and the AI page falls back to it whenever Claude is not
 * available (see conceptClient.js).
 */

// Most specific first: "a home cinema in my villa" is a cinema project, not a villa.
// Words match whole words in any language ("table" is not in "comfortable"); a final * matches the start of a word.
const SPACE_WORDS = {
  cinema: ['cinema', 'theater', 'theatre', 'movie', 'screening', 'media room', 'سينما', 'مسرح منزلي'],
  auditorium: ['auditorium', 'concert', 'stage', 'school hall', 'performance hall', 'conference hall', 'concert hall', 'theatre hall', 'قاعة', 'قاعات', 'اوديتوريوم', 'مسرح'],
  spa: ['spa', 'sauna', 'steam room', 'wellness', 'jacuzzi', 'hammam', 'gym', 'سبا', 'ساونا', 'جاكوزي', 'حمام مغربي', 'جيم', 'نادي صحي'],
  majlis: ['majlis', 'lounge', 'reception', 'guest room', 'diwan', 'مجلس', 'مجالس', 'ديوان', 'ديوانية', 'ريسبشن', 'صالون'],
  furniture: ['furniture', 'sofa', 'chair', 'table', 'wardrobe', 'recliner', 'lounger', 'bed frame', 'cabinet', 'joinery', 'اثاث', 'كنبة', 'كنب', 'كرسي', 'كراسي', 'طاولة', 'ترابيزة', 'دولاب', 'خزانة'],
  office: ['office', 'workplace', 'commercial', 'retail', 'shop', 'store', 'restaurant', 'cafe', 'café', 'hotel', 'tower', 'مكتب', 'مكاتب', 'شركة', 'محل', 'متجر', 'مطعم', 'كافيه', 'مقهى', 'فندق', 'برج'],
  residence: ['apartment', 'flat', 'penthouse', 'living room', 'bedroom', 'kitchen', 'interior', 'dining room', 'شقة', 'شقق', 'بنتهاوس', 'غرفة نوم', 'غرفة معيشة', 'اوضة نوم', 'ليفنج', 'مطبخ', 'صالة', 'ديكور'],
  villa: ['villa', 'house', 'mansion', 'palace', 'facade', 'façade', 'exterior', 'architecture', 'building', 'home', 'فيلا', 'فلل', 'فيلل', 'بيت', 'منزل', 'قصر', 'واجهة', 'مبنى'],
}
// A piece of furniture inside a room is not a furniture project: rooms win over pieces.
const ROOMS_OVER_FURNITURE = ['office', 'residence', 'villa']
const STYLE_WORDS = {
  arabic: ['arabic', 'arabian', 'emirati', 'islamic', 'mashrabiya', 'traditional', 'heritage', 'moroccan', 'andalusian', 'عربي', 'اماراتي', 'اسلامي', 'مشربية', 'تراثي', 'مغربي', 'اندلسي', 'تقليدي'],
  italian: ['italian', 'luxury', 'luxurious', 'luxe', 'classic', 'elegant', 'opulent', 'royal', 'neoclassical', 'ايطالي', 'فاخر', 'فخم', 'كلاسيك', 'كلاسيكي', 'راقي', 'ملكي', 'نيوكلاسيك'],
  futurist: ['futur*', 'smart', 'tech', 'high-tech', 'innovative', 'curved', 'curves', 'sci-fi', 'parametric', 'led', 'space-age', 'مستقبلي', 'ذكي', 'مبتكر', 'منحنيات'],
  organic: ['natural', 'warm', 'cozy', 'cosy', 'organic', 'earthy', 'japandi', 'boho', 'rustic', 'calm', 'طبيعي', 'دافي', 'دافئ', 'هادي', 'هادئ', 'مريح', 'ريفي', 'بوهو'],
  minimal: ['minimal*', 'simple', 'clean', 'monochrome', 'black and white', 'scandinavian', 'modern', 'contemporary', 'مودرن', 'حديث', 'عصري', 'بسيط', 'مينيمال', 'سيمبل'],
}
const PALETTE_WORDS = {
  sand: ['gold', 'golden', 'bronze', 'brass', 'sand', 'desert', 'champagne', 'caramel', 'ذهبي', 'دهبي', 'برونز', 'برونزي', 'نحاسي', 'رملي', 'كراميل'],
  midnight: ['blue', 'navy', 'night', 'starry', 'stars', 'midnight', 'dark', 'ازرق', 'كحلي', 'نجوم', 'غامق', 'داكن'],
  olive: ['green', 'olive', 'garden', 'plants', 'botanical', 'forest', 'اخضر', 'زيتي', 'زيتوني', 'حديقة', 'جنينة', 'نباتات', 'زرع'],
  stone: ['beige', 'cream', 'neutral', 'ivory', 'taupe', 'بيج', 'كريمي', 'اوف وايت', 'محايد'],
  mono: ['black', 'white', 'monochrome', 'grey', 'gray', 'charcoal', 'ابيض', 'اسود', 'رمادي'],
}
const MATERIAL_WORDS = {
  'Calacatta Marble': ['marble', 'رخام'], Travertine: ['travertine', 'ترافرتين'], 'Smoked Oak': ['oak', 'wood', 'wooden', 'timber', 'خشب', 'خشبي', 'بلوط'], Walnut: ['walnut', 'جوز'],
  'Brushed Bronze': ['bronze', 'brass', 'gold', 'برونز', 'نحاس', 'ذهبي', 'دهبي'], Microcement: ['concrete', 'microcement', 'cement', 'خرسانة', 'اسمنت', 'ميكروسمنت'], 'Fluted Glass': ['glass', 'زجاج', 'ازاز'],
  'Natural Linen': ['linen', 'كتان'], Bouclé: ['boucle', 'bouclé', 'بوكليه'], Limestone: ['limestone', 'stone', 'حجر'], 'Acoustic Fabric': ['acoustic', 'soundproof*', 'عزل صوت', 'عازل للصوت'],
  'Black Steel': ['steel', 'metal', 'iron', 'حديد', 'معدن', 'ستيل'],
}
const PLACES = {
  'Palm Jumeirah': ['palm jumeirah', 'the palm', 'نخلة جميرا', 'النخلة'], 'Emirates Hills': ['emirates hills', 'تلال الامارات'], Downtown: ['downtown', 'داون تاون', 'وسط المدينة'],
  'Dubai Hills': ['dubai hills', 'دبي هيلز'], 'Al Barari': ['al barari', 'البراري'], Jumeirah: ['jumeirah', 'جميرا'], Marina: ['marina', 'مارينا'], 'Business Bay': ['business bay', 'بزنس باي', 'الخليج التجاري'],
  'Abu Dhabi': ['abu dhabi', 'ابوظبي', 'ابو ظبي'], Sharjah: ['sharjah', 'شارقة'], Saadiyat: ['saadiyat', 'السعديات'], Riyadh: ['riyadh', 'رياض'], Doha: ['doha', 'دوحة'], Muscat: ['muscat', 'مسقط'], Dubai: ['dubai', 'دبي'],
}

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

/** Typical zones for each space, as a share of the area. */
const ZONES = {
  villa: [['Entrance', 6, 'social'], ['Majlis', 12, 'social'], ['Living & dining', 22, 'social'], ['Kitchen', 9, 'service'], ['Bedroom suites', 30, 'private'], ['Pool & terrace', 21, 'outdoor']],
  residence: [['Entrance', 6, 'social'], ['Living & dining', 34, 'social'], ['Kitchen', 12, 'service'], ['Main suite', 22, 'private'], ['Bedrooms', 18, 'private'], ['Balcony', 8, 'outdoor']],
  majlis: [['Arrival', 12, 'social'], ['Main seating', 46, 'social'], ['Coffee corner', 10, 'service'], ['Dining', 18, 'social'], ['Shaded terrace', 14, 'outdoor']],
  cinema: [['Screen wall', 12, 'service'], ['Tiered seating', 52, 'social'], ['Lounge bar', 20, 'social'], ['Equipment', 6, 'service'], ['Sound lobby', 10, 'service']],
  auditorium: [['Foyer', 20, 'social'], ['Seating', 44, 'social'], ['Stage', 16, 'social'], ['Backstage', 13, 'private'], ['Control room', 7, 'service']],
  spa: [['Reception', 10, 'social'], ['Changing', 14, 'private'], ['Warm pool', 28, 'social'], ['Sauna & steam', 16, 'private'], ['Treatment', 16, 'private'], ['Rest lounge', 16, 'social']],
  office: [['Reception', 12, 'social'], ['Open studio', 38, 'social'], ['Focus rooms', 16, 'private'], ['Meeting', 16, 'private'], ['Pantry', 9, 'service'], ['Terrace', 9, 'outdoor']],
}

const ARABIC = '\u0621-\u064a'

/** Lower case, Latin digits, and one spelling for Arabic letters that are often swapped. */
function normalise(text) {
  return text
    .toLowerCase()
    .replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x660)
    .replace(/[\u064b-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/’/g, "'")
}

const patterns = new Map()
function pattern(word) {
  if (!patterns.has(word)) {
    const stem = word.endsWith('*')
    const w = normalise(stem ? word.slice(0, -1) : word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    patterns.set(
      word,
      /[\u0621-\u064a]/.test(w)
        ? // Attached و / ب / ل / ال before the word, and common endings after it.
          new RegExp(`(?<![${ARABIC}])[وف]?[بلك]?(?:ال|ل)?${w.replace(/ /g, ' (?:ال)?')}(?:ه|ات|ين|يه)?(?![${ARABIC}])`)
        : new RegExp(`(?<![\\p{L}\\d])${w}${stem ? '' : '(?:e?s)?(?![\\p{L}\\d])'}`, 'u'),
    )
  }
  return patterns.get(word)
}

const has = (text, words) => words.some((w) => pattern(w).test(text))
const firstMatch = (text, map) => Object.keys(map).find((k) => has(text, map[k]))

/** "no marble or gold", "بدون رخام": up to three words after a refusal, stopping at the next clause. */
const REFUSAL = new RegExp(
  "(?:(?<![\\p{L}])(?:no|not|without|avoid|skip|hate|dislike|don't (?:want|like|use)|do not (?:want|like|use))(?![\\p{L}])" +
    `|(?<![${ARABIC}])(?:بدون|بلاش|من غير|مش عايز|مش عاوز|مش بحب|لا اريد|لا احب|ما ابي|ما ابغي|ما احب)(?![${ARABIC}]))` +
    "((?:\\s+(?!(?:but|and|with|please|just|only|in|for|و?لكن|بس|مع|في)(?![\\p{L}]))[\\p{L}'-]+){1,4})",
  'gu',
)

/** Read a free-text brief (English or Arabic) and merge it into what we already know. */
export function parseBrief(text, prev = {}) {
  const all = normalise(text)
  let refused = ''
  const t = all.replace(REFUSAL, (_, words) => {
    refused += ` ${words}`
    return ' '
  })
  const brief = { ...prev, materials: [...(prev.materials ?? [])], avoid: [...(prev.avoid ?? [])] }

  let space = firstMatch(t, SPACE_WORDS)
  if (space === 'furniture') space = ROOMS_OVER_FURNITURE.find((k) => has(t, SPACE_WORDS[k])) ?? space
  brief.space = space ?? brief.space
  brief.style = firstMatch(t, STYLE_WORDS) ?? brief.style
  brief.palette = firstMatch(t, PALETTE_WORDS) ?? brief.palette

  for (const [m, words] of Object.entries(MATERIAL_WORDS)) {
    if (has(refused, words)) {
      brief.materials = brief.materials.filter((x) => x !== m)
      if (!brief.avoid.includes(m)) brief.avoid.push(m)
    } else if (has(t, words)) {
      brief.avoid = brief.avoid.filter((x) => x !== m)
      if (!brief.materials.includes(m)) brief.materials.push(m)
    }
  }
  brief.materials = brief.materials.slice(0, 5)

  const area = t.match(/(\d[\d,.]*)\s*(sqm|sq\.?\s?m|m2|m²|square met(?:er|re)s?|sq\.?\s?ft|sqft|square feet|متر|م2|م²|م(?![\u0621-\u064a])|قدم)/)
  if (area) {
    const n = parseFloat(area[1].replace(/,/g, ''))
    brief.area = /ft|feet|قدم/.test(area[2]) ? Math.round(n * 0.0929) : Math.round(n)
  }
  const rooms = t.match(/(\d+)\s*(?:-|\s)?(bed(?:room)?s?|br\b|rooms?|غرف|غرفه|اوض)/)
  if (rooms) brief.rooms = parseInt(rooms[1], 10)
  const seats = t.match(/(\d+)\s*(seats?|seater|people|guests|شخص|اشخاص|مقعد|مقاعد|كرسي|ضيف|ضيوف)/)
  if (seats) brief.seats = parseInt(seats[1], 10)

  brief.location = firstMatch(t, PLACES) ?? brief.location
  brief.text = [prev.text, text].filter(Boolean).join(' ')
  return brief
}

/** Turn a brief into a full design concept (the "pitch"). */
export function composeConcept(brief) {
  const space = byId(SPACES, brief.space ?? 'residence')
  const style = byId(STYLES, brief.style ?? 'minimal')
  const palette = byId(PALETTES, brief.palette ?? DEFAULT_PALETTE[style.id])
  const avoid = brief.avoid ?? []
  const defaults = [...DEFAULT_MATERIALS[style.id], 'Smoked Oak', 'Limestone', 'Natural Linen'].filter((m, i, l) => !avoid.includes(m) && l.indexOf(m) === i)
  const materials = brief.materials?.length ? brief.materials : defaults.slice(0, 3)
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
    zones: ZONES[space.id]?.map(([name, share, kind]) => ({ name, share, kind })),
    filter: style.filter,
    headline: `A ${style.label.toLowerCase()} ${space.label.toLowerCase()}${where}${scale}.`,
    narrative: `We imagine ${space.blurb}, expressed through ${style.idea}. The palette moves from ${palette.label.toLowerCase()} tones, grounded in ${materials.slice(0, 3).join(', ').toLowerCase()}, so the space feels considered rather than decorated.`,
    moves,
  }
}

/** The questions a designer would ask next, based on what is still missing. */
export function nextQuestion(brief, lang = 'en') {
  if (lang === 'ar') {
    if (!brief.space) return 'ما المساحة التي نصممها؟ فيلا، شقة، مجلس، سينما منزلية، مكتب…؟'
    if (!brief.style) return 'ما الأجواء الأقرب لك: بسيط أحادي اللون، عربي معاصر، إيطالي فاخر، مستقبلي، أم طبيعي دافئ؟'
    if (!brief.area && !brief.seats) return 'كم تبلغ المساحة تقريبًا بالمتر المربع؟ أو عدد المقاعد إن كانت سينما أو قاعة.'
    if (!brief.location) return 'أين يقع المشروع؟ الموقع يساعدنا في التفكير في المناخ والإطلالات والتراخيص.'
    return 'هل نطوره أكثر؟ أخبرني عن الخامات التي تحبها، أو كيف ستستخدم المساحة، أو ما تفضل تجنبه.'
  }
  if (!brief.space) return 'What kind of space are we designing — a villa, an apartment, a majlis, a home cinema, an office…?'
  if (!brief.style) return 'Which mood fits you best: monochrome minimal, contemporary Arabic, Italian luxe, futurist or warm organic?'
  if (!brief.area && !brief.seats) return 'Roughly how big is the space? An approximate area in m² (or seats, for a cinema or hall) helps me scale the concept.'
  if (!brief.location) return 'Where is the project? Location helps us think about climate, views and approvals.'
  return 'Want to push it further? Tell me about materials you love, how you will use the space, or anything you want to avoid.'
}

/** The built-in answer to one message. */
export function draftConcept(message, prevBrief = {}) {
  const brief = parseBrief(message, prevBrief)
  const concept = composeConcept(brief)
  const lang = /[\u0621-\u064a]/.test(message) ? 'ar' : 'en'
  return { brief, concept, lang, followUp: nextQuestion(brief, lang) }
}

export { MATERIALS }
