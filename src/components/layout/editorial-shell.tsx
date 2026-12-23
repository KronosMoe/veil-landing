import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from '@/assets/icons/veil'
import { SOCIAL, APP_URL } from '@/content/site'
import { CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from '@/constants/routes'
import { useLanguage } from '@/hooks/use-language'
import DropdownSelect from '../ui/dropdown-select'
import { VeilLogo } from '../landing/veil-logo'
import SiteHeader from './site-header'

export default function EditorialShell({ children, className = '' }: { children: ReactNode; className?: string }) {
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
      <SiteHeader />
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
