/* Synced from veil/src/components/ui/input.tsx by scripts/sync-veil-ui.mjs. */
import React from 'react'
import { inputVariants, type InputColor, type InputSize } from './variants/input.variants'

export type { InputColor, InputSize } from './variants/input.variants'

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  size?: InputSize
  color?: InputColor
  className?: string
  disabled?: boolean
  unstyled?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'sm', color = 'primary', className, disabled, unstyled = false, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      data-slot="input"
      {...props}
      disabled={disabled}
      className={inputVariants({ size, color, disabled, unstyled, className })}
    />
  )
})
