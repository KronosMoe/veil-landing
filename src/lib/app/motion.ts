/* Synced from veil/src/lib/app/motion.ts by scripts/sync-veil-ui.mjs. */
import type { Transition } from 'framer-motion'

/**
 * Framer Motion's copy of the motion tokens in src/global.css (`--motion-*`, `--ease-*`), in seconds.
 * CSS transitions use the tokens directly; anything animated from JS uses these so both feel the same.
 */
export const DURATION = {
  fast: 0.12,
  base: 0.18,
  overlay: 0.24,
  exit: 0.18,
} as const

export const EASE = {
  standard: [0.4, 0, 0.2, 1],
  enter: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1],
} as const satisfies Record<string, [number, number, number, number]>

/** State changing in place: a chevron turning, a section opening, a value swapping. */
export const stateTransition: Transition = { duration: DURATION.base, ease: EASE.standard }

/** Something arriving on screen, and the shorter way it leaves again. */
export const enterTransition: Transition = { duration: DURATION.overlay, ease: EASE.enter }
export const exitTransition: Transition = { duration: DURATION.exit, ease: EASE.exit }

/**
 * A disclosure shows the rows a header owns, so the height explains the relationship.
 * Under reduced motion the rows appear at full height and only fade; no spatial travel.
 */
export function disclosureMotion(reduced: boolean) {
  return reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: DURATION.fast, ease: EASE.standard } },
        exit: { opacity: 0, transition: { duration: DURATION.fast, ease: EASE.standard } },
      }
    : {
        initial: { height: 0, opacity: 0 },
        animate: { height: 'auto', opacity: 1, transition: enterTransition },
        exit: { height: 0, opacity: 0, transition: exitTransition },
      }
}

/** The dimmed backdrop behind a dialog, drawer or panel. */
export const scrimMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: enterTransition },
  exit: { opacity: 0, transition: exitTransition },
}

/**
 * A centred dialog or full panel: it fades in with a barely-there settle (2%), never a zoom or a bounce.
 * Under reduced motion Framer drops the scale and keeps the fade (MotionConfig in AppLayout).
 */
export const surfaceMotion = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1, transition: enterTransition },
  exit: { opacity: 0, scale: 0.98, transition: exitTransition },
}

/** A toast or other transient notice rising a few pixels into place. */
export const noticeMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: enterTransition },
  exit: { opacity: 0, y: 8, transition: exitTransition },
}

/** A drawer sliding in from the trailing edge (the right, in left-to-right scripts). */
export const drawerEndMotion = {
  initial: { x: '100%' },
  animate: { x: 0, transition: enterTransition },
  exit: { x: '100%', transition: exitTransition },
}

/** A drawer sliding in from the leading edge. */
export const drawerMotion = {
  initial: { x: '-100%' },
  animate: { x: 0, transition: enterTransition },
  exit: { x: '-100%', transition: exitTransition },
}
