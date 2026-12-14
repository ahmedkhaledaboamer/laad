import { IMG } from './images'

const sk = (name) => `/images/sketch/${name}-sketch.webp`

/**
 * Design tools, step by step. Each tool shows a before / after of the same image:
 * `before` is either a sketch drawn from the render, or a CSS look applied to it.
 * `diy` is what the client can do online; `designer` is what a LAAD designer adds.
 */
export const toolSteps = [
  {
    key: 'imagine',
    title: 'Imagine',
    unit: 'starting points',
    tools: [
      { name: 'Sketch to render', text: 'Turn a hand sketch into a photoreal view of the finished space.', image: IMG.auditoriumRender, before: { sketch: sk('auditorium') }, labels: ['Sketch', 'Render'], diy: 'Upload your sketch to LAAD AI', designer: 'Redrawn to scale by an architect' },
      { name: 'Facade concept', text: 'See a first idea for the outside of your villa, with its materials and landscape.', image: IMG.glassVilla, before: { sketch: sk('villa') }, labels: ['Massing', 'Facade'], diy: 'Explore facade styles in the Studio', designer: 'Developed with your plot and setbacks' },
      { name: 'Idea to interior', text: 'Describe a room in a few words and see it furnished and lit.', image: IMG.livingOak, before: { sketch: sk('living') }, labels: ['Idea', 'Interior'], diy: 'Describe it to LAAD AI', designer: 'Planned around how you live' },
    ],
  },
  {
    key: 'design',
    title: 'Design',
    unit: 'tools',
    tools: [
      { name: 'Style switch', text: 'Try the same room in another style before you commit to one.', image: IMG.livingOak, before: { look: 'mono' }, labels: ['Monochrome', 'Warm oak'], diy: 'Switch between five styles', designer: 'A style made only for you' },
      { name: 'Material palette', text: 'Apply stone, timber, metal and fabric to the space and compare them.', image: IMG.majlis, before: { look: 'mono' }, labels: ['Base', 'Materials'], diy: 'Pick up to five materials', designer: 'Samples chosen with you in the studio' },
      { name: 'Custom furniture', text: 'Draw a piece once, made for one room: seating, joinery, lighting.', image: IMG.cinemaSeating, before: { sketch: sk('seating') }, labels: ['Drawing', 'Piece'], diy: 'Start a furniture board', designer: 'Detailed and made to measure' },
    ],
  },
  {
    key: 'visualise',
    title: 'Visualise',
    unit: 'tools',
    tools: [
      { name: 'Day / Night', text: 'See how the architecture changes from daylight to evening light.', image: IMG.skylinePool, before: { look: 'night' }, labels: ['Night', 'Day'], diy: 'Preview both moods', designer: 'Lighting design for every hour' },
      { name: 'Lighting scenes', text: 'Set the mood of a room with ambient, task and accent lighting.', image: IMG.cinemaLounge, before: { look: 'dim' }, labels: ['Lights off', 'Scene on'], diy: 'Compare lighting moods', designer: 'Scenes programmed on site' },
      { name: 'Upscale detail', text: 'Bring a rough preview up to a sharp, presentation-ready image.', image: IMG.waterfront, before: { look: 'soft' }, labels: ['Preview', 'High detail'], diy: 'Download your concept board', designer: 'Final renders by our visualisers' },
      { name: 'Colour mood', text: 'Warm the space up or cool it down, and see which feels like home.', image: IMG.spaSuite, before: { look: 'cool' }, labels: ['Cool', 'Warm'], diy: 'Choose from five palettes', designer: 'Colour matched to real finishes' },
    ],
  },
  {
    key: 'engineer',
    title: 'Engineer',
    unit: 'tools',
    tools: [
      { name: 'Acoustic design', text: 'Plan panels, clouds and fabrics so every seat hears clearly.', image: IMG.acoustics, before: { sketch: sk('acoustic') }, labels: ['Layout', 'Installed'], diy: 'Tell LAAD AI how the room is used', designer: 'Acoustic consultancy by specialists' },
      { name: 'MEP & structure', text: 'Coordinate structure, services and the design in one model.', image: IMG.tower, before: { sketch: sk('tower') }, labels: ['Structure', 'Coordinated'], diy: 'Share your requirements', designer: 'Coordinated with every engineer' },
    ],
  },
  {
    key: 'approve',
    title: 'Approve',
    unit: 'tools',
    tools: [
      { name: 'Authority drawings', text: 'Prepare the drawing set for Dubai Municipality and Civil Defence.', image: IMG.waterfront, before: { sketch: sk('waterfront') }, labels: ['Drawings', 'Approved'], diy: 'Upload your plot details', designer: 'Submitted and followed up by LAAD' },
      { name: 'BOQ & cost', text: 'Turn the design into quantities and a cost you can plan around.', image: IMG.homeSpa, before: { look: 'mono' }, labels: ['Specified', 'Costed'], diy: 'Set an indicative budget', designer: 'A full bill of quantities' },
    ],
  },
  {
    key: 'build',
    title: 'Build',
    unit: 'outputs',
    tools: [
      { name: 'Fit-out', text: 'From the concept board to a finished, furnished space.', image: IMG.homeSpa, before: { sketch: sk('spa') }, labels: ['Design', 'Fit-out'], diy: 'Send your concept to the studio', designer: 'Turnkey delivery, one team' },
      { name: 'Site supervision', text: 'Follow the build stage by stage with your project manager.', image: IMG.auditoriumRender, before: { look: 'dim' }, labels: ['On site', 'Handover'], diy: 'Book a site visit', designer: 'A dedicated project manager' },
    ],
  },
]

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
