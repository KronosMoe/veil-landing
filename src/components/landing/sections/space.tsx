import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ChannelIcon } from '@/assets/icons/veil'
import { SPACE } from '@/content/site'
import { SPACE_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { mechanism } from '@/lib/landing-motion'
import { deckDepth, mix, phase } from '../choreography'
import Clip from '../clip'
import { Head } from './parts'

type Step = (typeof SPACE.steps)[number]

/** One tool in the exploded stack. In front it is the working window, behind it keeps its tab in view. */
function Plate({
  step,
  depth,
  ratio,
  apart,
}: {
  step: Step
  depth: number
  ratio: number
  apart: MotionValue<number>
}) {
  const z = useTransform(apart, (value) => (1 - depth) * value * 330 - depth)
  return (
    <motion.div className="plate" data-front={depth === 0} aria-hidden={depth > 0} style={{ z, zIndex: 3 - depth }}>
      <motion.div
        className="plate-body"
        initial={false}
        animate={{ y: depth * -38, scale: 1 - depth * 0.045 }}
        transition={mechanism}
        style={{ aspectRatio: ratio }}
      >
        <span className="plate-tab" aria-hidden="true">
          <ChannelIcon type={step.channel} size={16} />
          {step.label}
        </span>
        <Clip clip={step.clip} paused={depth > 0} />
      </motion.div>
    </motion.div>
  )
}

/** The tools float apart, close into one Space, then take turns at the front as the steps pass. */
export default function SpaceSection() {
  const { t } = useLanguage()
  const space = t(SPACE_TH, SPACE)
  const [active, setActive] = useState(0)
  const story = useRef<HTMLDivElement>(null)
  const steps = useRef<HTMLDivElement>(null)
  const reduce = useLandingReducedMotion()
  const { scrollYProgress } = useScroll({ target: steps, offset: ['start 0.6', 'end 0.6'] })
  const { scrollYProgress: arriving } = useScroll({ target: story, offset: ['start 0.5', 'start -0.62'] })
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(space.steps.length - 1, Math.max(0, Math.floor(value * space.steps.length)))
    if (active !== next) setActive(next)
  })
  const apart = useTransform(arriving, (value) => (reduce ? 0 : 1 - phase(value, 0.5, 1)))
  // Daylight through a louvre. It crosses the wall as the page moves.
  const x = useTransform(arriving, (value) => (reduce ? 0 : `${(value - 0.5) * 16}%`))
  const rotateX = useTransform(apart, [0, 1], [0, 54])
  const rotateZ = useTransform(apart, [0, 1], [0, -40])
  const scale = useTransform(apart, (value) => mix(1, 0.66, value))
  return (
    <section className="chapter space" id="space">
      <motion.span className="louvre" style={{ x }} aria-hidden="true" />
      <Head title={space.title} body={space.body} />
      <div className="space-story" ref={story}>
        <div className="deck-pin">
          <motion.div className="deck" style={{ rotateX, rotateZ, scale }}>
            {space.steps.map((step, i) => (
              <Plate
                key={step.label}
                step={step}
                depth={deckDepth(i, active, space.steps.length)}
                ratio={space.steps[active].clip.ratio}
                apart={apart}
              />
            ))}
          </motion.div>
        </div>
        <div className="space-steps" ref={steps}>
          {space.steps.map((step, i) => (
            <article key={step.label} className="space-step" aria-current={active === i}>
              <h3>
                <span className="key">
                  <ChannelIcon type={step.channel} size={20} />
                </span>
                {step.label}
              </h3>
              <p>{step.text}</p>
              <div className="stage space-inline">
                <Clip clip={step.clip} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
