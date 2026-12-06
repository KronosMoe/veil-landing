import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, ChannelIcon, ChevronDown, LockKeyhole, Webhook } from '@/assets/icons/veil'
import EditorialShell from '@/components/layout/editorial-shell'
import { FAQS } from '@/content/faq'
import { APP_URL, APPS, CHANNELS, CROSS_SPACE, HERO, INBOX, PRIVATE, SPACE, THEMES } from '@/content/site'
import { CONTACT_PATH, PRIVACY_POLICY_PATH } from '@/constants/routes'
import Clip from './clip'
import '@/styles/veil-landing.css'

const EASE = [0.16, 1, 0.3, 1] as const

/** Scroll progress through `ref`, smoothed so linked values follow the scrollbar without jitter. */
type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset']

function useSmoothScroll(ref: RefObject<HTMLElement | null>, offset: ScrollOffset) {
  const { scrollYProgress } = useScroll({ target: ref, offset })
  return useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
}

/** A heading whose lines rise out of a mask when it first scrolls into view. */
function Title({ lines, level = 2 }: { lines: readonly string[]; level?: 1 | 2 }) {
  const reduce = useReducedMotion()
  const Tag = level === 1 ? motion.h1 : motion.h2
  // The trigger sits on the heading: the lines start clipped by their masks, so they never intersect themselves.
  const trigger = level === 1 ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: true, amount: 0.4 } }
  return (
    <Tag initial={reduce ? false : 'hidden'} {...trigger}>
      {lines.map((line, i) => (
        <span className="line-mask" key={line}>
          <motion.span
            variants={{ hidden: { y: '105%' }, shown: { y: 0 } }}
            transition={{ duration: 0.9, delay: i * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Media that grows into place and loses its tilt as it scrolls toward the middle of the screen. */
function Stage({ children, className = '', tilt = 0 }: { children: ReactNode; className?: string; tilt?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const progress = useSmoothScroll(ref, ['start end', 'start 0.3'])
  const scale = useTransform(progress, [0, 1], [0.86, 1])
  const y = useTransform(progress, [0, 1], [90, 0])
  const rotateX = useTransform(progress, [0, 1], [tilt, 0])
  return (
    <div ref={ref} className={'stage-wrap ' + className}>
      <motion.div className="stage" style={reduce ? undefined : { scale, y, rotateX }}>
        {children}
      </motion.div>
    </div>
  )
}

function Head({ title, body, id }: { title: readonly string[]; body: string; id?: string }) {
  return (
    <div className="head" id={id}>
      <Title lines={title} />
      <motion.p
        initial={{ opacity: 0.4, y: 16, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {body}
      </motion.p>
    </div>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const progress = useSmoothScroll(ref, ['start start', 'end start'])
  const rotateX = useTransform(progress, [0, 0.5], [16, 0])
  const scale = useTransform(progress, [0, 0.5], [0.9, 1])
  const y = useTransform(progress, [0, 0.5], [0, -40])
  return (
    <section className="hero" ref={ref}>
      <div className="head">
        <Title lines={HERO.lines} level={1} />
        <motion.div
          initial={reduce ? false : { opacity: 0.3, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
        >
          <p>{HERO.body}</p>
          <div className="actions">
            <a href={APP_URL} className="editorial-button">
              Open Veil <ArrowUpRight size={16} />
            </a>
            <a href="#space" className="text-link">
              See it work <ArrowDown size={15} />
            </a>
          </div>
        </motion.div>
      </div>
      <div className="hero-window">
        <motion.div
          className="stage"
          initial={reduce ? false : { y: 120, opacity: 0.4 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease: EASE }}
          style={reduce ? undefined : { rotateX, scale, translateY: y }}
        >
          <Clip clip={HERO.clip} eager />
        </motion.div>
      </div>
    </section>
  )
}

/** Desktop: the steps scroll past a pinned frame that swaps its clip. Narrow screens: each step carries its own clip. */
function SpaceStory() {
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const progress = useSmoothScroll(ref, ['start 0.6', 'end 0.6'])
  const step = SPACE.steps[active]
  return (
    <section className="chapter" id="space">
      <Head title={SPACE.title} body={SPACE.body} />
      <div className="story" ref={ref}>
        <div className="story-steps">
          <motion.span aria-hidden="true" className="story-progress" style={{ scaleY: progress }} />
          {SPACE.steps.map((item, i) => (
            <motion.article
              key={item.label}
              className="story-step"
              aria-current={active === i}
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.6 }}
            >
              <h3>
                <ChannelIcon type={item.channel} size={20} />
                {item.label}
              </h3>
              <p>{item.text}</p>
              <Clip clip={item.clip} className="story-inline" />
            </motion.article>
          ))}
        </div>
        <div className="story-pin">
          <div className="stage">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={step.clip.name}
                className="story-frame"
                initial={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)', filter: 'blur(12px)' }}
                animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)', filter: 'blur(0px)' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <Clip clip={step.clip} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function PrivateSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const progress = useSmoothScroll(ref, ['start end', 'end start'])
  const callY = useTransform(progress, [0, 1], [140, -100])
  return (
    <section className="chapter" id="private">
      <Head title={PRIVATE.title} body={PRIVATE.body} />
      <div className="duo" ref={ref}>
        <Stage className="duo-chat" tilt={10}>
          <Clip clip={PRIVATE.chat} />
        </Stage>
        <motion.div className="duo-call" style={reduce ? undefined : { y: callY }}>
          <div className="stage raised">
            <Clip clip={PRIVATE.call} />
          </div>
          <p className="caption">
            <LockKeyhole size={16} /> The chat and the call are end-to-end encrypted.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function InboxSection() {
  return (
    <section className="chapter charcoal" id="inbox">
      <Head title={INBOX.title} body={INBOX.body} />
      <Stage tilt={12}>
        <Clip clip={INBOX.clip} />
      </Stage>
      <ul className="points">
        {INBOX.points.map((point, i) => (
          <motion.li
            key={point.label}
            initial={{ opacity: 0.2, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
          >
            <strong>{point.label}</strong>
            <p>{point.text}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

function ChannelsSection() {
  return (
    <section className="chapter" id="channels">
      <Head title={CHANNELS.title} body={CHANNELS.body} />
      <div className="channels">
        <ul className="channel-types">
          {CHANNELS.types.map((type, i) => (
            <motion.li
              key={type.label}
              initial={{ opacity: 0.15, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.9 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
            >
              <span className="channel-icon">
                <ChannelIcon type={type.channel} size={20} />
              </span>
              <div>
                <strong>{type.label}</strong>
                <p>{type.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
        <Stage tilt={8}>
          <Clip clip={CHANNELS.clip} />
        </Stage>
      </div>
    </section>
  )
}

function Bridge({ progress }: { progress: MotionValue<number> }) {
  const [left, right] = CROSS_SPACE.spaces
  return (
    <div className="bridge" aria-hidden="true">
      <span className="bridge-space">
        <b>{left[0]}</b>
        {left}
      </span>
      <svg viewBox="0 0 400 40" preserveAspectRatio="none">
        <path d="M0 20 H400" className="bridge-track" />
        <motion.path d="M0 20 H400" className="bridge-line" style={{ pathLength: progress }} />
      </svg>
      <motion.span className="bridge-channel" style={{ opacity: progress }}>
        <ChannelIcon type="chat" size={16} />
        {CROSS_SPACE.channel}
      </motion.span>
      <span className="bridge-space">
        <b>{right[0]}</b>
        {right}
      </span>
    </div>
  )
}

function CrossSpaceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const smooth = useSmoothScroll(ref, ['start 0.9', 'start 0.45'])
  const fixed = useMotionValue(1)
  return (
    <section className="chapter" id="cross-space">
      <Head title={CROSS_SPACE.title} body={CROSS_SPACE.body} />
      <div ref={ref}>
        <Bridge progress={reduce ? fixed : smooth} />
      </div>
      <Stage tilt={10}>
        <Clip clip={CROSS_SPACE.clip} />
      </Stage>
    </section>
  )
}

function ThemeSection() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const timer = window.setInterval(() => setActive((i) => (i + 1) % THEMES.themes.length), 1400)
    return () => window.clearInterval(timer)
  }, [reduce])
  return (
    <section className="chapter yours" id="make-it-yours">
      <Head title={THEMES.title} body={THEMES.body} />
      <ul className="swatches" aria-label="Ready-made themes">
        {THEMES.themes.map(([name, color], i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, y: 20, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: i * 0.04, ease: EASE }}
          >
            <span className="swatch" style={{ background: color }}>
              {active === i && <motion.span layoutId="swatch-ring" className="swatch-ring" />}
            </span>
            {name}
          </motion.li>
        ))}
      </ul>
      <Stage tilt={14}>
        <Clip clip={THEMES.clip} />
      </Stage>
    </section>
  )
}

function AppsSection() {
  const names = [...APPS.names, ...APPS.names]
  return (
    <section className="chapter" id="apps">
      <Head title={APPS.title} body={APPS.body} />
      <div className="marquee" aria-label="Apps in the catalogue">
        <ul>
          {names.map((name, i) => (
            <li key={name + i} aria-hidden={i >= APPS.names.length}>
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div className="apps">
        <Stage tilt={10}>
          <Clip clip={APPS.catalogue} />
        </Stage>
        <div className="apps-webhook">
          <Stage tilt={10}>
            <Clip clip={APPS.webhook} />
          </Stage>
          <p className="caption">
            <Webhook size={16} /> {APPS.webhookText}
          </p>
        </div>
      </div>
    </section>
  )
}

export default function VeilLanding() {
  return (
    <EditorialShell className="landing-site">
      <main id="main-content" tabIndex={-1} className="home">
        <Hero />
        <SpaceStory />
        <PrivateSection />
        <InboxSection />
        <ChannelsSection />
        <CrossSpaceSection />
        <ThemeSection />
        <AppsSection />
        <motion.section
          initial={{ opacity: 0.6 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="privacy-band"
          id="privacy"
        >
          <LockKeyhole size={34} />
          <div>
            <h2>End-to-end encrypted</h2>
            <p>
              Private chats, Space chats, calls and meetings are end-to-end encrypted, threads and Cross-Space channels
              included. Whiteboards, tasks and posts are encrypted with keys Veil manages.
            </p>
          </div>
          <Link to={PRIVACY_POLICY_PATH}>
            Privacy notice <ArrowUpRight size={16} />
          </Link>
        </motion.section>
        <section className="faq-band">
          <div>
            <h2>Questions about Veil</h2>
            <Link to={CONTACT_PATH}>
              Ask a person <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="questions">
            {FAQS.map(({ q, a }) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={18} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing" id="begin">
          <Title lines={['Start your Space.']} />
          <div className="closing-actions">
            <a href={APP_URL} className="editorial-button">
              Open Veil <ArrowUpRight size={18} />
            </a>
            <Link to={CONTACT_PATH}>Questions? Write to us</Link>
          </div>
        </section>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          })}
        </script>
      </main>
    </EditorialShell>
  )
}
