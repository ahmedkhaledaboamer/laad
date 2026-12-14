/** Shared Framer Motion settings, so every reveal on the site moves the same way. */
export const EASE = [0.23, 1, 0.32, 1]
export const EASE_EXPO = [0.76, 0, 0.24, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay },
  }),
}

export const lineUp = {
  hidden: { y: '110%' },
  show: (i = 0) => ({
    y: '0%',
    transition: { duration: 1.1, ease: EASE, delay: i * 0.08 },
  }),
}

export const stagger = (gap = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
})

export const clipReveal = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  show: (delay = 0) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.4, ease: EASE_EXPO, delay },
  }),
}

export const viewportOnce = { once: true, amount: 0.25 }
