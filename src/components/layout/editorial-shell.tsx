import { motion, useScroll } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Menu, X } from '@/assets/icons/veil'
import { APP_URL, SOCIAL } from '@/content/site'
import { CONTACT_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from '@/constants/routes'
import ThemeToggle from '../ui/theme-toggle'
import { VeilLogo } from '../landing/veil-logo'

export default function EditorialShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { scrollYProgress } = useScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <div className={`editorial-site ${className}`} id="top">
      <a href="#main-content" className="skip-content">
        Skip to content
      </a>
      <motion.header initial={{ y: -8, opacity: 0.7 }} animate={{ y: 0, opacity: 1 }} className="editorial-header">
        <Link to="/" className="editorial-logo" aria-label="Veil home">
          <VeilLogo />
          <span>veil</span>
        </Link>
        <div className="header-actions">
          <ThemeToggle />
          <a href={APP_URL} className="editorial-button">
            Open Veil <ArrowUpRight size={17} />
          </a>
          <button
            ref={menuButton}
            className="mobile-menu"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav
          className={menuOpen ? 'editorial-nav is-open' : 'editorial-nav'}
          aria-label="Main navigation"
          id="main-navigation"
        >
          {[
            ['#space', 'Spaces'],
            ['#inbox', 'Inbox'],
            ['#channels', 'Channels'],
            ['#apps', 'Apps'],
            ['#privacy', 'Privacy'],
          ].map(([href, label]) => (
            <Link key={href} to={`/${href}`} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <Link to={CONTACT_PATH} onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </nav>
        <motion.div aria-hidden="true" className="page-progress" style={{ scaleX: scrollYProgress }} />
      </motion.header>
      {children}
      <motion.footer initial={{ opacity: 0.7 }} whileInView={{ opacity: 1 }} className="editorial-footer">
        <section className="footer-brand">
          <Link to="/" className="editorial-logo" aria-label="Veil home">
            <VeilLogo />
            <span>veil</span>
          </Link>
          <p>
            Veil is a workspace for conversations, meetings and shared projects. Use it in your browser or on desktop.
          </p>
        </section>
        <nav aria-label="Explore Veil">
          <strong>Explore Veil</strong>
          <Link to="/#space">Spaces</Link>
          <Link to="/#private">Private chat & calls</Link>
          <Link to="/#channels">Channel types</Link>
          <Link to="/#cross-space">Cross-Space</Link>
          <Link to="/#make-it-yours">Themes</Link>
          <Link to="/#apps">Apps</Link>
          <a href={APP_URL}>
            Open Veil <ArrowUpRight size={14} />
          </a>
        </nav>
        <nav aria-label="Information">
          <strong>Information</strong>
          <Link to={PRIVACY_POLICY_PATH}>Privacy notice</Link>
          <Link to={TERM_OF_SERVICE_PATH}>Terms of service</Link>
          <Link to={CONTACT_PATH}>Contact</Link>
          {SOCIAL.map(([network, url]) => (
            <a key={network} href={url} target="_blank" rel="noreferrer">
              {network} <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>
        <div className="footer-base">
          <small>© {new Date().getFullYear()} Veil</small>
          <a href="#top">
            Back to top <ArrowRight className="back-top-icon" size={14} />
          </a>
        </div>
      </motion.footer>
    </div>
  )
}
