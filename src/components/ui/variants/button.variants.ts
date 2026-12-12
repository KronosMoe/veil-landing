/* Synced from veil/src/components/ui/variants/button.variants.ts by scripts/sync-veil-ui.mjs. */
import { cn } from '@/lib/utils'

export type ButtonSize = 'none' | 'icon' | 'sm' | 'md' | 'lg' | 'xl'
export type ButtonColor = 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info'
export type ButtonVariant = 'default' | 'inset' | 'blend'

/**
 * Every variant answers hover with a fill change and press with a deeper one, applied instantly
 * (`active:duration-0`) so a click never feels late. Nothing lifts, sinks or scales. `filter` is
 * listed beside the colours because the semantic fills (error, warning, success, info) change
 * brightness rather than hue — `transition-colors` alone leaves them snapping with no animation.
 */
const interactionStyles = `
  inline-flex cursor-pointer items-center justify-center whitespace-nowrap select-none
  font-semibold transition-[color,background-color,border-color,outline-color,fill,stroke,filter] focus:outline-none
  active:duration-0 duration-(--motion-fast)
`

/** Filled: the one action that moves the task forward. */
const defaultBaseStyles = `${interactionStyles} border border-transparent`

/** Quiet: a secondary action on a muted fill with a hairline. */
const insetBaseStyles = `
  ${interactionStyles}
  border border-line bg-gray-100
  hover:bg-gray-200
  active:bg-gray-300
  dark:bg-gray-900
  dark:hover:bg-gray-800
  dark:active:bg-gray-700
`

/** Blend: no surface until the pointer is on it; toolbar and icon actions. */
const blendBaseStyles = `
  ${interactionStyles}
  border border-transparent bg-transparent
  hover:bg-hover
  active:bg-press
`

const sizeStyles: Record<ButtonSize, string> = {
  none: '',
  /** A square icon-only control; pair it with an aria-label. */
  icon: 'flow-control min-w-(--flow-control) px-1.5 py-1',
  sm: 'flow-control px-3 py-1 text-sm',
  md: 'flow-control px-4 py-2 text-base',
  lg: 'flow-control px-5 py-2.5 text-lg',
  xl: 'flow-control px-6 py-3 text-xl',
}

const defaultColorStyles: Record<ButtonColor, string> = {
  primary:
    'bg-primary-600 text-white hover:bg-primary-500 active:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 dark:active:bg-primary-800',
  secondary:
    'bg-gray-200 text-gray-700 hover:bg-gray-300 active:bg-gray-400/70 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:active:bg-gray-600/70',
  error: 'bg-error-fill text-white hover:brightness-105 active:brightness-95',
  warning: 'bg-warning-fill text-white hover:brightness-105 active:brightness-95',
  success: 'bg-success-fill text-white hover:brightness-105 active:brightness-95',
  info: 'bg-info-fill text-white hover:brightness-105 active:brightness-95',
}

const insetColorStyles: Record<ButtonColor, string> = {
  primary: 'text-primary-600 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300',
  secondary: 'text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300',
  error: 'text-error hover:text-error dark:text-error dark:hover:text-error',
  warning: 'text-warning hover:text-warning dark:text-warning dark:hover:text-warning',
  success: 'text-success hover:text-success dark:text-success dark:hover:text-success',
  info: 'text-info hover:text-info dark:text-info dark:hover:text-info',
}

const blendColorStyles: Record<ButtonColor, string> = {
  primary: 'text-primary-600 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300',
  secondary: 'text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300',
  error: 'text-error hover:text-error dark:text-error dark:hover:text-error',
  warning: 'text-warning hover:text-warning dark:text-warning dark:hover:text-warning',
  success: 'text-success hover:text-success dark:text-success dark:hover:text-success',
  info: 'text-info hover:text-info dark:text-info dark:hover:text-info',
}

export function buttonVariants({
  size = 'sm',
  color = 'primary',
  variant = 'default',
  unstyled = false,
  disabled = false,
  className,
}: {
  size?: ButtonSize
  color?: ButtonColor
  variant?: ButtonVariant
  unstyled?: boolean
  disabled?: boolean
  className?: string
} = {}) {
  if (unstyled) {
    return cn(disabled && 'cursor-not-allowed opacity-50', className)
  }

  const baseMap = { inset: insetBaseStyles, blend: blendBaseStyles, default: defaultBaseStyles }
  const colorMap = { inset: insetColorStyles, blend: blendColorStyles, default: defaultColorStyles }

  const base = baseMap[variant]
  const colors = colorMap[variant]

  return cn(
    base,
    sizeStyles[size],
    colors[color],
    // No pointer events while disabled, so hover and press can never suggest it worked.
    disabled && 'pointer-events-none cursor-not-allowed opacity-50',
    className,
  )
}
