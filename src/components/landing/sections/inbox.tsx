import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { INBOX } from '@/content/site'
import { INBOX_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useMedia } from '@/hooks/use-media'
import { inboxPose, PINNED } from '../choreography'
import Clip from '../clip'
import { Head } from './parts'

/** One box. Messages pass through it until it is quiet, then the same box holds the Inbox and what it does. */
export default function InboxSection() {
  const { t } = useLanguage()
  const inbox = t(INBOX_TH, INBOX)
  const track = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const pinned = useMedia(PINNED)
  const { scrollYProgress: held } = useScroll({ target: track, offset: ['start start', 'end end'] })
  // Keep in step with `inboxProgress` in scene/objects.tsx.
  const { scrollYProgress: passing } = useScroll({ target: panel, offset: ['start 0.9', 'start 0.15'] })
  const show = useTransform(() => inboxPose((pinned ? held : passing).get()).show)
  return (
    <section className="inbox" id="inbox" ref={track} data-object="inbox-track" data-rest="0.75">
      <div className="inbox-scene">
        <Head title={inbox.title} body={inbox.body} />
        <div className="inbox-field">
          <motion.div
            className="inbox-panel"
            ref={panel}
            data-object="inbox-panel"
            style={{ '--show': show } as React.CSSProperties}
          >
            <Clip clip={inbox.clip} />
            <ul className="points">
              {inbox.points.map((point) => (
                <li key={point.label}>
                  <strong>{point.label}</strong>
                  <p>{point.text}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
