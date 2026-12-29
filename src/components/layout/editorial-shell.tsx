import { useEffect, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from '@/assets/icons/veil'
import { SOCIAL, APP_URL } from '@/content/site'
import { CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from '@/constants/routes'
import { useKeepPlace } from '@/hooks/use-keep-place'
import { useLanguage } from '@/hooks/use-language'
import { VeilLogo } from '../landing/veil-logo'
import { timing } from '@/lib/landing-motion'

/** Where to scroll for an element once its page has settled. Offsets leave out the rise that content arrives with. */
function restingTop(element: HTMLElement) {
  let top = -parseFloat(getComputedStyle(element).scrollMarginTop)
  for (let node: Element | null = element; node instanceof HTMLElement; node = node.offsetParent) top += node.offsetTop
  return top
}

/** A page and its footer. The header stands outside, in App, and stays while pages change under it. */
export default function EditorialShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { pathname, hash, key } = useLocation()
  const { t, language } = useLanguage()
  useKeepPlace(language)
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) window.scrollTo(0, restingTop(target))
    else if (!hash) window.scrollTo(0, 0)
    // `key` is new for every click, so a link to the section already in the address still goes there.
  }, [pathname, hash, key])
  return (
    <motion.div
      className={className}
      // Opacity alone: a transform would unpin the scenes that hold still while the page scrolls.
      // The first page of a visit is there at once.
      initial={key === 'default' ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: timing.overlay, ease: timing.ease }}
    >
      {children}
      <footer className="editorial-footer">
        <section className="footer-brand">
          <Link to="/" className="editorial-logo" aria-label={t('หน้าแรก Veil', 'Veil home')}>
            <VeilLogo />
            <span>veil</span>
          </Link>
          <p>
            {t(
              'Veil รวมแชท ประชุม และงานของทีมไว้ในที่เดียว ใช้ผ่านเบราว์เซอร์ได้',
              'Veil brings chat, meetings and shared projects into one Space. Use it in your browser.',
            )}
          </p>
        </section>
        <nav aria-label={t('ทำความรู้จัก Veil', 'Explore Veil')}>
          <strong>{t('ทำความรู้จัก Veil', 'Explore Veil')}</strong>
          <Link to="/#space">{t('Space', 'Spaces')}</Link>
          <Link to="/#private">{t('แชทและการโทรส่วนตัว', 'Private chat & calls')}</Link>
          <Link to="/#channels">{t('ประเภทแชนเนล', 'Channel types')}</Link>
          <Link to="/#cross-space">{t('Cross-Space', 'Cross-Space')}</Link>
          <Link to="/#make-it-yours">{t('ธีม', 'Themes')}</Link>
          <Link to="/#apps">{t('แอป', 'Apps')}</Link>
          <a href={APP_URL}>
            {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={14} />
          </a>
        </nav>
        <nav aria-label={t('ข้อมูล', 'Information')}>
          <strong>{t('ข้อมูล', 'Information')}</strong>
          <Link to={PRICING_PATH}>{t('แพ็กเกจและราคา', 'Plans and pricing')}</Link>
          <Link to="/blog/releases">{t('อัปเดต Veil', 'Release notes')}</Link>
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
          <small>© {new Date().getFullYear()} Veil</small>
          <a href="#top">
            {t('กลับด้านบน', 'Back to top')} <ArrowRight className="back-top-icon" size={14} />
          </a>
        </div>
      </footer>
    </motion.div>
  )
}
