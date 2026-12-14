import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'

/**
 * For the navbar: solid once you leave the top, hidden while scrolling down,
 * shown again as soon as you scroll up.
 */
export function useScrollPosition(threshold = 40) {
  const { scrollY } = useScroll()
  const [state, setState] = useState({ y: 0, solid: false, hidden: false })

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    const goingDown = y > prev
    setState((s) => {
      const next = {
        y,
        solid: y > threshold,
        hidden: goingDown && y > 480 ? true : !goingDown ? false : s.hidden,
      }
      return next.solid === s.solid && next.hidden === s.hidden ? s : next
    })
  })

  return state
}
