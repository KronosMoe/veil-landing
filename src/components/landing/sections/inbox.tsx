import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { INBOX } from '@/content/site'
import { INBOX_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useMedia } from '@/hooks/use-media'
import { inboxPose, PINNED } from '../choreography'
import Clip from '../clip'
import { Head, Stage } from './parts'

/** A wall of signals goes quiet until one is left. The panel closes to a strip and the Inbox opens beneath it. */
export default function InboxSection() {
  const { t } = useLanguage()
  const inbox = t(INBOX_TH, INBOX)
  const track = useRef<HTMLElement>(null)
  const pinned = useMedia(PINNED)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const open = useTransform(scrollYProgress, (value) => (pinned ? inboxPose(value).open : 1))
  // The panel is the light in this room, so the room dims as the signals thin out.
  const spill = useTransform(scrollYProgress, (value) => (pinned ? 1 - inboxPose(value).quiet * 0.75 : 0.5))
  const clipPath = useTransform(open, (value) => `inset(0 0 ${(1 - value) * 100}% 0 round 12px)`)
  return (
    <section className="inbox" id="inbox" ref={track} data-object="inbox-track">
      <motion.span className="spill" style={{ opacity: spill }} aria-hidden="true" />
      <motion.div className="inbox-scene" style={{ '--open': open } as React.CSSProperties}>
        <Head title={inbox.title} body={inbox.body} />
        <div className="inbox-panel" data-object="inbox-panel" aria-hidden="true">
          <i />
          <span>{inbox.points[0].label}</span>
        </div>
        <div className="inbox-view">
          <motion.div style={{ clipPath }}>
            <Stage>
              <Clip clip={inbox.clip} />
            </Stage>
          </motion.div>
          <ul className="points">
            {inbox.points.map((point) => (
              <li key={point.label}>
                <strong>{point.label}</strong>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
