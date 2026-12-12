import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type FormEvent } from 'react'
import { Check, Copy, Send } from '@/assets/icons/veil'
import Seo from '@/components/seo'
import EditorialShell from '@/components/layout/editorial-shell'
import { MotionButton, MotionCard, MotionInput, MotionTextArea } from '@/components/ui/animated-controls'
import Typography from '@/components/ui/typography'
import { arrive, press } from '@/lib/landing-motion'
import { noticeMotion } from '@/lib/app/motion'
import { CONTACT_PATH } from '@/constants/routes'
import { ROUTE_META } from '@/content/route-meta'
import { CONTACT_TOPICS, LEGAL_CONTACT, SOCIAL, SUPPORT_EMAIL } from '@/content/site'

import { CONTACT_TOPICS_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'

// There is no mail backend: the form writes the email and hands it to the visitor's own mail app.
function mailto(form: HTMLFormElement) {
  const field = (name: string) => String(new FormData(form).get(name) ?? '').trim()
  const body = `${field('message')}\n\n${field('name')} <${field('email')}>`
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(field('topic'))}&body=${encodeURIComponent(body)}`
}

type ActionState = 'idle' | 'working' | 'done' | 'error'

export default function Contact() {
  const { language, t } = useLanguage()
  const legalContact = LEGAL_CONTACT[language]
  const meta = ROUTE_META[CONTACT_PATH]
  const [opened, setOpened] = useState(false)
  const [draftState, setDraftState] = useState<ActionState>('idle')
  const [copyState, setCopyState] = useState<ActionState>('idle')

  useEffect(() => {
    if (draftState !== 'done' && copyState !== 'done') return
    const timer = window.setTimeout(() => {
      setDraftState((state) => (state === 'done' ? 'idle' : state))
      setCopyState((state) => (state === 'done' ? 'idle' : state))
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [draftState, copyState])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (draftState === 'working' || draftState === 'done') return
    const draft = mailto(event.currentTarget)
    setDraftState('working')
    // Paint the pending state before the browser starts handling the external mailto link.
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    window.location.href = draft
    setOpened(true)
    setDraftState('done')
  }

  const copy = async () => {
    setCopyState('working')
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL)
      setCopyState('done')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <EditorialShell>
      <Seo
        title={t(meta.th.title, meta.en.title)}
        description={t(meta.th.description, meta.en.description)}
        path={CONTACT_PATH}
      />
      <main className="contact" id="main-content" tabIndex={-1}>
        <motion.div className="contact-intro" {...arrive}>
          <Typography variant="h1">{t('ติดต่อ Veil', 'Write to Veil')}</Typography>
          <p>
            {t(
              'สอบถามเรื่องบัญชี การใช้งาน แพ็กเกจ การคืนเงิน หรือข้อมูลส่วนบุคคล ทีม Veil จะตอบกลับทางอีเมล',
              'Contact us about your account, a problem with Veil, billing, refunds or your personal data. We’ll reply by email.',
            )}
          </p>
          <dl className="contact-ways">
            <div>
              <dt>{t('อีเมล', 'Email')}</dt>
              <dd>
                <a href={'mailto:' + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
                <MotionButton
                  size="icon"
                  variant="blend"
                  color="secondary"
                  {...press}
                  type="button"
                  className="contact-copy"
                  aria-label={
                    copyState === 'done'
                      ? t('คัดลอกอีเมลแล้ว', 'Email address copied')
                      : t('คัดลอกอีเมล', 'Copy email address')
                  }
                  loading={copyState === 'working'}
                  loadingLabel={t('กำลังคัดลอกอีเมล', 'Copying email address')}
                  success={copyState === 'done'}
                  successLabel=""
                  onClick={() => void copy()}
                >
                  <Copy size={16} aria-hidden="true" />
                </MotionButton>
              </dd>
            </div>
            {copyState === 'error' && (
              <div role="status" className="contact-copy-error">
                {t(
                  'คัดลอกอัตโนมัติไม่ได้ โปรดเลือกและคัดลอกอีเมลด้านบน',
                  'Could not copy automatically. Select and copy the email address above.',
                )}
              </div>
            )}
            {SOCIAL.map(([network, url]) => (
              <div key={network}>
                <dt>{network}</dt>
                <dd>
                  <a href={url} target="_blank" rel="noreferrer">
                    {network === 'Instagram' ? '@veil.in.th' : 'Veil App'}
                  </a>
                </dd>
              </div>
            ))}
            <div className="contact-postal">
              <dt>{t('ที่อยู่ทางไปรษณีย์', 'Postal address')}</dt>
              <dd>
                <address>
                  <strong>{legalContact.name}</strong>
                  {legalContact.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </dd>
            </div>
          </dl>
        </motion.div>

        <MotionCard {...arrive}>
          <form className="contact-form" onSubmit={(event) => void submit(event)}>
            <div className="contact-row">
              <label className="field">
                {t('ชื่อ', 'Name')}
                <MotionInput
                  whileFocus={{ borderColor: 'var(--link)' }}
                  size="md"
                  className="w-full"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={80}
                />
              </label>
              <label className="field">
                {t('อีเมล', 'Email')}
                <MotionInput
                  whileFocus={{ borderColor: 'var(--link)' }}
                  size="md"
                  className="w-full"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={120}
                />
              </label>
            </div>
            <fieldset className="topics">
              <legend>{t('หัวข้อที่ต้องการติดต่อ', 'What is it about?')}</legend>
              {t(CONTACT_TOPICS_TH, CONTACT_TOPICS).map((topic, index) => (
                <label key={topic}>
                  <input type="radio" name="topic" value={topic} defaultChecked={index === 0} />
                  {topic}
                </label>
              ))}
            </fieldset>
            <label className="field">
              {t('ข้อความ', 'Message')}
              <MotionTextArea
                whileFocus={{ borderColor: 'var(--link)' }}
                size="md"
                name="message"
                required
                rows={7}
                maxLength={1500}
              />
            </label>
            <div className="contact-send">
              <MotionButton
                type="submit"
                size="md"
                {...press}
                loading={draftState === 'working'}
                loadingLabel={t('กำลังเตรียมอีเมล', 'Preparing draft')}
                success={draftState === 'done'}
                successLabel={t('เตรียมอีเมลแล้ว', 'Draft prepared')}
              >
                <Send size={16} /> {t('เปิดแอปอีเมล', 'Open in your email app')}
              </MotionButton>
              <p>
                {t(
                  `ระบบจะเตรียมอีเมลถึง ${SUPPORT_EMAIL} ให้คุณตรวจสอบและกดส่งในแอปอีเมล`,
                  `Review and send the draft addressed to ${SUPPORT_EMAIL} in your email app.`,
                )}
              </p>
            </div>
            <AnimatePresence>
              {opened && (
                <motion.p {...noticeMotion} role="status" className="contact-status">
                  <Check size={16} />{' '}
                  {t(
                    'หากแอปอีเมลไม่เปิด ให้คัดลอกที่อยู่อีเมลด้านบนแล้วส่งจากอีเมลของคุณ',
                    'If no email app opened, copy the address above and write to us from any account.',
                  )}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </MotionCard>
      </main>
    </EditorialShell>
  )
}
