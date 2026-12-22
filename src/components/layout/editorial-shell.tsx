import { motion, useScroll } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from '@/assets/icons/veil'
import { APP_URL, SOCIAL } from '@/content/site'
import { CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from '@/constants/routes'
import { useLanguage } from '@/hooks/use-language'
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuRoot, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { ActionLink, MotionButton } from '../ui/animated-controls'
import DropdownSelect from '../ui/dropdown-select'
import Button from '../ui/button'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { press, timing } from '@/lib/landing-motion'
import ThemeToggle from '../ui/theme-toggle'
import { VeilLogo } from '../landing/veil-logo'

export default function EditorialShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useLandingReducedMotion()
  const { scrollYProgress } = useScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const [productOpen, setProductOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])
  const { pathname, hash } = useLocation()
  const { language, setLanguage, t } = useLanguage()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <div className={`editorial-site ${className}`} id="top">
      <a href="#main-content" className="skip-content">
        {t('ข้ามไปยังเนื้อหา', 'Skip to content')}
      </a>
      <header className="editorial-header">
        <Link to="/" className="editorial-logo" aria-label={t('หน้าแรก Veil', 'Veil home')}>
          <VeilLogo />
          <span>veil</span>
        </Link>
        <div className="header-actions">
          <ThemeToggle />
          <ActionLink href={APP_URL}>
            {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={17} />
          </ActionLink>
          <MotionButton
            size="icon"
            variant="blend"
            color="secondary"
            {...press}
            ref={menuButton}
            className="mobile-menu"
            aria-label={menuOpen ? t('ปิดเมนู', 'Close navigation') : t('เปิดเมนู', 'Open navigation')}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </MotionButton>
        </div>
        <motion.nav
          initial={false}
          animate={
            menuOpen && !reduced
              ? { opacity: [0.75, 1], clipPath: ['inset(0 0 30% 0)', 'inset(0 0 0% 0)'] }
              : { opacity: 1, clipPath: 'none' }
          }
          transition={{ duration: timing.overlay, ease: timing.ease }}
          className={menuOpen ? 'editorial-nav is-open' : 'editorial-nav'}
          aria-label={t('เมนูหลัก', 'Main navigation')}
          id="main-navigation"
        >
          <DropdownMenuRoot modal={false} onOpenChange={setProductOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="blend" color="secondary" className="editorial-product-trigger">
                {t('ฟีเจอร์', 'Features')}
                <motion.span animate={{ rotate: productOpen ? 180 : 0 }}>
                  <ChevronDown size={14} aria-hidden="true" />
                </motion.span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {[
                ['space', t('พื้นที่ทำงาน', 'Workspaces')],
                ['private', t('แชทและการโทรส่วนตัว', 'Private chat and calls')],
                ['inbox', t('กล่องข้อความ', 'Inbox')],
                ['channels', t('ประเภทช่อง', 'Channel types')],
                ['cross-space', t('แชร์ช่องข้ามพื้นที่ทำงาน', 'Cross-Space channels')],
                ['apps', t('แอปที่เชื่อมต่อได้', 'Integrations')],
              ].map(([section, name]) => (
                <DropdownMenuItem key={section} asChild>
                  <Link to={`/#${section}`} onClick={() => setMenuOpen(false)}>
                    {name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenuRoot>
          <NavLink to={PRICING_PATH} onClick={() => setMenuOpen(false)}>
            {t('ราคา', 'Pricing')}
          </NavLink>
          <NavLink to={CONTACT_PATH} onClick={() => setMenuOpen(false)}>
            {t('ติดต่อ', 'Contact')}
          </NavLink>
        </motion.nav>
        {!reduced && <motion.div aria-hidden="true" className="page-progress" style={{ scaleX: scrollYProgress }} />}
      </header>
      {children}
      <footer className="editorial-footer">
        <section className="footer-brand">
          <Link to="/" className="editorial-logo" aria-label={t('หน้าแรก Veil', 'Veil home')}>
            <VeilLogo />
            <span>veil</span>
          </Link>
          <p>
            {t(
              'Veil รวมแชท ประชุม และงานของทีมไว้ในพื้นที่ทำงาน ใช้ผ่านเบราว์เซอร์หรือแอปเดสก์ท็อปได้',
              'Veil brings chat, meetings and shared projects into one Space. Use it in your browser or on desktop.',
            )}
          </p>
        </section>
        <nav aria-label={t('ทำความรู้จัก Veil', 'Explore Veil')}>
          <strong>{t('ทำความรู้จัก Veil', 'Explore Veil')}</strong>
          <Link to="/#space">{t('พื้นที่ทำงาน', 'Spaces')}</Link>
          <Link to="/#private">{t('แชทและการโทรส่วนตัว', 'Private chat & calls')}</Link>
          <Link to="/#channels">{t('ประเภทช่อง', 'Channel types')}</Link>
          <Link to="/#cross-space">{t('แชร์ช่องข้ามพื้นที่ทำงาน', 'Cross-Space')}</Link>
          <Link to="/#make-it-yours">{t('ธีม', 'Themes')}</Link>
          <Link to="/#apps">{t('แอป', 'Apps')}</Link>
          <a href={APP_URL}>
            {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={14} />
          </a>
        </nav>
        <nav aria-label={t('ข้อมูล', 'Information')}>
          <strong>{t('ข้อมูล', 'Information')}</strong>
          <Link to={PRICING_PATH}>{t('แพ็กเกจและราคา', 'Plans and pricing')}</Link>
          <Link to={PRIVACY_POLICY_PATH}>{t('ประกาศความเป็นส่วนตัว', 'Privacy notice')}</Link>
          <Link to={TERM_OF_SERVICE_PATH}>{t('ข้อกำหนดการให้บริการ', 'Terms of service')}</Link>
          <Link to={CONTACT_PATH}>{t('ติดต่อ', 'Contact')}</Link>
          {SOCIAL.map(([network, url]) => (
            <a key={network} href={url} target="_blank" rel="noreferrer">
              {network} <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>
        <div className="footer-base">
          <div className="footer-language">
            <DropdownSelect
              value={language}
              onChange={setLanguage}
              label={t('ภาษา', 'Language')}
              ariaLabel={t('เลือกภาษา ภาษาไทย', 'Choose language English')}
              options={[
                { value: 'th', label: 'ภาษาไทย' },
                { value: 'en', label: 'English' },
              ]}
            />
          </div>
          <small>© {new Date().getFullYear()} Veil</small>
          <a href="#top">
            {t('กลับด้านบน', 'Back to top')} <ArrowRight className="back-top-icon" size={14} />
          </a>
        </div>
      </footer>
    </div>
  )
}
