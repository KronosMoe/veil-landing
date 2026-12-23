import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/hooks/use-language'
import { ArrowUpRight, ChevronDown, FileText, ShieldCheck } from '@/assets/icons/veil'
import Seo from '@/components/seo'
import { MotionButton, MotionCard } from '@/components/ui/animated-controls'
import Typography from '@/components/ui/typography'
import { arrive, press, reveal } from '@/lib/landing-motion'
import EditorialShell from '@/components/layout/editorial-shell'
import { PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from '@/constants/routes'
import { SUPPORT_EMAIL } from '@/content/site'
import { renderLegalMarkdown } from '@/lib/legal-markdown'

type Props = {
  title: string
  description: string
  path: string
  lastUpdated: string
  summary: ReactNode
  content: string
}

/** Presentation only: the original legal copy and effective dates remain the source of truth. */
export default function LegalLayout({ title, description, path, lastUpdated, summary, content }: Props) {
  const { language, t } = useLanguage()
  const formattedDate = new Intl.DateTimeFormat(language === 'th' ? 'th-TH' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(lastUpdated))
  const privacy = path === PRIVACY_POLICY_PATH
  const Icon = privacy ? ShieldCheck : FileText
  const blocks = content.trim().split(/(?=^### )/m)
  const introduction = blocks.filter((block) => !block.startsWith('### ')).join('\n')
  const sections = blocks
    .filter((block) => block.startsWith('### '))
    .map((block, index) => {
      const newline = block.indexOf('\n')
      return { id: `section-${index + 1}`, title: block.slice(4, newline), body: block.slice(newline + 1) }
    })
  const [contentsOpen, setContentsOpen] = useState(false)
  const [active, setActive] = useState('section-1')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-10% 0px -65% 0px' },
    )
    document.querySelectorAll('.legal-document-section').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [content])

  return (
    <>
      <Seo title={`${title} — Veil`} description={description} path={path} />
      <EditorialShell className="legal-site">
        <motion.main {...arrive} tabIndex={-1} id="main-content">
          <header className="legal-hero">
            <div className="legal-heading-row">
              <div>
                <Icon size={24} />
                <Typography variant="h1">{title}</Typography>
              </div>
              <div className="legal-meta">
                <span>
                  {t('ปรับปรุงล่าสุด', 'Last updated')} <time dateTime={lastUpdated}>{formattedDate}</time>
                </span>
                <Link to={privacy ? TERM_OF_SERVICE_PATH : PRIVACY_POLICY_PATH} className="text-link">
                  {privacy
                    ? t('ข้อกำหนดการให้บริการ', 'Terms of Service')
                    : t('ประกาศความเป็นส่วนตัว', 'Privacy Notice')}{' '}
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </header>
          <div className="legal-reading-layout">
            <aside className="legal-contents">
              <span className="eyebrow">{t('สารบัญ', 'Contents')}</span>
              <MotionButton
                variant="blend"
                color="secondary"
                {...press}
                className="contents-toggle"
                aria-controls="contents-links"
                aria-expanded={contentsOpen}
                onClick={() => setContentsOpen(!contentsOpen)}
              >
                {t('สารบัญ', 'Contents')}{' '}
                <motion.span animate={{ rotate: contentsOpen ? 180 : 0 }}>
                  <ChevronDown size={16} aria-hidden="true" />
                </motion.span>
              </MotionButton>
              <div id="contents-links" className={contentsOpen ? 'is-open' : ''}>
                <nav aria-label={t(`สารบัญ ${title}`, `${title} contents`)}>
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => setContentsOpen(false)}
                      aria-current={active === section.id ? 'location' : undefined}
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
                <a className="text-link" href={`mailto:${SUPPORT_EMAIL}`}>
                  {t('อีเมลถึงทีม Veil', 'Email Veil')} <ArrowUpRight size={14} />
                </a>
              </div>
            </aside>
            <MotionCard className="legal-reading-main" variant="outline" {...reveal}>
              <motion.section {...reveal} className="legal-summary" id="legal-summary">
                <h2>{t('สรุป', 'Summary')}</h2>
                <div>{summary}</div>
                <p className="legal-summary-note">
                  {t('โปรดอ่านรายละเอียดในเอกสารฉบับเต็มด้านล่าง', 'See the full text below for details.')}
                </p>
              </motion.section>
              <article className="legal-document" aria-label={t(`${title}ฉบับเต็ม`, `Full ${title}`)}>
                {introduction && <div className="legal-introduction">{renderLegalMarkdown(introduction)}</div>}
                {sections.map((section) => (
                  <motion.section {...reveal} className="legal-document-section" key={section.id} id={section.id}>
                    <h2>{section.title}</h2>
                    {renderLegalMarkdown(section.body)}
                  </motion.section>
                ))}
              </article>
              <motion.div {...reveal} className="legal-endnote">
                <Icon size={22} />
                <div>
                  <h2>{t('ติดต่อทีม Veil', 'Contact Veil')}</h2>

                  <a className="text-link" href={`mailto:${SUPPORT_EMAIL}`}>
                    {SUPPORT_EMAIL} <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            </MotionCard>
          </div>
        </motion.main>
      </EditorialShell>
    </>
  )
}
