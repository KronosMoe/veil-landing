import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Pause, Play } from '@/assets/icons/veil'
import { useTheme } from '@/hooks/use-theme'
import type { ClipSource } from '@/content/site'
import { cn } from '@/lib/utils'

/** A recorded product loop that follows the page theme and only plays while it is on screen. */
export default function Clip({ clip, eager = false, className }: { clip: ClipSource; eager?: boolean; className?: string }) {
  const theme = useTheme()
  const reduce = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const near = useInView(video, { margin: '300px 0px' })
  const visible = useInView(video, { amount: 0.2 })
  // null follows the visitor's motion setting; a click overrides it.
  const [choice, setChoice] = useState<boolean | null>(null)
  const playing = choice ?? !reduce
  const src = `/showcase/${clip.name}-${theme}`

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (playing && visible) element.play().catch(() => setChoice(false))
    else element.pause()
  }, [playing, visible, src])

  return (
    <div className={cn('clip', className)} style={{ aspectRatio: clip.ratio }} data-paused={!playing}>
      <video
        ref={video}
        src={src + '.webm'}
        poster={src + '.webp'}
        preload={eager || near ? 'auto' : 'none'}
        aria-label={clip.label}
        muted
        loop
        playsInline
      />
      <button
        type="button"
        className="clip-toggle"
        aria-label={playing ? 'Pause video' : 'Play video'}
        onClick={() => setChoice(!playing)}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
    </div>
  )
}
