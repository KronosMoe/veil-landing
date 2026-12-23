import type { Box } from '../choreography'

export type Anchor = Box & {
  height: number
  top: number
  left: number
  /** Width of the first child, which is the content between the gutters when the element is a section. */
  inner: number
  onScreen: boolean
  element: HTMLElement
}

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
      inner: element.firstElementChild?.getBoundingClientRect().width ?? rect.width,
      element,
      onScreen: rect.top < height + 60 && rect.bottom > -60,
    }
  }
}

/** Ambient displays ask for another frame only while they are on screen. */
export type Pulse = {
  ambient: boolean
  /** Strength of the shadows on the page. The cover passes so close that its shadow would only blot the copy. */
  shade: number
  /** How far the signal has run, and its height on the page, for parts that answer as it passes. */
  signal: { reach: number; y: number; scroll: number }
}
