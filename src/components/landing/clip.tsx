import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '@/hooks/use-theme'
import type { ClipSource } from '@/content/site'
import { stateTransition } from '@/lib/app/motion'
import { cn } from '@/lib/utils'

// Chrome refuses a bare "hvc1", so this names the profile and the highest level the clips use.
const HEVC = 'video/mp4; codecs="hvc1.1.6.L150.90"'

/** A recorded product loop that follows the page theme and plays on repeat once it nears the screen. */
export default function Clip({
  clip,
  eager = false,
  className,
  paused = false,
}: {
  clip: ClipSource
  eager?: boolean
  className?: string
  /** Holds the current frame while another surface is in front. */
  paused?: boolean
}) {
  const theme = useTheme()
  const reduce = useLandingReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const near = useInView(box, { once: true, margin: '320px 0px' })
  const video = useRef<HTMLVideoElement>(null)
  const visible = useInView(box)
  const src = `/showcase/${clip.name}-${theme}`
  // Browsers try the next <source> on format selection failure, but not when
  // the decoder fails after accepting a WebM stream.
  const [failed, setFailed] = useState<string>()
  const load = !reduce && (eager || near) && failed !== src + '.mp4'
  const mp4Only = failed === src + '.webm'
  const source = src + (mp4Only ? '.mp4' : '.webm')
  const preload = eager || visible ? 'auto' : 'metadata'

  useEffect(() => {
    const player = video.current
    if (!player || !load) return
    const sync = () => {
      if (visible && !paused && !document.hidden) void player.play().catch(() => {})
      else player.pause()
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [visible, paused, load, source])

  return (
    <div ref={box} className={cn('clip', className)} style={{ aspectRatio: clip.ratio }}>
      {/* Remounts when the theme or load state changes, so the new sources autoplay from the start. */}
      <motion.video
        initial={reduce || eager ? false : { opacity: 0.82 }}
        animate={{ opacity: 1 }}
        transition={stateTransition}
        key={load ? source : 'idle'}
        onError={(event) => {
          const player = event.currentTarget
          if (load) setFailed(src + (player.currentSrc.endsWith('.webm') && !mp4Only ? '.webm' : '.mp4'))
        }}
        poster={eager || near ? src + '.webp' : undefined}
        aria-label={clip.label}
        ref={video}
        preload={load ? preload : 'none'}
        muted
        loop
        playsInline
      >
        {load && !mp4Only && <source src={src + '.webm'} type="video/webm" />}
        {load && <source src={src + '.mp4'} type={HEVC} />}
      </motion.video>
    </div>
  )
}
