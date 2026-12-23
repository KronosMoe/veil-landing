import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import Typography from '@/components/ui/typography'
import { useLandingReducedMotion } from '@/hooks/use-landing-reduced-motion'
import { shutter } from '@/lib/landing-motion'
import { cn } from '@/lib/utils'

export function Title({ lines }: { lines: readonly string[] }) {
  const reduce = useLandingReducedMotion()
  return (
    <Typography variant="h2">
      {lines.map((line, i) => (
        <motion.span
          className="shutter"
          key={line}
          custom={i}
          variants={shutter}
          initial={reduce ? false : 'start'}
          whileInView="ready"
          viewport={{ once: true, amount: 0.4 }}
        >
          {i > 0 && ' '}
          {line}
        </motion.span>
      ))}
    </Typography>
  )
}

export function Head({ title, body, className }: { title: readonly string[]; body: string; className?: string }) {
  return (
    <div className={cn('head', className)}>
      <Title lines={title} />
      <p>{body}</p>
    </div>
  )
}

/** The picture of a display. `name` is the frame the canvas draws around it. */
export function Stage({ children, className, name }: { children: ReactNode; className?: string; name?: string }) {
  return (
    <div className={cn('stage', className)} data-object={name}>
      {children}
    </div>
  )
}
