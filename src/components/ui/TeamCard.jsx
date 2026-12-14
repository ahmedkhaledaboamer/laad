/** Portrait card with a slow zoom on hover. */
export default function TeamCard({ member, featured = false }) {
  const { name, role, photo, position } = member

  return (
    <figure className="group">
      <div
        className={`relative overflow-hidden bg-[#efefef] ${featured ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}

      >
        <img
          src={photo}
          alt={`Portrait of ${name}`}
          loading="lazy"
          draggable="false"
          style={{ objectPosition: position }}
          className="h-full w-full object-cover grayscale transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.06]"
        />
        <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-ink transition-transform duration-700 ease-lux group-hover:scale-x-100" />
      </div>
      <figcaption className="mt-5 flex items-start justify-between gap-4">
        <span>
          <span className={`block font-serif leading-tight text-ink ${featured ? 'text-4xl' : 'text-2xl'}`}>{name}</span>
          <span className="label mt-2 block text-[10px] text-accent-deep">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}
