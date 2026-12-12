/* Synced from veil/src/components/ui/button-group.tsx by scripts/sync-veil-ui.mjs. */
import React from 'react'
import { cn } from '@/lib/utils'
import {
  segmentActiveStyles,
  segmentedTrackStyles,
  segmentIdleStyles,
  segmentStyles,
} from './variants/toolbar.variants'

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Names the set for screen readers — the buttons only say what they select. */
  label?: string
}

/**
 * The segmented control the rest of the app uses for view and filter switches
 * (the todo toolbar, the forum toolbar, the blog post header): a muted track
 * with the chosen segment as a solid surface on it — the same segments as the
 * toolbar's segmented control.
 */
export function ButtonGroup({ label, className, ...props }: Readonly<ButtonGroupProps>) {
  return (
    <div
      role="group"
      aria-label={label}
      data-slot="button-group"
      {...props}
      className={cn(segmentedTrackStyles, 'items-center gap-0.5', className)}
    />
  )
}

export type ButtonGroupItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean
}

export function ButtonGroupItem({ selected = false, className, ...props }: Readonly<ButtonGroupItemProps>) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      {...props}
      className={cn(segmentStyles, 'h-7 px-3', selected ? segmentActiveStyles : segmentIdleStyles, className)}
    />
  )
}

export default ButtonGroup
