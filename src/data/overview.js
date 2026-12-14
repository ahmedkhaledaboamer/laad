import { IMG } from './images'
import { ffe } from './experience'

/**
 * "How it works": one room, from a sketch to a concept you can share, in eight scenes.
 * Positions are % of the 16:9 frame the animation plays in.
 */
export const scenes = [
  { label: 'Upload', caption: 'Drop in a sketch, a plan or a photo.' },
  { label: 'Generate', caption: 'LAAD AI proposes design options in minutes.' },
  { label: 'Choose', caption: 'Pick the direction you like.' },
  { label: 'Edit', caption: 'Mark any area and change it.' },
  { label: 'Relight', caption: 'See it in daylight or at dusk.' },
  { label: 'Animate', caption: 'Turn the room into a walk-through.' },
  { label: 'Source', caption: 'Every piece identified, priced and scheduled.' },
  { label: 'Share', caption: 'Send it to your family, or to your designer.' },
]

export const sketch = IMG.handSketch

/** The design options. The first is the one chosen, so it matches the sketch. */
export const options = [
  { src: IMG.livingOak, x: 24, y: 8 },
  { src: IMG.majlis, x: 52, y: 8 },
  { src: IMG.villaTerrace, x: 24, y: 40 },
  { src: IMG.interior, x: 52, y: 40 },
]

/** Where the chosen render sits, and where it moves to for sharing. */
export const chosen = { x: 24, y: 8, w: 52 }
export const shared = { x: 30, y: 8, w: 40 }

/** The edit: the hearth wall above the mantel, re-finished in limed oak. */
export const edit = {
  label: 'Hearth wall in limed oak',
  clip: 'inset(0 38.3% 80.6% 36.1%)',
  filter: 'sepia(0.6) saturate(0.75) brightness(2.2) contrast(0.82)',
  box: { left: 42.8, top: 8.6, width: 13.3, height: 10.2 },
}

/** The film strip shown while the room is animated. */
export const strip = [sketch, IMG.livingOak, IMG.majlis, IMG.cinemaLounge, IMG.homeSpa, IMG.villaTerrace, IMG.glassVilla]

// FF&E pins come from the living-room schedule, placed on the chosen render.
const SHORT = { 'WL-01': 'Hearth wall', 'SF-01': 'Lounge sofa', 'TB-01': 'Coffee tables', 'CH-01': 'Lounge chairs' }
export const pieces = ffe.items
  .filter((it) => SHORT[it.code])
  .map((it) => ({
    code: it.code,
    name: SHORT[it.code],
    total: it.qty * it.price,
    x: chosen.x + (chosen.w * it.x) / 100,
    // The render is 16:10 inside a 16:9 frame, so it is 57.78% of the frame's height.
    y: chosen.y + (chosen.w * (16 / 10) ** -1 * (16 / 9) * it.y) / 100,
  }))

export const share = { title: 'Villa living room, for your review', note: '4 stills, 1 film and the FF&E schedule' }
