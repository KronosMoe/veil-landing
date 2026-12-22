import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChannelIcon, type ChannelType } from '@/assets/icons/veil'
import { CHANNELS, SPACE } from '@/content/site'
import { CHANNELS_TH, SPACE_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { enterTransition, exitTransition } from '@/lib/app/motion'
import { mechanism } from '@/lib/landing-motion'
import Clip from '../clip'
import { Head } from './parts'

/** Where the create-channel recording shows each type that has no recording of its own. */
const STARTS: Partial<Record<ChannelType, number>> = { blog: 1.6, todo: 1.6, forum: 9.4 }

/** Six modules, one bay. The chosen module leaves its socket and docks into the preview. */
export default function ChannelsSection() {
  const { t } = useLanguage()
  const channels = t(CHANNELS_TH, CHANNELS)
  const space = t(SPACE_TH, SPACE)
  const [selected, setSelected] = useState<ChannelType>('blog')
  const module = channels.types.find((type) => type.channel === selected)!
  const own = space.steps.find((step) => step.channel === selected)?.clip
  const clip = own ?? channels.clip
  return (
    <section className="chapter channels" id="channels">
      <Head title={channels.title} body={channels.body} />
      <div className="rack">
        <ul className="modules">
          {channels.types.map((type) => {
            const docked = type.channel === selected
            return (
              <li key={type.label}>
                <button type="button" aria-pressed={docked} onClick={() => setSelected(type.channel)}>
                  <span className="socket">
                    {!docked && (
                      <motion.span className="cartridge" layoutId={`module-${type.channel}`} transition={mechanism}>
                        <ChannelIcon type={type.channel} size={26} />
                      </motion.span>
                    )}
                  </span>
                  <span className="module-copy">
                    <strong>{type.label}</strong>
                    <span>{type.text}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="bay">
          <div className="bay-slot" aria-hidden="true">
            <span className="socket">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={selected}
                  className="cartridge is-docked"
                  layoutId={`module-${selected}`}
                  transition={mechanism}
                >
                  <ChannelIcon type={selected} size={26} />
                </motion.span>
              </AnimatePresence>
            </span>
            <strong>{module.label}</strong>
          </div>
          <div className="stage bay-stage" style={{ aspectRatio: clip.ratio }}>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={own ? selected : `create-${STARTS[selected]}`}
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)', transition: enterTransition }}
                exit={{ opacity: 0, transition: exitTransition }}
              >
                <Clip clip={clip} start={STARTS[selected]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
