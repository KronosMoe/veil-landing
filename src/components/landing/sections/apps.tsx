import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { APPS } from '@/content/site'
import { APPS_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import Clip from '../clip'
import { Head, Stage } from './parts'

/** Where the lines have become one, as a share of the way to the window. */
const JOIN = 0.68
/** The width of the frame the canvas draws around the window. The line plugs into its edge. */
const FRAME = 12

/** The space between a name and its line. */
const GAP = 14

/**
 * Every line leaves its own name and eases into the same one, so none of them cross. Beside the window they run
 * across; above it, on a narrow screen, they run down.
 */
function wires(starts: number[], width: number, height: number) {
  const count = starts.length
  const down = width > height
  const [reach, spread] = down ? [height, width] : [width, height]
  const length = reach - FRAME
  const point = (along: number, over: number) => (down ? `${over} ${along}` : `${along} ${over}`)
  const middle = spread / 2
  const join = length * JOIN
  return {
    paths: starts.map((start, i) => {
      const from = ((i + 0.5) * spread) / count
      return `M${point(down ? 0 : start, from)} L${point(0, from)} C${point(join * 0.55, from)} ${point(join * 0.45, middle)} ${point(join, middle)} L${point(length, middle)}`
    }),
    trunk: `M${point(join, middle)} L${point(length, middle)}`,
    plug: down
      ? { x: middle - 13, y: length - 9, width: 26, height: 9 }
      : { x: length - 9, y: middle - 13, width: 9, height: 26 },
  }
}

/** The tools on one side, Veil on the other, and everything that arrives coming in on one line. */
export default function AppsSection() {
  const { t } = useLanguage()
  const apps = t(APPS_TH, APPS)
  const ref = useRef<HTMLDivElement>(null)
  const field = useRef<SVGSVGElement>(null)
  const visible = useInView(ref, { amount: 0.1 })
  const reduce = useLandingReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const [size, setSize] = useState({ width: 0, height: 0, starts: [] as number[] })
  const count = apps.names.length

  // Drawn at its real size, so the lines keep their weight and curve at every width.
  useLayoutEffect(() => {
    const svg = field.current
    if (!svg) return
    const names = [...ref.current!.querySelectorAll('li > span')]
    const measure = () => {
      const { left, width, height } = svg.getBoundingClientRect()
      const starts = names.map((name) => name.getBoundingClientRect().right + GAP - left)
      setSize((last) =>
        String(Object.values(last)) === String([width, height, starts]) ? last : { width, height, starts },
      )
    }
    const watcher = new ResizeObserver(measure)
    // A name changes width when its font arrives.
    for (const part of [svg, ...names]) watcher.observe(part)
    return () => watcher.disconnect()
  }, [])

  const { paths, trunk, plug } = wires(size.starts, size.width, size.height)

  return (
    <section className="chapter apps" id="apps" data-object="apps">
      <Head title={apps.title} body={apps.body} />
      <div className="patch" ref={ref} data-live={visible} style={{ '--apps': count } as CSSProperties}>
        <ul aria-label={t('รายชื่อแอปที่เชื่อมต่อได้', 'Apps in the catalogue')} onPointerLeave={() => setActive(null)}>
          {apps.names.map((name, i) => (
            <li key={name} data-active={active === i} onPointerEnter={() => setActive(i)}>
              <span>{name}</span>
            </li>
          ))}
        </ul>
        <svg ref={field} aria-hidden="true">
          {size.width > 0 && (
            <>
              {paths.map((d, i) => (
                <path key={apps.names[i]} d={d} />
              ))}
              <path className="wire-trunk" d={trunk} />
              <rect className="wire-plug" {...plug} rx={2} />
              {active !== null && <path data-active="true" d={paths[active]} />}
              {!reduce &&
                paths.map((d, i) => (
                  // Out of order down the list, so the signals do not read as a scan line.
                  <path
                    key={apps.names[i]}
                    className="wire-signal"
                    d={d}
                    pathLength={1}
                    style={{ animationDelay: `${(((i * 7) % count) / count) * -4.8}s` }}
                  />
                ))}
            </>
          )}
        </svg>
        <Stage name="apps-display">
          <Clip clip={apps.clip} />
        </Stage>
      </div>
    </section>
  )
}
