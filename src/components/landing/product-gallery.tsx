import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChannelIcon, Pause, Play, type ChannelType } from '@/assets/icons/veil'

type Screen = { file: string; label: string; description: string; channel?: ChannelType }

export default function ProductGallery({
  label,
  screens,
  opening = false,
}: {
  label: string
  screens: readonly Screen[]
  opening?: boolean
}) {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(opening)
  const reduce = useReducedMotion()
  const figure = useRef<HTMLElement>(null)
  const visible = useInView(figure, { amount: 0.35 })
  const selectionId = useId()
  useEffect(() => {
    if (!playing || !visible || reduce) return
    const timer = window.setTimeout(() => {
      setActive(active + 1)
      if (active + 1 === screens.length - 1) setPlaying(false)
    }, 8500)
    return () => window.clearTimeout(timer)
  }, [active, screens.length, playing, visible, reduce])
  const screen = screens[active]
  return (
    <figure className="showcase" ref={figure}>
      <figcaption className="showcase-index">
        <strong>{label}</strong>
        <div className="showcase-controls" role="group" aria-label={label}>
          {screens.map((item, index) => (
            <button
              key={item.file}
              aria-pressed={active === index}
              onClick={() => {
                setActive(index)
                setPlaying(false)
              }}
            >
              {index === active && (
                <motion.span className="selection" layoutId={selectionId} transition={{ duration: 0.28 }} />
              )}
              {item.channel && <ChannelIcon type={item.channel} size={18} />}
              <span>{item.label}</span>
              {active === index && <ArrowRight size={16} />}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={screen.file}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {screen.description}
          </motion.p>
        </AnimatePresence>
        <div className="showcase-actions">
          {['desktop', 'mobile'].map((format) => (
            <a
              key={format}
              className={'full-' + format}
              href={'/tour/' + screen.file + (format === 'mobile' ? '-mobile' : '') + '.webp'}
              target="_blank"
              rel="noreferrer"
              aria-label={'Open full ' + screen.label + ' preview'}
            >
              Full view <ArrowUpRight size={14} />
            </a>
          ))}
          {!reduce && (
            <button
              aria-label={playing ? 'Pause tour' : 'Play tour'}
              onClick={() => {
                if (!playing && active === screens.length - 1) setActive(0)
                setPlaying(!playing)
              }}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
        </div>
      </figcaption>
      <motion.div
        className="showcase-frame"
        initial={{ y: opening ? 0 : 36, opacity: opening ? 1 : 0.7 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        {playing && visible && !reduce && (
          <motion.div
            key={active}
            aria-hidden="true"
            className="screen-timer"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 8.5, ease: 'linear' }}
          />
        )}
        <AnimatePresence initial={false}>
          <motion.picture
            key={screen.file}
            initial={{ opacity: 0, clipPath: reduce ? undefined : 'inset(0 45% 0 0)' }}
            animate={{ opacity: 1, clipPath: reduce ? undefined : 'inset(0 0% 0 0)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <source media="(max-width:720px)" srcSet={'/tour/' + screen.file + '-mobile.webp'} />
            <img alt={screen.description} loading={opening ? 'eager' : 'lazy'} src={'/tour/' + screen.file + '.webp'} />
          </motion.picture>
        </AnimatePresence>
      </motion.div>
    </figure>
  )
}
