import { useEffect, useLayoutEffect, useRef } from 'react'

/** What a reader looks at. Containers are left out, since their share of the page changes with the layout. */
const CONTENT = 'main :is(h1, h2, h3, p, li, dt, dd, tr, label, button, .clip), footer :is(p, a, strong)'
/** Where on the screen the eye rests, as a share of its height. */
const LINE = 0.45

type Place = {
  element: Element
  /** The point of the element nearest the line, from its top (0) to its foot (1), and its distance from the line. */
  share: number
  gap: number
  /** How far a pinned scene had played, if the element was in one. Below 0 it had yet to reach the top. */
  played?: number
}

const view = () => document.documentElement
const clamp = (value: number) => Math.max(0, Math.min(1, value))

function stickyParent(element: Element) {
  for (let node: Element | null = element; node && node !== document.body; node = node.parentElement)
    if (getComputedStyle(node).position === 'sticky') return node
}

/** A scene that plays while its track scrolls past. Other sticky elements only ride along, so they mark no place. */
function trackOf(sticky: Element) {
  const track = sticky.parentElement
  return track?.matches('[data-object$="-track"]') ? track : undefined
}

function find(): Place[] {
  const { clientHeight: height, clientWidth: width } = view()
  const line = height * LINE
  const near: (Place & { off: number })[] = []
  for (const element of document.querySelectorAll(CONTENT)) {
    const { top, bottom, left, right, height: tall } = element.getBoundingClientRect()
    if (!tall || bottom < 0 || top > height || right <= 0 || left >= width) continue
    const share = clamp((line - top) / tall)
    const gap = top + share * tall - line
    // Of the elements on the line, the smallest says most exactly where the reader is.
    near.push({ element, share, gap, off: Math.abs(gap) || tall / 1e5 })
  }
  near.sort((a, b) => a.off - b.off)
  const places: Place[] = []
  for (const { element, share, gap } of near) {
    if (!element.checkVisibility?.({ opacityProperty: true, visibilityProperty: true })) continue
    const sticky = stickyParent(element)
    const track = sticky && trackOf(sticky)
    if (sticky && !track) continue
    const box = track?.getBoundingClientRect()
    places.push({ element, share, gap: gap / height, played: box && -box.top / (box.height - height) })
    // The next layout may leave one of them out.
    if (places.length === 4) break
  }
  return places
}

function restore(places: Place[]) {
  const { clientHeight: height } = view()
  for (const { element, share, gap, played } of places) {
    const box = element.getBoundingClientRect()
    if (!element.isConnected || !box.height) continue
    const sticky = stickyParent(element)
    const track = sticky && trackOf(sticky)
    if (sticky && !track) continue
    let by = box.top + share * box.height - height * (LINE + gap)
    if (track) {
      // `data-rest` is the moment at which a scene shows what the flowing layout shows.
      const rest = Number(element.closest<HTMLElement>('[data-rest]')?.dataset.rest ?? 0)
      const { top, height: tall } = track.getBoundingClientRect()
      by = top + (played ?? rest) * (tall - height)
    }
    if (Math.abs(by) > 1) window.scrollBy({ top: by, behavior: 'instant' })
    return
  }
}

/**
 * Turning a phone, resizing a window or changing the language changes the length of the page, and the browser keeps
 * only the distance from its top. This keeps what the reader was looking at where it was on the screen.
 */
export function useKeepPlace(language: string) {
  const keep = useRef<() => void>(undefined)
  const shown = useRef(language)
  useEffect(() => {
    let width = view().clientWidth
    let places: Place[] = []
    let settled = -1
    let timer = 0
    let frame = 0
    let until = 0

    const note = () => {
      // A scroll at a new width is the browser's own, from before the place is restored.
      if (frame || view().clientWidth !== width || Math.abs(window.scrollY - settled) < 2) return
      settled = -1
      places = window.scrollY > 1 ? find() : []
    }
    const scrolled = () => {
      clearTimeout(timer)
      timer = window.setTimeout(note, 80)
    }
    const stop = () => {
      if (!frame) return
      cancelAnimationFrame(frame)
      frame = 0
      width = view().clientWidth
      // Turning back without scrolling returns to the first place, not to one worked out from the turn.
      settled = window.scrollY
    }
    const settle = () => {
      restore(places)
      if (performance.now() > until) stop()
      else frame = requestAnimationFrame(settle)
    }
    const hold = () => {
      if (!places.length) return
      // Media, fonts and pinned scenes take a few frames to reach their new size.
      until = performance.now() + 450
      if (!frame) settle()
    }
    keep.current = hold
    const resized = () => {
      if (view().clientWidth === width && !frame) return
      width = view().clientWidth
      hold()
    }

    window.addEventListener('scroll', scrolled, { passive: true })
    window.addEventListener('resize', resized)
    const own = ['wheel', 'touchmove', 'pointerdown', 'keydown'] as const
    for (const name of own) window.addEventListener(name, stop, { passive: true })
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scrolled)
      window.removeEventListener('resize', resized)
      for (const name of own) window.removeEventListener(name, stop)
    }
  }, [])

  // Before paint, so the text changes in place.
  useLayoutEffect(() => {
    if (shown.current === language) return
    shown.current = language
    keep.current?.()
  }, [language])
}
