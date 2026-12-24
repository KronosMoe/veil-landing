import { AnimatePresence, motion } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { mechanism, timing } from '@/lib/landing-motion'

type Box = { x: number; width: number }

/**
 * The hover tray and the line under the current page. There is one of each, and it slides along the row to the slot
 * it belongs to. With no slot it fades where it is, and later fades in at its new one.
 */
export default function NavMarkers({ hover, current }: { hover: string | null; current: string | null }) {
  const reduced = useLandingReducedMotion()
  const ruler = useRef<HTMLSpanElement>(null)
  const [boxes, setBoxes] = useState<Record<string, Box>>({})

  useLayoutEffect(() => {
    const slots = [...(ruler.current?.parentElement?.querySelectorAll<HTMLElement>('[data-slot-id]') ?? [])]
    const measure = () =>
      setBoxes(
        Object.fromEntries(slots.map((slot) => [slot.dataset.slotId, { x: slot.offsetLeft, width: slot.offsetWidth }])),
      )
    // A slot changes width with the language and when its font arrives.
    const watcher = new ResizeObserver(measure)
    for (const slot of slots) watcher.observe(slot)
    measure()
    return () => watcher.disconnect()
  }, [])

  const marker = (className: string, box?: Box) => (
    <AnimatePresence initial={false}>
      {box && (
        <motion.span
          key={className}
          className={className}
          aria-hidden="true"
          initial={{ ...box, opacity: 0 }}
          animate={{ ...box, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduced ? { duration: 0 } : { default: mechanism, opacity: { duration: timing.base } }}
        />
      )}
    </AnimatePresence>
  )
  return (
    <>
      <span ref={ruler} hidden />
      {marker('nav-tray', hover ? boxes[hover] : undefined)}
      {marker('nav-current', current ? boxes[current] : undefined)}
    </>
  )
}
