import { IMG } from './images'
import { PALETTES, byId } from './studio'

const sk = (name) => `/images/sketch/${name}-sketch.webp`

/**
 * Design tools, step by step: six steps, each with its tools and what each way of working
 * gives you at that step (`diy` online, `designer` with an Apex Aora designer).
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
    diy: 'Options in minutes with Apex Aora AI',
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
      // The patch covers the timber wall, up to the painting.
      { name: 'Localised editing', text: 'Mark one area and change it. The rest of the image stays as it is.', media: { mode: 'compare', before: { src: IMG.livingOak }, after: { src: IMG.livingOak, patch: { clip: 'polygon(76.8% 15.4%, 92.5% 0%, 100% 0%, 100% 19.5%, 92% 23%, 90.2% 62%, 83.2% 59.5%, 82.6% 50.2%, 79.4% 47.4%, 76.8% 48.6%)', filter: 'saturate(0.38) brightness(1.4) contrast(0.82)' } }, beforeLabel: 'Original', afterLabel: 'Timber wall in limed oak' } },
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
    designer: 'Sourced by your designer',
    tools: [
      { name: 'FF&E intelligence', text: 'Every piece of furniture, fixture and equipment identified, with sourcing and cost.', media: { mode: 'single', main: { src: IMG.livingOak }, overlay: 'pins', mainLabel: 'Every piece identified' } },
      { name: 'Material board', text: 'The stone, timber, metal and fabric of a design, together on one board.', media: { mode: 'pair', main: { board: 'materials' }, inset: { src: IMG.livingOak }, insetLabel: 'The interior direction', mainLabel: 'Material board' } },
      { name: 'Custom furniture', text: 'Pieces drawn for one room, then made to measure by Apex Aora.', media: { mode: 'pair', main: { src: IMG.cinemaSeating }, inset: { src: sk('seating') }, insetLabel: 'The drawing', mainLabel: 'Made for the room' } },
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
  alt: 'Living room with a timber wall, a stone fireplace, a grey modular sofa and a marble coffee table',
  items: [
    { code: 'WL-01', x: 84, y: 34, category: 'Wall finish', name: 'Timber feature wall', material: 'Spotted gum', finish: 'Horizontal boards, matte oil', swatch: '#a4602f', qty: 1, unit: 'lot', price: 38500, source: 'Apex Aora joinery', sourceNote: 'Made to measure, with concealed fixings', options: [['Walnut slats', 'Darker, with integrated LED lines'], ['Limed oak', 'Lighter and cooler'], ['Fluted microcement', 'Seamless, lower maintenance']] },
    { code: 'FP-01', x: 65.5, y: 34, category: 'Wall finish', name: 'Fireplace wall', material: 'Split-face stone', finish: 'Grey mosaic, inset fire', swatch: '#8d8f90', qty: 1, unit: 'lot', price: 46000, source: 'Apex Aora design, local fabricator', sourceNote: 'Flue and services coordinated by Apex Aora', options: [['Travertine cladding', 'Honed stone, book-matched joints'], ['Large-format porcelain', 'Stone look, thinner and lighter']] },
    { code: 'SF-01', x: 30, y: 63, category: 'Seating', name: 'Modular sofa', material: 'Linen blend', finish: 'Light grey, with ottoman', swatch: '#cfcecb', qty: 1, unit: 'set', price: 28400, source: 'Apex Aora bespoke', sourceNote: 'Depth and length drawn for this room', options: [['Bouclé upholstery', 'Softer texture, same frame'], ['Performance linen', 'Stain resistant for families']] },
    { code: 'TB-01', x: 56, y: 73, category: 'Table', name: 'Marble coffee table', material: 'Marble & white steel', finish: 'Honed top, wire base', swatch: '#ecebe8', qty: 1, unit: 'pc', price: 6800, source: 'Apex Aora bespoke', sourceNote: 'Sized to leave a clear path around the sofa', options: [['Travertine top', 'Warmer, sculptural look'], ['Smoked oak top', 'Matches the timber wall']] },
    { code: 'TB-02', x: 67, y: 72, category: 'Table', name: 'Pedestal side table', material: 'Black marble & steel', finish: 'Satin top, polished base', swatch: '#1c1c1c', qty: 1, unit: 'pc', price: 3200, source: 'Curated by Apex Aora', sourceNote: 'Moves wherever it is needed', options: [['Brushed bronze', 'Warmer metal finish'], ['Solid oak', 'Softer, natural look']] },
    { code: 'ST-01', x: 54, y: 52, category: 'Seating', name: 'Timber bar stool', material: 'Solid oak', finish: 'Clear matte lacquer', swatch: '#b98652', qty: 4, unit: 'pcs', price: 1450, source: 'Curated by Apex Aora', sourceNote: 'Counter height, checked against the island', options: [['Leather seat', 'Cognac leather, oak legs'], ['Black steel frame', 'Slimmer, matches the pendants']] },
    { code: 'JN-01', x: 88, y: 69, category: 'Joinery', name: 'Floating bench', material: 'Oak & black lacquer', finish: 'Wall-hung, push-to-open drawers', swatch: '#26221f', qty: 1, unit: 'lot', price: 22500, source: 'Apex Aora joinery', sourceNote: 'Seating on top, storage below', options: [['All-oak fronts', 'Blends into the timber wall'], ['Stone top', 'Honed limestone, eased edge']] },
    { code: 'RG-01', x: 76, y: 91, category: 'Textile', name: 'Woven area rug', material: 'Wool', finish: 'Chunky flat weave, grey', swatch: '#8f8d8b', qty: 1, unit: 'pc', price: 9800, source: 'Curated by Apex Aora', sourceNote: 'Cut to the seating area', options: [['Hand-tufted wool', 'Deeper pile, softer underfoot'], ['Indoor-outdoor weave', 'Easier to clean for families']] },
  ],
}

// Kept in its own file (no imports) so the build script can read it for SEO.
export { faqs } from './faqs.js'
