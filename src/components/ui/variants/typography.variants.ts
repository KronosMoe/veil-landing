/* Synced from veil/src/components/ui/variants/typography.variants.ts by scripts/sync-veil-ui.mjs. */
export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'p'
  | 'small'
  | 'caption'
  | 'label'
  | 'code'
  | 'span'

export type TypographyColor = 'default' | 'muted' | 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info'

export const variantStyles: Record<TypographyVariant, string> = {
  h1: 'text-(length:--flow-type-page) leading-snug font-semibold tracking-tight',
  h2: 'text-(length:--flow-type-section) leading-snug font-semibold tracking-tight',
  h3: 'text-(length:--flow-type-subheading) font-semibold',
  h4: 'text-sm font-semibold',
  h5: 'text-xs font-medium',
  h6: 'text-xs font-medium',
  p: 'text-(length:--flow-type-body) leading-relaxed',
  small: 'text-sm leading-normal',
  caption: 'text-(length:--flow-type-caption) leading-normal',
  label: 'text-(length:--flow-type-label) leading-snug font-medium',
  code: 'text-(length:--flow-type-code) font-mono bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded-sm',
  span: 'text-sm',
}

export const colorStyles: Record<TypographyColor, string> = {
  default: 'text-gray-900 dark:text-white',
  muted: 'text-gray-600 dark:text-gray-400',
  primary: 'text-primary-600 dark:text-primary-400',
  secondary: 'text-gray-600 dark:text-gray-300',
  error: 'text-error',
  warning: 'text-warning',
  success: 'text-success',
  info: 'text-info',
}

const FONT_SIZE_TOKEN = /^(xs|sm|base|lg|xl|[2-9]xl)$/

export function hasTextColorClass(className?: string): boolean {
  if (!className) return false

  return className.split(/\s+/).some((token) => {
    const base = token.slice(token.lastIndexOf(':') + 1)
    if (!base.startsWith('text-')) return false

    const value = base.slice('text-'.length)

    return value.length > 0 && !value.startsWith('[') && !FONT_SIZE_TOKEN.test(value)
  })
}
