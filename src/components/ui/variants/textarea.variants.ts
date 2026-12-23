/* Synced from veil/src/components/ui/variants/textarea.variants.ts by scripts/sync-veil-ui.mjs. */
import { cn } from '@/lib/utils'

export type TextareaSize = 'sm' | 'md' | 'lg' | 'xl'
export type TextareaColor = 'primary' | 'secondary'

const baseStyles = `
  w-full border text-sm transition-colors outline-none
  bg-gray-100 placeholder:text-gray-600 dark:placeholder:text-gray-400
  dark:bg-gray-900/70
`

const sizeStyles: Record<TextareaSize, string> = {
  sm: 'flow-control-radius p-2 text-sm',
  md: 'flow-control-radius p-3 text-base',
  lg: 'flow-control-radius p-4 text-lg',
  xl: 'flow-control-radius p-5 text-xl',
}

const colorStyles: Record<TextareaColor, string> = {
  primary:
    'border-line-strong hover:border-gray-500 focus-visible:border-primary-500 focus-visible:ring-1 focus-visible:ring-primary-500/40 aria-[invalid=true]:border-error dark:focus-visible:border-primary-500',
  secondary:
    'border-line-strong hover:border-gray-500 focus-visible:border-gray-500 focus-visible:ring-1 focus-visible:ring-gray-500/40 aria-[invalid=true]:border-error dark:focus-visible:border-gray-500',
}

export function textareaVariants({
  size = 'sm',
  color = 'primary',
  disabled = false,
  unstyled = false,
  className,
}: {
  size?: TextareaSize
  color?: TextareaColor
  disabled?: boolean
  unstyled?: boolean
  className?: string
} = {}) {
  if (unstyled) {
    return cn(disabled && 'cursor-not-allowed opacity-50', className)
  }

  return cn(baseStyles, sizeStyles[size], colorStyles[color], disabled && 'cursor-not-allowed opacity-50', className)
}
