import { enterTransition } from '@/lib/app/motion'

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
