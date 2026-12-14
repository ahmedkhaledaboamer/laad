import { IMG } from './images'
import { PALETTES, byId } from './studio'

const sk = (name) => `/images/sketch/${name}-sketch.webp`

/**
 * Design tools, step by step: six steps, each with its tools and what each way of working
 * gives you at that step (`diy` online, `designer` with a LAAD designer).
 *
 * A tool takes its colour from its `family` (its own step unless set), and shows `media`:
 *   single   one image, with an optional overlay ('pins' | 'share')
 *   pair     a main image with a smaller "before" card in the corner
 *   compare  two images under a drag-to-compare slider
 *   film     a looping sequence of frames ('fade' or 'wipe'). Add `src: '/videos/x.mp4'`
 *            (and `poster`) to play a real film instead.
 * A shot is { src } plus optional `look` (a CSS treatment), `zoom` ({ scale, origin }),
 * `patch` ({ clip, filter }: one area of the image changed) or `board` (a drawn board).
 * Patch clips are in % of the 16:10 frame the media is shown in.
 */
export const toolSteps = [
  {
    key: 'bring',
    name: 'Bring',
    unit: 'starting points',
    diy: 'Upload it to the Studio',
    designer: 'Bring drawings to your first meeting',
    tools: [
      { name: 'Sketch', text: 'Hand sketches and line drawings, scanned, photographed or drawn on a tablet. Notes on the page, like materials or colours, are read into the design.', media: { mode: 'single', main: { src: IMG.handSketch } } },
      { name: 'Massing model', text: 'A plain model view that fixes the layout, the heights and the camera.', media: { mode: 'single', main: { src: sk('villa') } } },
      { name: 'Render or 3D view', text: 'An existing render or a coloured 3D view, ready to take further.', media: { mode: 'single', main: { src: IMG.villa } } },
      { name: 'Site photo', text: 'A photo of the space as it is today, to design around what is already there.', media: { mode: 'single', main: { src: IMG.interior } } },
      { name: 'Mood board', family: 'source', text: 'A mood or material board, as a PDF, an image or a link.', media: { mode: 'pair', main: { src: IMG.villaTerrace }, inset: { board: 'palette' }, insetLabel: 'Palette and references', mainLabel: 'Every surface, applied' } },
    ],
  },
  {
    key: 'create',
    name: 'Create',
    unit: 'tools',
    diy: 'Options in minutes with LAAD AI',
    designer: 'First concepts from your designer',
    tools: [
      { name: 'Design options', text: 'See several design directions for the same brief, side by side.', media: { mode: 'pair', main: { src: IMG.cinemaLounge }, inset: { src: IMG.cinemaSeating }, insetLabel: 'The starting space', mainLabel: 'Another option for the same brief' } },
      { name: 'Style switch', text: 'Try the same space in another style before you commit to one.', media: { mode: 'pair', main: { src: IMG.homeTheater }, inset: { src: IMG.acousticCinema }, insetLabel: 'Original direction', mainLabel: 'A darker, starlit palette' } },
      { name: 'Sketch to render', text: 'Turn a sketch into a photoreal view of the finished space. Notes on the sketch are applied to the render.', media: { mode: 'compare', before: { src: sk('auditorium') }, after: { src: IMG.auditoriumRender }, beforeLabel: 'Sketch', afterLabel: 'Render' } },
      { name: 'Photoreal', text: 'Take a 3D model or a rough render to a photoreal image.', media: { mode: 'compare', before: { src: sk('waterfront') }, after: { src: IMG.waterfront }, beforeLabel: 'Model view', afterLabel: 'Photoreal' } },
      { name: 'Refurb mode', text: 'Start from a photo of an existing room and see it redesigned.', media: { mode: 'pair', main: { src: IMG.majlis }, inset: { src: IMG.interior }, insetLabel: 'As it stands', mainLabel: 'Refurbished' } },
    ],
  },
  {
    key: 'edit',
    name: 'Edit',
    unit: 'tools',
    diy: 'Refine as often as you like',
    designer: 'Revisions with your designer',
    tools: [
      // The patch covers the hearth wall above the mantel shelf.
      { name: 'Localised editing', text: 'Mark one area and change it. The rest of the image stays as it is.', media: { mode: 'compare', before: { src: IMG.livingOak }, after: { src: IMG.livingOak, patch: { clip: 'inset(0 38.3% 80.6% 36.1%)', filter: 'sepia(0.6) saturate(0.75) brightness(2.2) contrast(0.82)' } }, beforeLabel: 'Original', afterLabel: 'Hearth wall in limed oak' } },
      { name: 'Object editing', text: 'Swap furniture, lighting and finishes, one piece at a time.', media: { mode: 'pair', main: { src: IMG.homeSpa }, inset: { src: IMG.spaLoungers }, insetLabel: 'The pieces to explore', mainLabel: 'The furnished space' } },
      { name: 'Upscale to 4K', text: 'Sharpen an image to 4K for presentations and print.', media: { mode: 'pair', main: { src: IMG.glassVilla }, inset: { src: IMG.glassVilla, look: 'soft' }, insetLabel: 'Before upscaling', mainLabel: 'Upscaled to 4K' } },
      { name: 'Day / Night', text: 'See the same space in daylight, at golden hour or after dark.', media: { mode: 'compare', before: { src: IMG.vision }, after: { src: IMG.vision, look: 'night' }, beforeLabel: 'Daylight', afterLabel: 'Evening' } },
      { name: 'Lighting scenes', text: 'Set the mood of a room with ambient, task and accent lighting.', media: { mode: 'compare', before: { src: IMG.auditorium, look: 'dim' }, after: { src: IMG.auditorium }, beforeLabel: 'Lights off', afterLabel: 'Scene on' } },
      { name: 'Adjust view', text: 'Move the camera a little, or step back for a wider view.', media: { mode: 'pair', main: { src: IMG.waterfront }, inset: { src: IMG.waterfront, zoom: { scale: 2.2, origin: '50% 72%' } }, insetLabel: 'The pool deck up close', mainLabel: 'A wider view' } },
    ],
  },
  {
    key: 'animate',
    name: 'Animate',
    unit: 'tools',
    diy: 'Bring any still to life',
    designer: 'Films made by our visualisers',
    tools: [
      { name: 'Image to animation', text: 'Turn a still into a short animated sequence.', media: { mode: 'film', transition: 'fade', frames: [{ src: sk('living') }, { src: IMG.livingOak }] } },
      { name: 'Construction sequence', text: 'Show the space taking shape, from the first lines to the finished build.', media: { mode: 'film', transition: 'wipe', frames: [{ src: sk('villa') }, { src: IMG.glassVilla, look: 'mono' }, { src: IMG.glassVilla }] } },
    ],
  },
  {
    key: 'source',
    name: 'Source',
    unit: 'tools',
    diy: 'Your schedule builds itself',
    designer: 'Sourced through the LA Group',
    tools: [
      { name: 'FF&E intelligence', text: 'Every piece of furniture, fixture and equipment identified, with sourcing and cost.', media: { mode: 'single', main: { src: IMG.livingOak }, overlay: 'pins', mainLabel: 'Every piece identified' } },
      { name: 'Material board', text: 'The stone, timber, metal and fabric of a design, together on one board.', media: { mode: 'pair', main: { board: 'materials' }, inset: { src: IMG.livingOak }, insetLabel: 'The interior direction', mainLabel: 'Material board' } },
      { name: 'Custom furniture', text: 'Pieces drawn for one room, then made to measure by LAAD.', media: { mode: 'pair', main: { src: IMG.cinemaSeating }, inset: { src: sk('seating') }, insetLabel: 'The drawing', mainLabel: 'Made for the room' } },
    ],
  },
  {
    key: 'present',
    name: 'Present',
    unit: 'outputs',
    diy: 'Download and share',
    designer: 'Final renders, film and schedule',
    tools: [
      { name: '4K stills', text: 'Presentation-ready images for screens and print.', media: { mode: 'single', main: { src: IMG.hero } } },
      { name: 'Walk-through film', text: 'A short film of the space for launches and client meetings.', media: { mode: 'film', transition: 'fade', drift: true, frames: [{ src: IMG.livingOak }, { src: IMG.majlis }, { src: IMG.cinemaLounge }, { src: IMG.villaTerrace }] } },
      { name: 'FF&E schedule export', text: 'The furniture schedule with codes, suppliers and costs, ready to export.', media: { mode: 'pair', main: { board: 'schedule' }, inset: { src: IMG.livingOak }, insetLabel: 'The living room', mainLabel: 'FF&E schedule' } },
      { name: 'Client share link', text: 'One link with the stills, the film and the schedule, for review.', media: { mode: 'single', main: { src: IMG.skylinePool }, overlay: 'share' } },
    ],
  },
]

/** The palette shown on the mood board. */
export const moodPalette = byId(PALETTES, 'sand')

/**
 * FF&E schedule for one concept room: every piece identified, with material,
 * quantity and an indicative price in AED (estimates for the concept, not a quote).
 * x / y place the marker on the image, in %.
 */
export const ffe = {
  image: IMG.livingOak,
  alt: 'Living room with an oak hearth wall, linen sofas, glass tables and woven chairs',
  items: [
    { code: 'WL-01', x: 49, y: 17, category: 'Wall finish', name: 'Hearth feature wall', material: 'Smoked oak', finish: 'Vertical boards, matte oil', swatch: '#4a3527', qty: 1, unit: 'lot', price: 38500, source: 'LAAD joinery', sourceNote: 'Made to measure, flue and storage concealed', options: [['Walnut slats', 'Warmer, with integrated LED lines'], ['Travertine cladding', 'Honed stone, book-matched joints'], ['Fluted microcement', 'Seamless, lower maintenance']] },
    { code: 'ST-01', x: 31, y: 21, category: 'Joinery', name: 'Floating staircase', material: 'Oak treads', finish: 'Cantilevered, frameless glass rail', swatch: '#b48a5a', qty: 1, unit: 'flight', price: 64000, source: 'LAAD design, local fabricator', sourceNote: 'Structural design coordinated by LAAD', options: [['Folded steel', 'Black powder-coat, open risers'], ['Stone-clad', 'Limestone treads on a steel spine']] },
    { code: 'SF-01', x: 17, y: 38, category: 'Seating', name: 'Low lounge sofa', material: 'Natural linen', finish: 'Washed white, oak plinth', swatch: '#e9e4da', qty: 2, unit: 'pcs', price: 14200, source: 'LAAD bespoke', sourceNote: 'Depth and height drawn for this room', options: [['Bouclé upholstery', 'Softer texture, same frame'], ['Performance linen', 'Stain resistant for families']] },
    { code: 'TB-01', x: 50, y: 39, category: 'Table', name: 'Twin coffee tables', material: 'Glass & black steel', finish: 'Clear glass top, satin black frame', swatch: '#2b2b2b', qty: 2, unit: 'pcs', price: 4800, source: 'LAAD bespoke', sourceNote: 'Two tables, so the room can be rearranged', options: [['Travertine top', 'Heavier, sculptural look'], ['Smoked oak top', 'Matches the hearth wall']] },
    { code: 'CH-01', x: 79, y: 37, category: 'Seating', name: 'Woven lounge chair', material: 'Rattan & steel', finish: 'Hand-woven shell, black frame', swatch: '#8a6a48', qty: 2, unit: 'pcs', price: 6900, source: 'Curated by LAAD', sourceNote: 'Selected from the LAAD supplier library', options: [['Leather sling chair', 'Cognac leather, steel frame'], ['Upholstered tub chair', 'Bouclé, swivel base']] },
    { code: 'TR-01', x: 92, y: 45, category: 'Accessory', name: 'Bar trolley', material: 'Black steel & glass', finish: 'Two tiers, castors', swatch: '#1d1d1d', qty: 1, unit: 'pc', price: 3200, source: 'Curated by LAAD', sourceNote: 'Matches the coffee-table frame', options: [['Brushed bronze', 'Warmer metal finish'], ['Built-in bar', 'Joinery unit with wine storage']] },
    { code: 'TX-01', x: 27, y: 43, category: 'Textile', name: 'Knitted throw', material: 'Wool blend', finish: 'Chunky knit, charcoal', swatch: '#5b5b5b', qty: 2, unit: 'pcs', price: 650, source: 'Styling package', sourceNote: 'Part of the LAAD styling at handover', options: [['Cashmere throw', 'Lighter, finer weave'], ['Linen throw', 'Cooler for summer']] },
    { code: 'FL-01', x: 62, y: 72, category: 'Flooring', name: 'Wide-plank floor', material: 'Walnut engineered wood', finish: 'Brushed, natural oil', swatch: '#5a3b26', qty: 85, unit: 'm²', price: 420, source: 'LA Trading', sourceNote: 'Supplied and installed through the LA Group', options: [['Oak herringbone', 'Lighter, classic pattern'], ['Large-format porcelain', 'Wood look, water resistant']] },
  ],
}

// Kept in its own file (no imports) so the build script can read it for SEO.
export { faqs } from './faqs.js'
