import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

/** Portrait card that tilts in 3D toward the cursor, with a light glare. */
export default function TeamCard({ member, featured = false }) {
  const { name, role, photo, position } = member
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 160, damping: 18 }
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), spring)
  const glareX = useTransform(px, [0, 1], ['0%', '100%'])
  const glareY = useTransform(py, [0, 1], ['0%', '100%'])
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.35), transparent 55%)`)

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <figure className="group [perspective:1000px]">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative overflow-hidden bg-[#efefef] ${featured ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}
        data-cursor="link"
      >
        <img
          src={photo}
          alt={`Portrait of ${name}`}
          loading="lazy"
          draggable="false"
          style={{ objectPosition: position }}
          className="h-full w-full object-cover grayscale transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.06]"
        />
        <motion.span style={{ background: glare }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-lux group-hover:scale-x-100" />
      </motion.div>
      <figcaption className="mt-5 flex items-start justify-between gap-4">
        <span>
          <span className={`block font-serif leading-tight text-ink ${featured ? 'text-4xl' : 'text-2xl'}`}>{name}</span>
          <span className="label mt-2 block text-[10px] text-gold-deep">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}
