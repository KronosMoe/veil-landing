import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { THEMES } from '@/content/site'
import { THEMES_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useTheme } from '@/hooks/use-theme'
import { timing } from '@/lib/landing-motion'
import Clip from '../clip'
import { Head } from './parts'

/**
 * Finish samples for the app window. The recording shows themes being switched;
 * picking a sample lays that finish over it. finish-*.webp is a frame of the same
 * recording whose window is transparent, so the colour behind it is the theme.
 */
export default function ThemeSection() {
  const { t } = useLanguage()
  const mode = useTheme()
  const themes = t(THEMES_TH, THEMES)
  const [finish, setFinish] = useState<string>()
  const color = themes.themes.find(([name]) => name === finish)?.[1]
  return (
    <section className="chapter themes" id="make-it-yours">
      {/* The chosen finish throws its colour on the wall behind the window. */}
      <motion.span
        className="wash"
        aria-hidden="true"
        initial={false}
        animate={{ backgroundColor: color ?? 'rgba(128, 128, 128, 0)' }}
        transition={{ duration: timing.layout, ease: timing.ease }}
      />
      <Head title={themes.title} body={themes.body} />
      <div className="finishes">
        <motion.div
          className="housing"
          initial={false}
          animate={{ backgroundColor: color ?? 'rgba(128, 128, 128, 0)' }}
          transition={{ duration: timing.layout, ease: timing.ease }}
        >
          <div className="stage">
            <Clip clip={themes.clip} paused={!!finish} />
            <AnimatePresence>
              {color && (
                <motion.div
                  className="finish"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)', backgroundColor: color }}
                  exit={{ clipPath: 'inset(0 0% 0 100%)' }}
                  transition={{ duration: timing.layout, ease: timing.ease }}
                >
                  <img src={`/showcase/finish-${mode}.webp`} alt={finish} width={1600} height={1000} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        <ul className="samples" aria-label={t('ธีมสำเร็จรูป', 'Ready-made themes')}>
          {themes.themes.map(([name, sample]) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={finish === name}
                onClick={() => setFinish(finish === name ? undefined : name)}
              >
                <span className="sample" style={{ background: sample }} />
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
