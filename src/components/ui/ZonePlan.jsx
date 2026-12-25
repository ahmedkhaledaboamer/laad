import { motion } from 'framer-motion'

const W = 600
const H = 320
const GAP = 4

/** Split the zones into two halves of similar size, again and again, always across the longer side. */
function layout(zones, x, y, w, h) {
  if (zones.length === 1) return [{ ...zones[0], x, y, w, h }]
  const total = zones.reduce((n, z) => n + z.share, 0)
  let cut = 1
  let best = Infinity
  for (let i = 1, sum = 0; i < zones.length; i++) {
    sum += zones[i - 1].share
    const off = Math.abs(sum / total - 0.5)
    if (off < best) [best, cut] = [off, i]
  }
  const a = zones.slice(0, cut)
  const b = zones.slice(cut)
  const f = a.reduce((n, z) => n + z.share, 0) / total
  return w >= h
    ? [...layout(a, x, y, w * f, h), ...layout(b, x + w * f, y, w * (1 - f), h)]
    : [...layout(a, x, y, w, h * f), ...layout(b, x, y + h * f, w, h * (1 - f))]
}

const FILL = { social: 0.34, private: 0.2, service: 0.09, outdoor: 0 }

/** A diagram of how the area is shared between zones. Sizes are to scale with each other; it is not a floor plan. */
export default function ZonePlan({ zones, area, color, unit = 'm²', rtl }) {
  if (!zones?.length) return null
  const boxes = layout(zones, 0, 0, W, H)
  const size = (z) => (area ? `≈ ${Math.max(1, Math.round((area * z.share) / 100)).toLocaleString('en')} ${unit}` : `${Math.round(z.share)}%`)
  return (
    <div dir="ltr" className="relative aspect-[6/5] w-full sm:aspect-[15/8]">
      {boxes.map((z, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${(z.x / W) * 100}%`, top: `${(z.y / H) * 100}%`, width: `${(z.w / W) * 100}%`, height: `${(z.h / H) * 100}%`, padding: GAP / 2 }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
        >
          <div
            title={`${z.name} · ${size(z)}`}
            className={`relative flex h-full flex-col justify-between overflow-hidden border p-1.5 sm:p-2.5 ${z.kind === 'outdoor' ? 'border-dashed border-white/45' : 'border-white/30'}`}
          >
            <span className="absolute inset-0" style={{ background: color, opacity: FILL[z.kind] ?? 0.2 }} />
            <span dir="auto" className="relative text-[10px] leading-tight text-white sm:text-[12px]">{z.name}</span>
            {z.h > 70 && z.w > 70 && <span dir={rtl ? 'rtl' : 'ltr'} className="relative text-[9px] tabular-nums text-white/60 sm:text-[11px]">{size(z)}</span>}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
