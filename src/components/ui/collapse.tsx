/* Synced from veil/src/components/ui/collapse.tsx by scripts/sync-veil-ui.mjs. */
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/veil-ui-adapters'
import { disclosureMotion } from '@/lib/app/motion'
import { cn } from '@/lib/utils'

/**
 * The body of a disclosure: grows open and folds shut. Padding belongs on a child, not here,
 * or the last frames of the fold jump. Reduced motion only fades.
 */
export default function Collapse({
  open,
  id,
  className,
  children,
}: Readonly<{ open: boolean; id?: string; className?: string; children: ReactNode }>) {
  const reduced = useReducedMotion()
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="collapse"
          id={id}
          {...disclosureMotion(reduced)}
          className={cn('min-h-0 overflow-hidden', className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
