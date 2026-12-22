import type { Box } from '../choreography'

export type Anchor = Box & { height: number; top: number; left: number; onScreen: boolean }

/** Finds a DOM element by `data-object` and reports its box from the centre of the viewport, in CSS pixels. */
export function createAnchor(name: string) {
  let element: HTMLElement | null = null
  return (width: number, height: number): Anchor | undefined => {
    if (!element?.isConnected) element = document.querySelector<HTMLElement>(`[data-object="${name}"]`)
    if (!element) return
    const rect = element.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    return {
      x: rect.left + rect.width / 2 - width / 2,
      y: rect.top + rect.height / 2 - height / 2,
      width: rect.width,
      height: rect.height,
      top: rect.top,
      left: rect.left,
      onScreen: rect.top < height + 60 && rect.bottom > -60,
    }
  }
}

/** Ambient displays ask for another frame only while they are on screen. */
export type Pulse = {
  ambient: boolean
  /** The signal's own light, in the same coordinates as an anchor. Set on every frame that needs it. */
  lamp: { x: number; y: number; z: number; power: number; reach: number }
}
