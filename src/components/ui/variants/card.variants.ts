/* Synced from veil/src/components/ui/variants/card.variants.ts by scripts/sync-veil-ui.mjs. */
import { cn } from '@/lib/utils'

export type CardVariant = 'default' | 'muted' | 'outline' | 'ghost' | 'skeuomorphic'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg'

const surface = 'flow-card-radius border border-line bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white'

// `skeuomorphic` is the old name for the default card; it stays so existing callers keep working.
const variantStyles: Record<CardVariant, string> = {
  default: surface,
  muted: 'flow-card-radius border border-line bg-gray-100 text-gray-900 dark:bg-gray-950 dark:text-white',
  outline: 'flow-card-radius border border-line-strong bg-transparent text-gray-900 dark:text-white',
  ghost: 'flow-card-radius border border-transparent bg-transparent text-gray-900 dark:text-white',
  skeuomorphic: surface,
}

const paddingStyles: Record<CardPadding, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-(--flow-content-padding)',
  lg: 'p-(--flow-section-gap)',
}

export function cardVariants({
  variant = 'default',
  padding = 'none',
  className,
}: {
  variant?: CardVariant
  padding?: CardPadding
  className?: string
} = {}) {
  return cn(variantStyles[variant], paddingStyles[padding], className)
}
