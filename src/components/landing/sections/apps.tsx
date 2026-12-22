import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { APPS } from '@/content/site'
import { APPS_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import Clip from '../clip'
import { Head, Stage } from './parts'

const ROW = 20

/** Every input keeps its own lane, then turns once into the bundle that reaches the Space. */
function wire(i: number, count: number) {
  const y = (i + 0.5) * ROW
  const middle = (count * ROW) / 2
  const lane = middle + (i - (count - 1) / 2) * 3
  const reach = 96 - Math.abs(i - (count - 1) / 2) * 13
  return `M0 ${y} H${reach} L${reach + 34} ${lane} H200`
}

/** A patch field: the tools on the left, one lit path at a time, and Veil at the other end. */
export default function AppsSection() {
  const { t } = useLanguage()
  const apps = t(APPS_TH, APPS)
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { amount: 0.3 })
  const reduce = useLandingReducedMotion()
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)
  const count = apps.names.length

  useEffect(() => {
    if (!visible || reduce || held) return
    const timer = setInterval(() => {
      // Step through the list out of order, so signals do not read as a scan line.
      if (!document.hidden) setActive((current) => (current + 5) % count)
    }, 1700)
    return () => clearInterval(timer)
  }, [visible, reduce, held, count])

  return (
    <section className="chapter apps" id="apps" data-object="apps">
      <Head title={apps.title} body={apps.body} />
      <div className="patch" ref={ref}>
        <ul aria-label={t('รายชื่อแอปที่เชื่อมต่อได้', 'Apps in the catalogue')} onPointerLeave={() => setHeld(false)}>
          {apps.names.map((name, i) => (
            <li
              key={name}
              data-active={active === i}
              onPointerEnter={() => {
                setHeld(true)
                setActive(i)
              }}
            >
              {name}
            </li>
          ))}
        </ul>
        <svg viewBox={`0 0 200 ${count * ROW}`} preserveAspectRatio="none" aria-hidden="true">
          {apps.names.map((name, i) => (
            <path key={name} d={wire(i, count)} />
          ))}
          {!reduce && (
            <motion.path
              key={active}
              className="wire-signal"
              d={wire(active, count)}
              initial={{ pathLength: 0.16, pathOffset: -0.16 }}
              animate={{ pathOffset: 1 }}
              transition={{ duration: 1.2, ease: 'linear' }}
            />
          )}
        </svg>
        <Stage name="apps-display">
          <Clip clip={apps.clip} />
        </Stage>
      </div>
    </section>
  )
}
