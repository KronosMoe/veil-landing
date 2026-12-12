/* Synced from veil/src/components/ui/variants/input.variants.ts by scripts/sync-veil-ui.mjs. */
import { cn } from '@/lib/utils'

export type InputSize = 'sm' | 'md' | 'lg' | 'xl'
export type InputColor = 'primary' | 'secondary'

const baseStyles = `
  border text-sm transition-colors outline-none
  bg-gray-100 placeholder:text-gray-600 dark:placeholder:text-gray-400
  dark:bg-gray-900/70
`

const sizeStyles: Record<InputSize, string> = {
  sm: 'flow-control px-3 py-1.5 text-sm',
  md: 'flow-control px-4 py-2 text-base',
  lg: 'flow-control px-5 py-2.5 text-lg',
  xl: 'flow-control px-6 py-3 text-xl',
}

const colorStyles: Record<InputColor, string> = {
  primary:
    'border-line-strong hover:border-gray-500 focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/40 aria-[invalid=true]:border-error dark:focus-visible:border-primary-500',
  secondary:
    'border-line-strong hover:border-gray-500 focus-visible:border-gray-500 focus-visible:ring-1 focus-visible:ring-gray-500/40 aria-[invalid=true]:border-error dark:focus-visible:border-gray-500',
}

export function inputVariants({
  size = 'sm',
  color = 'primary',
  disabled = false,
  unstyled = false,
  className,
}: {
  size?: InputSize
  color?: InputColor
  disabled?: boolean
  unstyled?: boolean
  className?: string
} = {}) {
  if (unstyled) {
    return cn(disabled && 'cursor-not-allowed opacity-50', className)
  }

  return cn(baseStyles, sizeStyles[size], colorStyles[color], disabled && 'cursor-not-allowed opacity-50', className)
}
