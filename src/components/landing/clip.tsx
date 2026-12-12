import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useTheme } from '@/hooks/use-theme'
import type { ClipSource } from '@/content/site'
import { stateTransition } from '@/lib/app/motion'
import { cn } from '@/lib/utils'

/** A recorded product loop that follows the page theme and plays on repeat once it nears the screen. */
export default function Clip({
  clip,
  eager = false,
  className,
}: {
  clip: ClipSource
  eager?: boolean
  className?: string
}) {
  const theme = useTheme()
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const near = useInView(box, { once: true, margin: '600px 0px' })
  const src = `/showcase/${clip.name}-${theme}`
  const load = eager || near
  return (
    <div ref={box} className={cn('clip', className)} style={{ aspectRatio: clip.ratio }}>
      {/* Remounts when the theme or load state changes, so the new sources autoplay from the start. */}
      <motion.video
        initial={{ opacity: 0.82 }}
        animate={{ opacity: 1 }}
        transition={stateTransition}
        key={load ? src : 'idle'}
        poster={src + '.webp'}
        aria-label={clip.label}
        autoPlay={!reduce}
        preload={load ? 'auto' : 'none'}
        muted
        loop
        playsInline
      >
        {load && <source src={src + '.webm'} type="video/webm" />}
        {load && <source src={src + '.mp4'} type='video/mp4; codecs="hvc1"' />}
      </motion.video>
    </div>
  )
}
