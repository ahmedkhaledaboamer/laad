import { ArrowUpRight } from 'lucide-react'

const SHAPES = {
  wide: 'lg:aspect-[16/10]',
  tall: 'lg:aspect-[3/4]',
  square: 'lg:aspect-square',
}

/** Gallery card: grayscale until hovered, then colour, zoom and the details slide in. */
export default function ProjectCard({ project, index, onOpen }) {
  const { title, category, client, image, alt, size = 'wide', position } = project
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      data-cursor="view"
      data-cursor-label="View"
      className={`group relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-charcoal text-left lg:h-full lg:w-auto ${SHAPES[size]}`}
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        draggable="false"
        style={{ objectPosition: position }}
        className="absolute inset-0 h-full w-full scale-[1.04] object-cover grayscale transition-[transform,filter] duration-[1.4s] ease-lux group-hover:scale-[1.12] group-hover:grayscale-0"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
      {/* inner frame draws in on hover */}
      <span className="pointer-events-none absolute inset-4 border border-white/0 transition-colors duration-700 ease-lux group-hover:border-white/25" />

      <span className="absolute left-6 top-6 font-serif text-sm text-white/70 lg:left-8 lg:top-8">
        {String(index + 1).padStart(2, '0')}
      </span>

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 lg:p-8">
        <span className="min-w-0">
          <span className="label block text-[10px] text-gold">{category}</span>
          <span className="mt-3 block font-serif text-2xl leading-tight text-white sm:text-3xl lg:text-[2.1rem]">{title}</span>
          {client && <span className="mt-2 block text-sm text-white/60">{client}</span>}
        </span>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-[transform,background-color,color,border-color] duration-500 ease-lux group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.25} />
        </span>
      </span>
    </button>
  )
}
