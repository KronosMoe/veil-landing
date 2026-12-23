import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Plus } from '@/assets/icons/veil'
import { ActionLink } from '@/components/ui/animated-controls'
import { APP_URL, CHANNELS, HERO } from '@/content/site'
import { CHANNELS_TH, HERO_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { useMedia } from '@/hooks/use-media'
import { useTheme } from '@/hooks/use-theme'
import { detents, settle, shutter, timing } from '@/lib/landing-motion'
import { heroPose, PINNED } from './choreography'
import Clip from './clip'
import { VeilLogo } from './veil-logo'
import '@/styles/hero.css'

const introKey = 'veil-landing-intro'
const nowhere = { x: 0, y: 0, width: 1 }

function useIntro(reduce: boolean) {
  const [play] = useState(() => {
    if (reduce || location.hash) return false
    try {
      return !sessionStorage.getItem(introKey)
    } catch {
      return false
    }
  })
  useEffect(() => {
    if (play) {
      try {
        sessionStorage.setItem(introKey, '1')
      } catch {
        // The page also works with storage disabled.
      }
    }
  }, [play])
  return play && !reduce
}

/** The wordmark switches on in the header's own position, one column at a time, then its indicator goes out. */
function PowerOn() {
  return (
    <motion.div
      className="power-on"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.05, duration: timing.overlay }}
    >
      <motion.span
        className="power-mark"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 0.5, ease: detents(9) }}
      >
        <VeilLogo />
        veil
      </motion.span>
      <motion.i
        animate={{ opacity: [0, 1, 1, 0, 1] }}
        transition={{ duration: 0.7, delay: 0.3, times: [0, 0.01, 0.5, 0.51, 1], ease: 'linear' }}
      />
    </motion.div>
  )
}

function Annotations() {
  const { t } = useLanguage()
  const types = t(CHANNELS_TH, CHANNELS).types.filter(
    (item) => item.channel === 'chat' || item.channel === 'whiteboard',
  )
  const [active, setActive] = useState<number>()
  const [pinned, setPinned] = useState<number>()
  const id = useId()
  const close = useCallback(() => {
    setActive(undefined)
    setPinned(undefined)
  }, [])
  const selected = pinned ?? active
  useEffect(() => {
    if (selected === undefined) return
    // A mouse hover can open the note without moving keyboard focus.
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [selected, close])
  return (
    <div className="annotations">
      {types.map((item, index) => {
        const open = selected === index
        return (
          <div
            key={item.channel}
            className={`annotation pin-${item.channel}`}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setActive(index)
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse' && !e.currentTarget.matches(':focus-within')) close()
            }}
          >
            <button
              type="button"
              aria-label={item.label}
              aria-expanded={open}
              aria-controls={id + index}
              aria-describedby={open ? id + index : undefined}
              onFocus={(event) => {
                if (event.target.matches(':focus-visible')) setActive(index)
              }}
              onBlur={close}
              onClick={() => {
                if (pinned === index) close()
                else setPinned(index)
              }}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
            <div id={id + index} className="annotation-panel">
              <AnimatePresence>
                {open && (
                  <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <strong>{item.label}</strong>
                    <p>{item.text}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/**
 * The headline frames the device. Scrolling opens the device and its display
 * becomes the product recording, which then sits in the same frame.
 */
export default function Hero() {
  const { t } = useLanguage()
  const hero = t(HERO_TH, HERO)
  const theme = useTheme()
  const reduce = useLandingReducedMotion()
  const pinned = useMedia(PINNED)
  const intro = useIntro(reduce)
  const track = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const [live, setLive] = useState(false)
  const read = (progress: number) => heroPose(pinned ? progress : 0, nowhere, nowhere)
  useMotionValueEvent(scrollYProgress, 'change', (progress) => setLive(read(progress).live))
  const copy = useTransform(scrollYProgress, (progress) => read(progress).copy)
  const settled = useTransform(scrollYProgress, (progress) => read(progress).settle)
  // Faded copy leaves the tab order, so focus never lands on something invisible.
  const visibility = useTransform(copy, (value) => (value < 0.02 ? 'hidden' : 'visible'))
  const left = useTransform(copy, (value) => `${(value - 1) * 9}vw`)
  const right = useTransform(copy, (value) => `${(1 - value) * 9}vw`)
  const start = intro ? 'start' : false
  return (
    <motion.section className="hero" ref={track} data-object="hero-track" initial={start} animate="ready">
      <motion.div
        className="hero-scene"
        data-object="hero-scene"
        data-live={!pinned || live}
        style={{ '--settle': settled } as React.CSSProperties}
      >
        {intro && <PowerOn />}
        <motion.h1 style={{ opacity: copy }}>
          {hero.lines.map((line, i) => (
            <motion.span key={line} style={{ x: i ? right : left }}>
              <motion.span className="shutter" custom={i + 2} variants={shutter}>
                {i > 0 && ' '}
                {line}
              </motion.span>
            </motion.span>
          ))}
        </motion.h1>
        <motion.div className="hero-copy" style={{ opacity: copy, visibility }}>
          <motion.p custom={4} variants={settle}>
            {hero.body}
          </motion.p>
          <motion.div className="actions" custom={5} variants={settle}>
            <ActionLink href={APP_URL}>
              {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={18} />
            </ActionLink>
            <a href="#space" className="text-link">
              {t('ดูวิธีใช้งาน', 'See it work')} <ArrowDown size={16} />
            </a>
          </motion.div>
        </motion.div>
        <motion.div className="scroll-cue" aria-hidden="true" style={{ opacity: copy, visibility }}>
          <ArrowDown strokeWidth={1.5} />
        </motion.div>
        <div className="hero-rest" data-object="hero-rest" aria-hidden="true">
          <img src={`/device/${theme === 'dark' ? 'graphite' : 'pale'}.webp`} alt="" width={1200} height={900} />
        </div>
        <div className="hero-stage" data-object="hero-stage">
          <Clip clip={hero.clip} eager />
          <Annotations />
        </div>
      </motion.div>
    </motion.section>
  )
}
