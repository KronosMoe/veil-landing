import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { LockKeyhole } from '@/assets/icons/veil'
import { PRIVATE } from '@/content/site'
import { PRIVATE_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { phase } from '../choreography'
import Clip from '../clip'
import { Head } from './parts'

/** Two people and one line between them. The call rises out of the chat it was started from. */
export default function PrivateSection() {
  const { t } = useLanguage()
  const privateChat = t(PRIVATE_TH, PRIVATE)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useLandingReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.98'] })
  const y = useTransform(scrollYProgress, (value) => (reduce ? '0%' : `${(1 - phase(value, 0.3, 1)) * 96}%`))
  return (
    <section className="chapter private" id="private">
      <Head title={privateChat.title} body={privateChat.body} />
      <div className="pair" ref={ref}>
        <span className="pair-link" data-object="private-link" aria-hidden="true" />
        <span className="pair-device" data-object="private-one" aria-hidden="true">
          M
        </span>
        <div className="pair-window" data-object="private-display">
          <motion.div className="stage pair-call" style={{ y }}>
            <Clip clip={privateChat.call} />
          </motion.div>
          <div className="stage pair-chat">
            <Clip clip={privateChat.chat} />
          </div>
        </div>
        <span className="pair-device" data-object="private-two" aria-hidden="true">
          K
        </span>
        <p className="caption">
          <LockKeyhole size={16} />{' '}
          {t('แชทและสายนี้เข้ารหัสจากต้นทางถึงปลายทาง', 'This chat and call are end-to-end encrypted')}
        </p>
      </div>
    </section>
  )
}
