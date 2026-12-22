import type { Variants } from 'framer-motion'
import { DURATION, EASE, enterTransition } from '@/lib/app/motion'

export const arrive = {
  initial: { opacity: 0.84, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: enterTransition,
}

export const reveal = {
  initial: arrive.initial,
  whileInView: arrive.animate,
  transition: enterTransition,
  viewport: { once: true },
}

export const press = { whileTap: { opacity: 0.84 } }

export const timing = {
  ...DURATION,
  layout: 0.48,
  ease: EASE.enter,
} as const

/** Mechanical, not bouncy: critically damped, so a part arrives once and stops. */
export const mechanism = { type: 'spring', stiffness: 260, damping: 32, mass: 0.9 } as const

/** Moves in detents, like a display drawing column by column. */
export const detents = (count: number) => (t: number) => Math.ceil(t * count) / count

/** Type arrives through a row of shutters that open together. */
export const shutter: Variants = {
  start: { '--shutter': '0%' },
  ready: (i: number) => ({
    '--shutter': '100%',
    transition: { duration: timing.layout, delay: i * 0.09, ease: timing.ease },
  }),
}

/** Copy stays readable and controls keep their final hit targets while it settles. */
export const settle: Variants = {
  start: { opacity: 0.5 },
  ready: (i: number) => ({ opacity: 1, transition: { duration: timing.overlay, delay: i * 0.09, ease: timing.ease } }),
}
