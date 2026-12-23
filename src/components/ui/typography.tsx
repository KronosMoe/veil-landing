/* Synced from veil/src/components/ui/typography.tsx by scripts/sync-veil-ui.mjs. */
import React from 'react'
import { cn } from '@/lib/utils'
import {
  colorStyles,
  hasTextColorClass,
  variantStyles,
  type TypographyColor,
  type TypographyVariant,
} from './variants/typography.variants'

export type TypographyProps = React.HTMLAttributes<HTMLElement> & {
  variant?: TypographyVariant
  tone?: TypographyColor
  as?: React.ElementType
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(function Typography(
  { variant = 'p', tone, className, children, as, ...props },
  ref,
) {
  const Component = as || variant

  const resolveToneClass = () => {
    if (tone) return colorStyles[tone]
    return hasTextColorClass(className) ? undefined : colorStyles.default
  }
  const toneClass = resolveToneClass()

  return (
    <Component ref={ref} className={cn(variantStyles[variant], toneClass, className)} {...props}>
      {children}
    </Component>
  )
})

export default Typography
