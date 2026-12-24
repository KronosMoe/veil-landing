import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, type Variants } from 'framer-motion'
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from '@/assets/icons/veil'
import { APP_URL } from '@/content/site'
import { CONTACT_PATH, PRICING_PATH } from '@/constants/routes'
import { useCompactNav } from '@/hooks/use-compact-nav'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { useLanguage } from '@/hooks/use-language'
import { disclosureMotion, EASE, scrimMotion, stateTransition } from '@/lib/app/motion'
import { mechanism, press, timing } from '@/lib/landing-motion'
import { VeilLogo } from '../landing/veil-logo'
import NavMarkers from './nav-markers'
import { ActionLink, MotionButton } from '../ui/animated-controls'
import Button from '../ui/button'
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuRoot, DropdownMenuTrigger } from '../ui/dropdown-menu'
import LanguageMenu from '../ui/language-menu'
import ThemeToggle from '../ui/theme-toggle'

const SECTION_IDS = ['space', 'private', 'inbox', 'channels', 'cross-space', 'make-it-yours', 'apps']
const introKey = 'veil-landing-nav'

/** The header arrives once per visit, a part at a time, from the edge it is attached to. */
const part: Variants = {
  start: { opacity: 0, y: -8 },
  ready: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: timing.overlay, delay: 0.08 + i * 0.06, ease: timing.ease },
  }),
}

/** The menu sheet opens by a wipe, then its rows follow one after another. */
const sheet: Variants = {
  closed: {
    clipPath: 'inset(0 0 100% 0)',
    transition: { duration: timing.exit, ease: EASE.exit, staggerChildren: 0.02, staggerDirection: -1 },
  },
  open: {
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: timing.layout, ease: timing.ease, delayChildren: 0.12, staggerChildren: 0.05 },
  },
}
const row: Variants = {
  closed: { opacity: 0, y: 12, transition: { duration: timing.fast } },
  open: { opacity: 1, y: 0, transition: { duration: timing.overlay, ease: timing.ease } },
}
const rule: Variants = {
  closed: { scaleX: 0 },
  open: { scaleX: 1, transition: { duration: timing.layout, ease: timing.ease } },
}
const fade: Variants = { closed: { opacity: 0 }, open: { opacity: 1 } }

function useIntro(reduced: boolean) {
  const [play] = useState(() => {
    if (reduced || location.hash) return false
    try {
      return !sessionStorage.getItem(introKey)
    } catch {
      return false
    }
  })
  useEffect(() => {
    if (!play) return
    try {
      sessionStorage.setItem(introKey, '1')
    } catch {
      // The header also works with storage disabled.
    }
  }, [play])
  return play
}

/** Which product section the reader is in, so the nav can say where they are. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    if (!enabled) return
    const inView = new Set<string>()
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target.id)
          else inView.delete(entry.target.id)
        }
        setActive(SECTION_IDS.find((id) => inView.has(id)) ?? null)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of SECTION_IDS) {
      const section = document.getElementById(id)
      if (section) watcher.observe(section)
    }
    return () => {
      watcher.disconnect()
      setActive(null)
    }
  }, [enabled])
  return enabled ? active : null
}

function Bars({ open, reduced }: { open: boolean; reduced: boolean }) {
  if (reduced) return open ? <X size={20} /> : <Menu size={20} />
  const transition = { duration: timing.overlay, ease: timing.ease }
  return (
    <span className="bars" aria-hidden="true">
      <motion.span animate={{ y: open ? 6 : 0, rotate: open ? 45 : 0 }} transition={transition} />
      <motion.span animate={{ scaleX: open ? 0 : 1, opacity: open ? 0 : 1 }} transition={transition} />
      <motion.span animate={{ y: open ? -6 : 0, rotate: open ? -45 : 0 }} transition={transition} />
    </span>
  )
}

/** One header for every page, so its parts can move from one page's state to the next. */
export default function SiteHeader() {
  const reduced = useLandingReducedMotion()
  const compact = useCompactNav()
  const intro = useIntro(reduced)
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, mechanism)
  const [stage, setStage] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [featuresOpen, setFeaturesOpen] = useState(false)
  const [hot, setHot] = useState<string | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  /** Set when the pointer closed the menu by moving on, so focus does not call it back. */
  const movedOn = useRef(false)
  const open = menuOpen && compact
  const section = useActiveSection(pathname === '/')

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (y > 240) setStage(2)
    else if (y > 8) setStage(1)
    else setStage(0)
  })

  useEffect(() => {
    if (!compact) setMenuOpen(false)
  }, [compact])

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.documentElement.style.overflow = overflow
    }
  }, [open])

  const sections = [
    ['space', t('Space', 'Space')],
    ['private', t('แชทและการโทรส่วนตัว', 'Private chat and calls')],
    ['inbox', t('Inbox', 'Inbox')],
    ['channels', t('ประเภทแชนเนล', 'Channel types')],
    ['cross-space', t('แชนเนล Cross-Space', 'Cross-Space channels')],
    ['apps', t('แอปที่เชื่อมต่อได้', 'Integrations')],
  ]
  const features = t('ฟีเจอร์', 'Features')
  const pricing = t('ราคา', 'Pricing')
  const contact = t('ติดต่อ', 'Contact')
  const close = () => setMenuOpen(false)
  const lit = hot ?? (featuresOpen ? 'features' : null)
  const page = { [PRICING_PATH]: 'pricing', [CONTACT_PATH]: 'contact' }[pathname]
  const current = page ?? (section && 'features')

  function slot(id: string, index: number, children: ReactNode) {
    return (
      <motion.div
        variants={part}
        custom={index}
        className="nav-slot"
        data-slot-id={id}
        onPointerEnter={() => {
          setHot(id)
          if (id === 'features' || !featuresOpen) return
          movedOn.current = true
          setFeaturesOpen(false)
        }}
        onFocus={(event) => {
          if (event.target.matches(':focus-visible')) setHot(id)
        }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.header className="editorial-header" data-stage={stage} initial={intro ? 'start' : false} animate="ready">
      <motion.div variants={part} custom={0}>
        <Link to="/" className="editorial-logo" aria-label={t('หน้าแรก Veil', 'Veil home')}>
          <VeilLogo />
          <span className="logo-word">veil</span>
        </Link>
      </motion.div>
      <div className="header-actions">
        {!compact && (
          <motion.div variants={part} custom={4}>
            <LanguageMenu />
          </motion.div>
        )}
        <motion.div variants={part} custom={4}>
          <ThemeToggle />
        </motion.div>
        <motion.div variants={part} custom={5}>
          <ActionLink href={APP_URL}>
            {t('เปิด Veil', 'Open Veil')}
            <ArrowUpRight size={17} aria-hidden="true" />
          </ActionLink>
        </motion.div>
        {compact && (
          <MotionButton
            size="icon"
            variant="blend"
            color="secondary"
            {...press}
            ref={menuButton}
            className="mobile-menu"
            aria-label={open ? t('ปิดเมนู', 'Close navigation') : t('เปิดเมนู', 'Open navigation')}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!open)}
          >
            <Bars open={open} reduced={reduced} />
          </MotionButton>
        )}
      </div>
      {compact ? (
        <AnimatePresence>
          {open && (
            <>
              <motion.div key="scrim" className="nav-scrim" {...scrimMotion} onClick={close} aria-hidden="true" />
              <motion.nav
                key="sheet"
                id="main-navigation"
                className="nav-sheet"
                aria-label={t('เมนูหลัก', 'Main navigation')}
                variants={reduced ? fade : sheet}
                initial="closed"
                animate="open"
                exit="closed"
              >
                <motion.div variants={row}>
                  <motion.span variants={rule} className="sheet-rule" aria-hidden="true" />
                  <button
                    type="button"
                    className="sheet-row"
                    aria-expanded={featuresOpen}
                    onClick={() => setFeaturesOpen(!featuresOpen)}
                  >
                    {features}
                    <motion.span animate={{ rotate: featuresOpen ? 180 : 0 }} transition={stateTransition}>
                      <ChevronDown size={16} aria-hidden="true" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {featuresOpen && (
                      <motion.div className="sheet-sub" {...disclosureMotion(reduced)}>
                        {sections.map(([id, name], i) => (
                          <motion.div
                            key={id}
                            initial={{ opacity: 0, x: reduced ? 0 : -8 }}
                            animate={{
                              opacity: 1,
                              x: 0,
                              transition: { duration: timing.overlay, delay: 0.06 + i * 0.04, ease: timing.ease },
                            }}
                          >
                            <Link to={`/#${id}`} aria-current={section === id ? 'location' : undefined} onClick={close}>
                              {name}
                            </Link>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
                {[
                  [PRICING_PATH, pricing],
                  [CONTACT_PATH, contact],
                ].map(([to, label]) => (
                  <motion.div key={to} variants={row}>
                    <motion.span variants={rule} className="sheet-rule" aria-hidden="true" />
                    <NavLink to={to} className="sheet-row" onClick={close}>
                      {label}
                      <ArrowRight size={16} aria-hidden="true" />
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div variants={row}>
                  <motion.span variants={rule} className="sheet-rule" aria-hidden="true" />
                  <div className="sheet-row">
                    {t('ภาษา', 'Language')}
                    <LanguageMenu />
                  </div>
                </motion.div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      ) : (
        <nav
          className="editorial-nav"
          aria-label={t('เมนูหลัก', 'Main navigation')}
          id="main-navigation"
          onPointerLeave={() => setHot(null)}
          onBlur={(event: FocusEvent<HTMLElement>) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHot(null)
          }}
        >
          <NavMarkers hover={lit} current={current} />
          {slot(
            'features',
            1,
            <DropdownMenuRoot modal={false} open={featuresOpen} onOpenChange={setFeaturesOpen}>
              <DropdownMenuTrigger asChild>
                <Button unstyled className="editorial-product-trigger">
                  {features}
                  <motion.span animate={{ rotate: featuresOpen ? 180 : 0 }} transition={stateTransition}>
                    <ChevronDown size={14} aria-hidden="true" />
                  </motion.span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                onCloseAutoFocus={(event) => {
                  if (movedOn.current) event.preventDefault()
                  movedOn.current = false
                }}
              >
                {sections.map(([id, name]) => (
                  <DropdownMenuItem key={id} asChild>
                    <Link to={`/#${id}`} aria-current={section === id ? 'location' : undefined}>
                      {name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenuRoot>,
          )}
          {slot('pricing', 2, <NavLink to={PRICING_PATH}>{pricing}</NavLink>)}
          {slot('contact', 3, <NavLink to={CONTACT_PATH}>{contact}</NavLink>)}
        </nav>
      )}
      {!reduced && <motion.div aria-hidden="true" className="page-progress" style={{ scaleX: progress }} />}
    </motion.header>
  )
}
