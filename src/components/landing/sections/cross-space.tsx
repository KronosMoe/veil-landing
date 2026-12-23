import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChannelIcon } from '@/assets/icons/veil'
import { CROSS_SPACE } from '@/content/site'
import { CROSS_SPACE_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { connection } from '../choreography'
import Clip from '../clip'
import { Head, Stage } from './parts'

/** Two Spaces at opposite edges of the page. Only the path between them is shared. */
export default function CrossSpaceSection() {
  const { t } = useLanguage()
  const crossSpace = t(CROSS_SPACE_TH, CROSS_SPACE)
  const [left, right] = CROSS_SPACE.spaces
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useLandingReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'start 0.3'] })
  const drawn = useTransform(scrollYProgress, (value) => (reduce ? 1 : connection(value).draw))
  return (
    <section className="chapter cross-space" id="cross-space">
      <Head title={crossSpace.title} body={crossSpace.body} />
      <div className="bridge" ref={ref} data-object="bridge" aria-hidden="true">
        <span className="dock" data-object="space-left">
          <b>{left[0]}</b>
          {left}
        </span>
        <motion.span className="bridge-path" style={{ scaleX: drawn }} />
        <span className="bridge-channel" data-object="space-channel">
          <ChannelIcon type="chat" size={16} />
          {CROSS_SPACE.channel}
        </span>
        <span className="dock is-graphite" data-object="space-right">
          <b>{right[0]}</b>
          {right}
        </span>
      </div>
      <Stage className="cross-stage" name="cross-display">
        <Clip clip={crossSpace.clip} />
      </Stage>
    </section>
  )
}
