import { useRef } from 'react'
import { useInView as useFramerInView } from 'framer-motion'

/** const [ref, inView] = useInView({ once: true, amount: 0.4 }) */
export function useInView(options = { once: true, amount: 0.3 }) {
  const ref = useRef(null)
  const inView = useFramerInView(ref, options)
  return [ref, inView]
}
