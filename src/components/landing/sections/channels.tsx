import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChannelIcon, type ChannelType } from '@/assets/icons/veil'
import { CHANNELS, SPACE } from '@/content/site'
import { CHANNELS_TH, SPACE_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { enterTransition, exitTransition } from '@/lib/app/motion'
import Clip from '../clip'
import { Head, Stage } from './parts'

/** Six tiles, one canvas. It shows channels being made until a tile is chosen, then that kind of channel. */
export default function ChannelsSection() {
  const { t } = useLanguage()
  const channels = t(CHANNELS_TH, CHANNELS)
  const space = t(SPACE_TH, SPACE)
  const [selected, setSelected] = useState<ChannelType>()
  const shown = space.steps.find((step) => step.channel === selected)?.clip
  const clip = shown ?? (selected && channels.clips[selected]) ?? channels.clip
  return (
    <section className="chapter channels" id="channels">
      <Head title={channels.title} body={channels.body} />
      <div className="rack">
        <ul className="modules">
          {channels.types.map((type, i) => {
            const docked = type.channel === selected
            return (
              <li key={type.label}>
                <button
                  type="button"
                  aria-pressed={docked}
                  onClick={() => setSelected(docked ? undefined : type.channel)}
                >
                  <span className="tile" data-object={`key-${i}`} data-down={docked}>
                    <ChannelIcon type={type.channel} size={24} />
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
        <Stage name="channel-display">
          <div className="bay-stage" style={{ aspectRatio: clip.ratio }}>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={clip.name}
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)', transition: enterTransition }}
                exit={{ opacity: 0, transition: exitTransition }}
              >
                <Clip clip={clip} />
              </motion.div>
            </AnimatePresence>
          </div>
        </Stage>
      </div>
    </section>
  )
}
