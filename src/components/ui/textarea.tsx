/* Synced from veil/src/components/ui/textarea.tsx by scripts/sync-veil-ui.mjs. */
import React from 'react'
import { textareaVariants, type TextareaColor, type TextareaSize } from './variants/textarea.variants'

export type { TextareaColor, TextareaSize } from './variants/textarea.variants'

export type TextareaProps = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> & {
  size?: TextareaSize
  color?: TextareaColor
  className?: string
  disabled?: boolean
  unstyled?: boolean
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function TextArea(
  { size = 'sm', color = 'primary', className, disabled, unstyled = false, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      data-slot="textarea"
      {...props}
      disabled={disabled}
      className={textareaVariants({ size, color, disabled, unstyled, className })}
    />
  )
})
