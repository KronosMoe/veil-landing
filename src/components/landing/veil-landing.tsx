import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/hooks/use-language'
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, ChannelIcon, ChevronDown, LockKeyhole } from '@/assets/icons/veil'
import EditorialShell from '@/components/layout/editorial-shell'
import { ActionLink, MotionButton } from '@/components/ui/animated-controls'
import Collapse from '@/components/ui/collapse'
import Typography from '@/components/ui/typography'
import { arrive, press, reveal } from '@/lib/landing-motion'
import { enterTransition, exitTransition } from '@/lib/app/motion'
import { FAQS } from '@/content/faq'
import { FAQS_TH } from '@/content/faq-th'
import {
  APPS_TH,
  CHANNELS_TH,
  CROSS_SPACE_TH,
  HERO_TH,
  INBOX_TH,
  PRIVATE_TH,
  SPACE_TH,
  THEMES_TH,
} from '@/content/site-th'
import { APP_URL, APPS, CHANNELS, CROSS_SPACE, HERO, INBOX, PRIVATE, SPACE, THEMES } from '@/content/site'
import { CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH } from '@/constants/routes'
import Clip from './clip'
import '@/styles/veil-landing.css'

/** Scroll progress through `ref`, smoothed so linked values follow the scrollbar without jitter. */
type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset']

function useSmoothScroll(ref: RefObject<HTMLElement | null>, offset: ScrollOffset) {
  const { scrollYProgress } = useScroll({ target: ref, offset })
  return useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
}

function Title({ lines, level = 2 }: { lines: readonly string[]; level?: 1 | 2 }) {
  const Tag = level === 1 ? 'h1' : 'h2'
  return (
    <Typography variant={Tag}>
      {lines.map((line) => (
        <span className="heading-line" key={line}>
          {line}
        </span>
      ))}
    </Typography>
  )
}

function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`stage ${className}`}>{children}</div>
}

function Head({ title, body }: { title: readonly string[]; body: string }) {
  return (
    <div className="head">
      <Title lines={title} />
      <p>{body}</p>
    </div>
  )
}

function Hero() {
  const { t } = useLanguage()
  const hero = t(HERO_TH, HERO)
  return (
    <motion.section className="hero" {...arrive}>
      <div className="head">
        <Title lines={hero.lines} level={1} />
        <div>
          <p>{hero.body}</p>
          <div className="actions">
            <ActionLink href={APP_URL}>
              {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={16} />
            </ActionLink>
            <a href="#space" className="text-link">
              {t('ดูวิธีใช้งาน', 'See it work')} <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </div>
      <Stage>
        <Clip clip={hero.clip} eager />
      </Stage>
    </motion.section>
  )
}

/** Desktop: the steps scroll past a pinned frame that swaps its clip. Narrow screens: each step carries its own clip. */
function SpaceStory() {
  const { t } = useLanguage()
  const space = t(SPACE_TH, SPACE)
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const progress = useSmoothScroll(ref, ['start 0.6', 'end 0.6'])
  const step = space.steps[active]
  return (
    <motion.section {...reveal} className="chapter" id="space">
      <Head title={space.title} body={space.body} />
      <div className="story" ref={ref}>
        <div className="story-steps">
          {!reduce && <motion.span aria-hidden="true" className="story-progress" style={{ scaleY: progress }} />}
          {space.steps.map((item, i) => (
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
          <div
            className="stage"
            style={{ aspectRatio: step.clip.ratio, '--ratio': step.clip.ratio } as React.CSSProperties}
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={step.clip.name}
                className="story-frame"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: enterTransition }}
                exit={{ opacity: 0, transition: exitTransition }}
              >
                <Clip clip={step.clip} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function PrivateSection() {
  const { t } = useLanguage()
  const privateChat = t(PRIVATE_TH, PRIVATE)
  return (
    <motion.section {...reveal} className="chapter" id="private">
      <Head title={privateChat.title} body={privateChat.body} />
      <div className="duo">
        <Stage className="duo-chat">
          <Clip clip={privateChat.chat} />
        </Stage>
        <div className="duo-call">
          <div className="stage raised">
            <Clip clip={privateChat.call} />
          </div>
          <p className="caption">
            <LockKeyhole size={16} />{' '}
            {t('แชทและสายนี้เข้ารหัสจากต้นทางถึงปลายทาง', 'This chat and call are end-to-end encrypted')}
          </p>
        </div>
      </div>
    </motion.section>
  )
}

function InboxSection() {
  const { t } = useLanguage()
  const inbox = t(INBOX_TH, INBOX)
  return (
    <motion.section {...reveal} className="chapter charcoal" id="inbox">
      <Head title={inbox.title} body={inbox.body} />
      <Stage>
        <Clip clip={inbox.clip} />
      </Stage>
      <ul className="points">
        {inbox.points.map((point) => (
          <li key={point.label}>
            <strong>{point.label}</strong>
            <p>{point.text}</p>
          </li>
        ))}
      </ul>
    </motion.section>
  )
}

function ChannelsSection() {
  const { t } = useLanguage()
  const channels = t(CHANNELS_TH, CHANNELS)
  return (
    <motion.section {...reveal} className="chapter" id="channels">
      <Head title={channels.title} body={channels.body} />
      <div className="channels">
        <ul className="channel-types">
          {channels.types.map((type) => (
            <li key={type.label}>
              <span className="channel-icon">
                <ChannelIcon type={type.channel} size={20} />
              </span>
              <div>
                <strong>{type.label}</strong>
                <p>{type.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Stage>
          <Clip clip={channels.clip} />
        </Stage>
      </div>
    </motion.section>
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
  const { t } = useLanguage()
  const crossSpace = t(CROSS_SPACE_TH, CROSS_SPACE)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const smooth = useSmoothScroll(ref, ['start 0.9', 'start 0.45'])
  const fixed = useMotionValue(1)
  return (
    <motion.section {...reveal} className="chapter" id="cross-space">
      <Head title={crossSpace.title} body={crossSpace.body} />
      <div ref={ref}>
        <Bridge progress={reduce ? fixed : smooth} />
      </div>
      <Stage>
        <Clip clip={crossSpace.clip} />
      </Stage>
    </motion.section>
  )
}

function ThemeSection() {
  const { t } = useLanguage()
  const themes = t(THEMES_TH, THEMES)
  return (
    <motion.section {...reveal} className="chapter yours" id="make-it-yours">
      <Head title={themes.title} body={themes.body} />
      <ul className="swatches" aria-label={t('ธีมสำเร็จรูป', 'Ready-made themes')}>
        {themes.themes.map(([name, color]) => (
          <li key={name}>
            <span className="swatch" style={{ background: color }} />
            {name}
          </li>
        ))}
      </ul>
      <Stage>
        <Clip clip={themes.clip} />
      </Stage>
    </motion.section>
  )
}

function AppRail({ names }: { names: readonly string[] }) {
  const { t } = useLanguage()
  const rail = useRef<HTMLDivElement>(null)
  const firstList = useRef<HTMLUListElement>(null)
  const lap = useRef(0)
  const position = useRef(0)
  const hovered = useRef(false)
  const manualUntil = useRef(0)
  const inView = useInView(rail)
  const reduced = useReducedMotion()

  useEffect(() => {
    const list = firstList.current
    if (!list) return
    const measure = () => {
      lap.current = list.getBoundingClientRect().width
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  useAnimationFrame((_, delta) => {
    const viewport = rail.current
    if (!viewport || !lap.current || reduced || !inView || hovered.current) return
    if (document.activeElement === viewport || performance.now() < manualUntil.current) return

    // Keep fractional pixels for a smooth crawl and start from any position the visitor scrolled to.
    if (Math.abs(viewport.scrollLeft - position.current) > 1) position.current = viewport.scrollLeft
    position.current = (position.current + Math.min(delta, 40) * 0.04) % lap.current
    viewport.scrollLeft = position.current
  })

  return (
    <div className="app-strip">
      <div
        ref={rail}
        className="app-rail"
        role="region"
        tabIndex={0}
        aria-label={t('รายชื่อแอปที่เชื่อมต่อได้', 'Apps in the catalogue')}
        onPointerEnter={(event) => {
          hovered.current = event.pointerType === 'mouse'
        }}
        onPointerLeave={() => {
          hovered.current = false
        }}
        onPointerDown={() => {
          manualUntil.current = performance.now() + 3000
        }}
      >
        <ul ref={firstList} className="app-names">
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        {!reduced && (
          <ul className="app-names" aria-hidden="true">
            {names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function AppsSection() {
  const { t } = useLanguage()
  const apps = t(APPS_TH, APPS)
  return (
    <motion.section {...reveal} className="chapter integrations" id="apps">
      <Head title={apps.title} body={apps.body} />
      <AppRail names={apps.names} />
      <Stage className="integration-stage">
        <Clip clip={apps.catalogue} />
      </Stage>
    </motion.section>
  )
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="faq-item">
      <MotionButton
        className="faq-trigger"
        variant="blend"
        color="secondary"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        {...press}
      >
        <span className="faq-label">
          <span>{question}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }}>
            <ChevronDown size={18} aria-hidden="true" />
          </motion.span>
        </span>
      </MotionButton>
      <div id={id}>
        <Collapse open={open}>
          <Typography tone="muted">{answer}</Typography>
        </Collapse>
      </div>
    </div>
  )
}

export default function VeilLanding() {
  const { t, language } = useLanguage()
  const faqs = t(FAQS_TH, FAQS)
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
        <motion.section {...reveal} className="privacy-band" id="privacy">
          <LockKeyhole size={34} />
          <div>
            <h2>{t('การเข้ารหัสจากต้นทางถึงปลายทาง', 'End-to-end encryption')}</h2>
            <p>
              {t(
                'แชทและการโทรส่วนตัว รวมถึงแชทและสื่อประชุมที่ใช้ MLS เข้ารหัสจากต้นทางถึงปลายทาง ไวท์บอร์ด กระดานงาน และโพสต์ใช้คีย์ที่ Veil จัดการ',
                'Private chats and calls use end-to-end encryption, as do chats and meeting media using MLS. Whiteboards, tasks and posts use keys Veil manages.',
              )}
            </p>
          </div>
          <Link to={PRIVACY_POLICY_PATH}>
            {t('ประกาศความเป็นส่วนตัว', 'Privacy notice')} <ArrowUpRight size={16} />
          </Link>
        </motion.section>
        <motion.section {...reveal} className="faq-band">
          <div>
            <h2>{t('คำถามเกี่ยวกับ Veil', 'Questions about Veil')}</h2>
            <Link to={CONTACT_PATH}>
              {t('ถามทีม Veil', 'Ask a person')} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="questions">
            {faqs.map(({ q, a }) => (
              <FaqItem key={q} question={q} answer={a} />
            ))}
          </div>
        </motion.section>
        <motion.section {...reveal} className="closing" id="begin">
          <Title lines={[t('สร้างพื้นที่ทำงานของคุณ', 'Start your Space')]} />
          <div className="closing-actions">
            <ActionLink href={APP_URL} color="secondary">
              {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={18} />
            </ActionLink>
            <Link to={PRICING_PATH}>{t('ดูแพ็กเกจและราคา', 'See plans and pricing')}</Link>
          </div>
        </motion.section>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: language,
            mainEntity: faqs.map(({ q, a }) => ({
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
