import { IMG } from '../data/images'
import { SPACES, byId, seedOf } from '../data/studio'
import { draftConcept } from './conceptEngine'

const isArabic = (s) => /[\u0621-\u064a]/.test(s ?? '')
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

/** What Claude needs to know about the design on screen in order to change it. */
const forClaude = (c) =>
  c && {
    name: c.name,
    space: c.space,
    style: c.style,
    headline: c.headline,
    narrative: c.narrative,
    moves: c.moves,
    palette: c.colors?.map((x) => `${x.hex} ${x.use}`) ?? c.palette,
    materials: c.materials.map((m, i) => (c.materialUse?.[i] ? `${m}: ${c.materialUse[i]}` : m)),
    zones: c.zones?.map((z) => `${z.name} ${Math.round(z.share)}% (${z.kind})`),
  }

/**
 * Ask Claude through /api/concept. If the key is not set, the credit has run out or the
 * network fails, the built-in engine answers, so the page always works.
 * Returns { live, limited, reply, followUp, brief, concept, lang }.
 */
export async function generateConcept({ message, image, history, brief, concept }) {
  const started = Date.now()
  try {
    const res = await fetch('/api/concept', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ message, image, history, design: forClaude(concept) }),
      signal: AbortSignal.timeout(65_000),
    })
    const data = await res.json()
    if (data.error === 'visitor_limit') return { limited: true, lang: isArabic(message) ? 'ar' : 'en', brief }
    if (!res.ok) throw new Error(data.error)
    const c = data.concept
    return {
      ...data,
      live: true,
      lang: isArabic(data.reply) ? 'ar' : 'en',
      brief: { ...data.brief, palette: c?.palette ?? brief.palette },
      concept: c && {
        ...c,
        live: true,
        number: String((seedOf(c.name, c.space) % 900) + 100),
        images: c.imageKeys.length ? c.imageKeys.map((k) => IMG[k]) : byId(SPACES, c.space).images,
      },
    }
  } catch {
    const draft = draftConcept(message, brief)
    await wait(Math.max(0, 2600 - (Date.now() - started)))
    return draft
  }
}

/** Shrink a photo before sending it: faster, cheaper, and under the upload limit. Rejects files that are not images. */
export async function readImage(file, max = 1280) {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight))
    const c = document.createElement('canvas')
    c.width = Math.max(1, Math.round(img.naturalWidth * s))
    c.height = Math.max(1, Math.round(img.naturalHeight * s))
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.drawImage(img, 0, 0, c.width, c.height)
    return c.toDataURL('image/jpeg', 0.85)
  } finally {
    URL.revokeObjectURL(url)
  }
}
