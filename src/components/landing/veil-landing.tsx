import { useId, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from '@/assets/icons/veil'
import EditorialShell from '@/components/layout/editorial-shell'
import { ActionLink, MotionButton } from '@/components/ui/animated-controls'
import Collapse from '@/components/ui/collapse'
import Typography from '@/components/ui/typography'
import { CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH } from '@/constants/routes'
import { FAQS } from '@/content/faq'
import { FAQS_TH } from '@/content/faq-th'
import { APP_URL } from '@/content/site'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { useLanguage } from '@/hooks/use-language'
import { useTheme } from '@/hooks/use-theme'
import { press } from '@/lib/landing-motion'
import Hero from './hero'
import AppsSection from './sections/apps'
import ChannelsSection from './sections/channels'
import CrossSpaceSection from './sections/cross-space'
import InboxSection from './sections/inbox'
import { Title } from './sections/parts'
import PrivateSection from './sections/private'
import SpaceSection from './sections/space'
import ThemeSection from './sections/themes'
import SpatialStage from './spatial-stage'
import { VeilLogo } from './veil-logo'
import '@/styles/veil-landing.css'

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
          <motion.span className="key" animate={{ rotate: open ? 180 : 0 }}>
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
  const reduce = useLandingReducedMotion()
  const theme = useTheme()
  return (
    <EditorialShell className="landing-site">
      <main id="main-content" tabIndex={-1} className="home">
        {!reduce && <SpatialStage />}
        <Hero />
        <SpaceSection />
        <PrivateSection />
        <InboxSection />
        <ChannelsSection />
        <CrossSpaceSection />
        <ThemeSection />
        <AppsSection />
        <section className="privacy-band" id="privacy" data-object="privacy">
          <div className="vault" data-object="vault" aria-hidden="true">
            <span>
              <VeilLogo />
            </span>
          </div>
          <div>
            <h2>{t('การเข้ารหัสจากต้นทางถึงปลายทาง', 'End\u2011to\u2011end encryption')}</h2>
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
        </section>
        <section className="faq-band">
          <div>
            <h2>{t('คำถามเกี่ยว\u2060กับ Veil', 'Questions about Veil')}</h2>
            <Link to={CONTACT_PATH}>
              {t('ถามทีม Veil', 'Ask a person')} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="questions">
            {faqs.map(({ q, a }) => (
              <FaqItem key={q} question={q} answer={a} />
            ))}
          </div>
        </section>
        <section className="closing" id="begin" data-object="closing-field">
          <div className="closing-copy">
            <Title lines={[t('สร้างพื้นที่ทำงานของคุณ', 'Start your Space')]} />
            <div className="closing-actions">
              <ActionLink href={APP_URL}>
                {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={18} />
              </ActionLink>
              <Link to={PRICING_PATH}>{t('ดูแพ็กเกจและราคา', 'See plans and pricing')}</Link>
            </div>
          </div>
          <span className="closing-device" data-object="closing" aria-hidden="true">
            <img
              src={`/device/${theme === 'dark' ? 'graphite' : 'pale'}.webp`}
              alt=""
              loading="lazy"
              width={1200}
              height={900}
            />
          </span>
        </section>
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
