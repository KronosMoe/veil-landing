/** Scroll choreography shared by the DOM and the canvas. Pure, so seeking and reverse scrolling retrace the same poses. */

/**
 * Scroll-driven scenes pin only where there is room for them. Keep in step with the same query in the stylesheets.
 * Breakpoints are in rem, so a reader who sets larger text gets the layout that has room for it.
 */
export const PINNED = '(min-width: 60.0625rem) and (min-height: 38.75rem) and (prefers-reduced-motion: no-preference)'

export const clamp = (value: number) => Math.max(0, Math.min(1, value))
export const mix = (from: number, to: number, t: number) => from + (to - from) * t

export function phase(progress: number, start: number, end: number) {
  const t = clamp((progress - start) / (end - start))
  return t * t * (3 - 2 * t)
}

/** How far a tall track has travelled past a viewport-high sticky child. */
export function trackProgress(top: number, height: number, viewport: number) {
  return height > viewport ? clamp(-top / (height - viewport)) : 0
}

/** Device units. The housing is 100 wide and its display 56. */
export const DEVICE = { width: 100, height: 62, screenWidth: 56, screenHeight: 35, screenX: -14, screenY: 5.5 } as const

/** A CSS pixel box, measured from the centre of the viewport with y pointing down. */
export type Box = { x: number; y: number; width: number }

/**
 * The hero device, posed around the centre of its own display. At rest it is an
 * object in the layout. It turns, separates into layers, then closes face-on
 * with the display exactly over the DOM stage.
 */
export function heroPose(progress: number, rest: Box, stage: Box) {
  const turn = phase(progress, 0, 0.3)
  const settle = phase(progress, 0.44, 0.8)
  const open = phase(progress, 0.08, 0.36) * (1 - phase(progress, 0.5, 0.78))
  const restScale = rest.width / DEVICE.width
  return {
    scale: mix(restScale * (1 - open * 0.12), stage.width / DEVICE.screenWidth, settle),
    x: mix(rest.x + DEVICE.screenX * restScale * 0.8, stage.x, settle),
    y: mix(rest.y - DEVICE.screenY * restScale, stage.y, settle),
    pitch: mix(mix(15, 21, turn), 0, settle),
    yaw: mix(mix(-24, -43, turn), 0, settle),
    roll: mix(mix(5, 3, turn), 0, settle),
    open,
    settle,
    /** The dot-matrix cells switching over to the product recording. */
    screen: phase(progress, 0.26, 0.5),
    /** The DOM recording takes over only once the display is face-on and in register. */
    live: progress >= 0.8,
    /** The headline clears the stage before the device grows. */
    copy: 1 - phase(progress, 0.05, 0.26),
  }
}

/** Many signals, then none, then the Inbox in the same box. */
export function inboxPose(progress: number) {
  return {
    quiet: phase(progress, 0.06, 0.44),
    show: phase(progress, 0.32, 0.6),
  }
}

/** Two independent Spaces first, then the path, then what travels along it. */
export function connection(progress: number) {
  return { draw: phase(progress, 0.1, 0.62), settle: phase(progress, 0.5, 0.9) }
}

/** Where plate `index` sits in the Space deck while `active` faces the reader. 0 is the front. */
export function deckDepth(index: number, active: number, count: number) {
  return (index - active + count) % count
}
