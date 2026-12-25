import { PALETTES, SPACES, STYLES, byId } from '../data/studio'

const load = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })

/** Draw an image so it covers the box (like object-fit: cover). */
function cover(ctx, img, x, y, w, h, filter) {
  const s = Math.max(w / img.width, h / img.height)
  const sw = w / s
  const sh = h / s
  ctx.save()
  ctx.filter = filter || 'none'
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h)
  ctx.restore()
}

function wrap(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ')
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y)
      line = w
      y += lineHeight
    } else line = test
  }
  if (line) ctx.fillText(line, x, y)
  return y
}

/** Render a concept board to a PNG data URL (1800 × 1200). */
export async function renderBoard(d) {
  const space = byId(SPACES, d.space)
  const style = byId(STYLES, d.style)
  const palette = byId(PALETTES, d.palette)
  await Promise.all([
    document.fonts.load('300 80px "Cormorant Garamond"'),
    document.fonts.load('italic 400 40px "Cormorant Garamond"'),
    document.fonts.load('600 18px Manrope'),
  ])
  const [main, second, logo] = await Promise.all([load(space.images[0]), load(space.images[1]), load('/images/logo/apex-aora-mark.webp')])

  const W = 1800
  const H = 1200
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#f2f2f0'
  ctx.fillRect(0, 0, W, H)

  // Header
  ctx.drawImage(logo, 60, 48, 128, (128 * logo.height) / logo.width)
  ctx.fillStyle = '#0a0a14'
  ctx.font = '600 16px Manrope'
  ctx.letterSpacing = '5px'
  ctx.fillText('APEX AORA DESIGN STUDIO · CONCEPT BOARD', 212, 84)
  ctx.textAlign = 'right'
  ctx.fillText(`NO. ${d.number}`, W - 60, 84)
  ctx.textAlign = 'left'
  ctx.fillRect(60, 132, W - 120, 1)

  // Images
  cover(ctx, main, 60, 170, 1040, 760, style.filter)
  cover(ctx, second, 1130, 170, 610, 380, style.filter)

  // Palette
  ctx.font = '600 13px Manrope'
  ctx.fillStyle = '#5b5b5b'
  ctx.fillText('PALETTE · ' + palette.label.toUpperCase(), 1130, 600)
  palette.colors.forEach((col, i) => {
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.arc(1160 + i * 72, 650, 28, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'
    ctx.stroke()
  })

  // Materials & specs
  ctx.fillStyle = '#5b5b5b'
  ctx.fillText('MATERIALS', 1130, 730)
  ctx.fillText(d.space === 'cinema' || d.space === 'auditorium' ? 'SCALE · SEATS' : 'SCALE · ROOMS', 1470, 730)
  ctx.fillStyle = '#0a0a14'
  ctx.font = '400 22px Manrope'
  ctx.letterSpacing = '0px'
  d.materials.slice(0, 5).forEach((m, i) => ctx.fillText(m, 1130, 772 + i * 34))
  ctx.fillText(`${d.area} m²`, 1470, 772)
  ctx.fillText(String(d.rooms), 1470, 806)
  ctx.fillText(style.label, 1470, 840)

  // Title + narrative
  ctx.font = '300 84px "Cormorant Garamond"'
  ctx.fillText(d.name, 60, 1020)
  ctx.font = 'italic 400 30px "Cormorant Garamond"'
  ctx.fillStyle = '#3a3a3a'
  wrap(ctx, d.narrative, 60, 1072, 1040, 38)

  ctx.font = '600 13px Manrope'
  ctx.letterSpacing = '4px'
  ctx.fillStyle = '#8a8a8a'
  ctx.textAlign = 'right'
  ctx.fillText(`${space.label.toUpperCase()} · ${new Date().toLocaleDateString('en-GB')}`, W - 60, H - 50)
  return c.toDataURL('image/png')
}
