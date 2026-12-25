import Anthropic from '@anthropic-ai/sdk'
import { IMAGE_LIBRARY } from '../src/data/imageLibrary.js'
import { MATERIALS, PALETTES, SPACES, STYLES } from '../src/data/studio.js'

/**
 * POST /api/concept: sends the visitor's brief to Claude and returns a design concept.
 * Runs on the server only. Needs ANTHROPIC_API_KEY; CLAUDE_MODEL is optional.
 * When it cannot answer it returns an error code and the page uses the built-in engine instead.
 */
const DEFAULT_MODEL = 'claude-opus-5-6'
const MAX_TEXT = 2000
const MAX_TURNS = 16
const MAX_IMAGE = 3_000_000 // base64 characters
const MAX_BODY = 4_000_000

const ids = (list) => list.map((x) => x.id)
const imageKeys = Object.keys(IMAGE_LIBRARY)
const ZONE_KINDS = ['social', 'private', 'service', 'outdoor']

/* ---------- What Claude must return ---------- */
const str = (description) => ({ type: 'string', description })
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false })
const list = (items, description) => ({ type: 'array', items, description })
const orNull = (schema) => ({ anyOf: [schema, { type: 'null' }] })

const SCHEMA = obj({
  reply: str('One to three sentences to the client about what you designed or changed, or the answer to their question.'),
  follow_up: str('One short question that would improve the design most. Empty string if none is needed.'),
  brief: obj({
    space: orNull({ type: 'string', enum: ids(SPACES) }),
    style: orNull({ type: 'string', enum: ids(STYLES) }),
    location: orNull({ type: 'string' }),
    area_m2: orNull({ type: 'number' }),
    rooms: orNull({ type: 'integer' }),
    seats: orNull({ type: 'integer' }),
    materials_wanted: list({ type: 'string' }, 'Materials the client asked for.'),
    avoid: list({ type: 'string' }, 'Anything the client refused.'),
  }),
  concept: orNull(
    obj({
      name: str('Evocative project name, two to four words.'),
      space: { type: 'string', enum: ids(SPACES) },
      style: { type: 'string', enum: ids(STYLES) },
      headline: str('One sentence that sums up the design.'),
      narrative: str('Three to five sentences: atmosphere, light, layout and how it answers this brief.'),
      moves: list({ type: 'string' }, 'Four or five specific design decisions for this brief.'),
      palette_name: str('Short palette name.'),
      palette_base: { type: 'string', enum: ids(PALETTES), description: 'The closest standard palette.' },
      colors: list(obj({ hex: str('#rrggbb'), use: str('Where it is used, one to four words.') }), 'Exactly five colours, dark to light.'),
      materials: list(obj({ name: str('Material.'), use: str('Where it is used, a few words.') }), 'Three to five materials.'),
      zones: list(
        obj({ name: str('Room or zone, one to three words.'), share: { type: 'number', description: 'Percent of the total area.' }, kind: { type: 'string', enum: ZONE_KINDS } }),
        'Four to nine zones in the order a visitor meets them. Shares add up to 100.',
      ),
      images: list({ type: 'string', enum: imageKeys }, 'Two or three mood photos closest to the design, best first.'),
    }),
  ),
})

const options = (items) => items.map((x) => `- ${x.id}: ${x.label}`).join('\n')

const SYSTEM = `You are Apex Aora AI, the design assistant on the website of Apex Aora, an architecture and interior design studio in Dubai. Clients describe a space in their own words, and sometimes attach a photo or sketch. You turn that into a first design concept that the page shows as a visual board: mood photos, colours, materials and a diagram of the zones.

How to work
- Reply in the client's language, and write every free-text field in it too. If they write in an Arabic dialect, use clear, simple Arabic. Keep codes such as space, style, image keys and hex values exactly as listed.
- Design from the first message, even a short one: make sensible assumptions, say the main one in the reply, and ask for the most useful missing detail in follow_up.
- When a current design is given, change what the client asked for and keep the rest, including the name.
- Be specific to this brief: sizes, light, circulation, climate, privacy and how people will use the space. Avoid lines that would fit any project.
- Respect everything the client refused.
- If an image is attached, say briefly what you see in it that matters and use it in the design.
- In brief, record only what the client actually said or showed, across the whole conversation. Use null for anything unknown.
- Set concept to null only when there is nothing to design or change, such as a greeting or a general question. Politely steer unrelated requests back to design.
- This is a first idea. Never promise prices, timelines, permits, structural safety or approvals: a designer from the studio handles those in a consultation.
- The mood photos are stock pictures, not the client's design. Do not describe them as renders of it.

Spaces
${options(SPACES)}

Styles
${options(STYLES)}

Standard palettes
${options(PALETTES)}

Studio material library (use these exact English names when one fits; other materials are welcome): ${MATERIALS.join(', ')}

Mood photos
${Object.entries(IMAGE_LIBRARY).map(([k, v]) => `- ${k}: ${v}`).join('\n')}`

/* ---------- Limits ---------- */
// Per server instance, so this slows abuse down. The hard stop is the spend limit in the Claude Console.
const LIMITS = [
  [10 * 60_000, 12],
  [24 * 3600_000, 40],
]
const visits = new Map()
function overLimit(ip) {
  const now = Date.now()
  const day = LIMITS[1][0]
  if (visits.size > 5000) for (const [k, v] of visits) if (now - v.at(-1) > day) visits.delete(k)
  const times = (visits.get(ip) ?? []).filter((t) => now - t < day)
  if (LIMITS.some(([span, max]) => times.filter((t) => now - t < span).length >= max)) return true
  visits.set(ip, [...times, now])
  return false
}

const json = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

function sameSite(request) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

/* ---------- Request and reply ---------- */
const cut = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '')

/** Check what the browser sent and turn it into Claude messages. Returns null if it is not usable. */
export function buildMessages(body) {
  const text = cut(body?.message, MAX_TEXT)
  let image = null
  if (body?.image) {
    const m = typeof body.image === 'string' && body.image.length <= MAX_IMAGE && body.image.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+=*)$/)
    if (!m) return null
    image = { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } }
  }
  if (!text && !image) return null

  const history = (Array.isArray(body.history) ? body.history : [])
    .slice(-MAX_TURNS)
    .map((t) => ({ role: t?.role === 'assistant' ? 'assistant' : 'user', content: cut(t?.text, MAX_TEXT) }))
    .filter((t) => t.content)
  while (history[0]?.role === 'assistant') history.shift()

  const content = []
  if (image) content.push(image)
  const design = body.design && typeof body.design === 'object' ? JSON.stringify(body.design).slice(0, 8000) : ''
  if (design) content.push({ type: 'text', text: `<current_design>\n${design}\n</current_design>` })
  content.push({ type: 'text', text: text || 'Please use this image as the starting point.' })
  return [...history, { role: 'user', content }]
}

const texts = (v, max, n = 300) => (Array.isArray(v) ? v : []).map((x) => cut(x, n)).filter(Boolean).slice(0, max)
const amount = (v, max) => (typeof v === 'number' && v > 0 && v <= max ? Math.round(v) : undefined)

/** The schema fixes the shape, not the lengths or ranges, so tidy those before they reach the page. */
export function tidy(out) {
  const b = out.brief
  const brief = {
    space: b.space ?? undefined,
    style: b.style ?? undefined,
    location: cut(b.location, 60) || undefined,
    area: amount(b.area_m2, 1_000_000),
    rooms: amount(b.rooms, 500),
    seats: amount(b.seats, 100_000),
    materials: texts(b.materials_wanted, 6, 60),
    avoid: texts(b.avoid, 10, 60),
  }
  let concept = null
  if (out.concept) {
    const c = out.concept
    const colors = c.colors.filter((x) => /^#[0-9a-f]{6}$/i.test(x.hex)).slice(0, 5)
    const zones = c.zones.filter((z) => z.share > 0 && z.name.trim()).slice(0, 9)
    const total = zones.reduce((n, z) => n + z.share, 0)
    concept = {
      name: cut(c.name, 80),
      space: c.space,
      style: c.style,
      headline: cut(c.headline, 300),
      narrative: cut(c.narrative, 1500),
      moves: texts(c.moves, 5),
      palette: c.palette_base,
      paletteName: cut(c.palette_name, 60),
      colors: colors.length >= 3 ? colors.map((x) => ({ hex: x.hex, use: cut(x.use, 60) })) : null,
      materials: texts(c.materials.map((m) => m.name), 5, 60),
      materialUse: c.materials.slice(0, 5).map((m) => cut(m.use, 120)),
      zones: zones.map((z) => ({ name: cut(z.name, 40), share: (z.share / total) * 100, kind: z.kind })),
      imageKeys: [...new Set(c.images)].slice(0, 3),
    }
  }
  return { reply: cut(out.reply, 1200), followUp: cut(out.follow_up, 400), brief, concept }
}

async function askClaude(messages) {
  const model = process.env.CLAUDE_MODEL || DEFAULT_MODEL
  const client = new Anthropic({ maxRetries: 1 })
  // If a safety check wrongly declines a request, another Claude model answers it. Haiku has no such fallback.
  const fallback = model.includes('haiku') ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }
  const response = await client.beta.messages.create(
    {
      model,
      max_tokens: 8000,
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      messages,
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      ...fallback,
    },
    { signal: AbortSignal.timeout(55_000) },
  )
  if (response.stop_reason !== 'end_turn') throw new Error(`no usable answer: ${response.stop_reason}`)
  return tidy(JSON.parse(response.content.filter((b) => b.type === 'text').at(-1).text))
}

export async function handleConcept(request) {
  if (request.method !== 'POST') return json(405, { error: 'method' })
  if (!sameSite(request)) return json(403, { error: 'origin' })
  if (!process.env.ANTHROPIC_API_KEY) return json(503, { error: 'not_configured' })

  let messages = null
  try {
    const raw = await request.text()
    if (raw.length <= MAX_BODY) messages = buildMessages(JSON.parse(raw))
  } catch {
    /* not JSON: handled below */
  }
  if (!messages) return json(400, { error: 'bad_request' })

  const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if (overLimit(ip)) return json(429, { error: 'visitor_limit' })

  try {
    return json(200, await askClaude(messages))
  } catch (error) {
    // Logged for the site owner only: never the visitor's words, and never details to the browser.
    if (error instanceof Anthropic.AuthenticationError) console.error('[concept] the API key was rejected')
    else if (error instanceof Anthropic.RateLimitError) console.error('[concept] rate or spend limit reached')
    else if (error instanceof Anthropic.APIError) console.error('[concept] API error', error.status, error.message)
    else console.error('[concept]', error.message)
    return json(502, { error: 'unavailable' })
  }
}
