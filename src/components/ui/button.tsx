/* Synced from veil/src/components/ui/button.tsx by scripts/sync-veil-ui.mjs. */
import React from 'react'
import { Check } from '@/assets/icons/veil'
import { Spinner } from '@/components/ui/veil-spinner'
import { cn } from '@/lib/utils'
import { buttonVariants, type ButtonColor, type ButtonSize, type ButtonVariant } from './variants/button.variants'

export type { ButtonColor, ButtonSize, ButtonVariant } from './variants/button.variants'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  'aria-disabled'?: boolean | 'false' | 'true'
  size?: ButtonSize
  color?: ButtonColor
  variant?: ButtonVariant
  unstyled?: boolean
  disabled?: boolean
  className?: string
  /**
   * The control is waiting on the server: the label is replaced by a spinner and `loadingLabel`.
   * The button holds its width, reports `aria-busy`, and refuses presses until it settles.
   */
  loading?: boolean
  /**
   * The action just succeeded. The label morphs to `successLabel` with a check and the success fill,
   * so the outcome is confirmed in place instead of in a toast that pulls the eye away from the control.
   */
  success?: boolean
  /** Announced while loading. Defaults to the idle label. */
  loadingLabel?: React.ReactNode
  /** Shown after the check while `success`. Defaults to the idle label. */
  successLabel?: React.ReactNode
}

const layerStyles =
  'col-start-1 row-start-1 flex flex-row items-center justify-center gap-2 motion-safe:transition-[opacity,translate] motion-safe:duration-(--motion-base) motion-safe:ease-(--ease-standard)'

function StateLayer({ children, active }: Readonly<{ children: React.ReactNode; active: boolean }>) {
  return (
    <span
      className={cn(
        layerStyles,
        active ? 'translate-y-0 opacity-100' : 'pointer-events-none opacity-0 motion-safe:translate-y-1',
      )}
      aria-hidden={active ? undefined : true}
    >
      {children}
    </span>
  )
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = 'sm',
    color = 'primary',
    variant = 'default',
    unstyled = false,
    disabled,
    className,
    children,
    loading = false,
    success = false,
    loadingLabel,
    successLabel,
    onClick,
    'aria-disabled': ariaDisabled,
    ...props
  },
  ref,
) {
  if (unstyled) {
    return (
      <button
        ref={ref}
        data-slot="button"
        type="button"
        {...props}
        aria-disabled={ariaDisabled}
        onClick={onClick}
        disabled={disabled}
        className={buttonVariants({ size, color, variant, unstyled: true, disabled, className })}
      >
        {children}
      </button>
    )
  }

  const status = (() => {
    if (success) return 'success'
    if (loading) return 'loading'
    return 'idle'
  })()
  const showLoading = loading || loadingLabel !== undefined || successLabel !== undefined
  const showSuccess = success || successLabel !== undefined
  const filled = variant === 'default'

  return (
    <button
      ref={ref}
      data-slot="button"
      data-state={status}
      type="button"
      {...props}
      onClick={(event) => {
        if (success) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
      aria-busy={status === 'loading' || undefined}
      aria-disabled={status === 'success' || ariaDisabled}
      disabled={disabled || loading}
      className={buttonVariants({
        size,
        color: success ? 'success' : color,
        variant: success ? 'default' : variant,
        disabled,
        className: cn(status === 'success' && !disabled && 'pointer-events-none', className),
      })}
    >
      <span className="grid justify-items-center" data-slot="button-label">
        <StateLayer active={status === 'idle'}>{children}</StateLayer>
        {/* Rendered from the first frame when a state label is supplied, so the control never resizes. */}
        {showLoading && (
          <StateLayer active={status === 'loading'}>
            <Spinner size={14} label={null} className={filled ? 'vl-on-fill text-current' : undefined} />
            <span className="sr-only">{loadingLabel ?? children}</span>
          </StateLayer>
        )}
        {showSuccess && (
          <StateLayer active={status === 'success'}>
            <Check
              size={16}
              aria-hidden="true"
              className={
                status === 'success'
                  ? 'motion-safe:animate-[submit-check_var(--motion-overlay)_var(--ease-enter)]'
                  : undefined
              }
            />
            <span aria-hidden="true">{successLabel ?? children}</span>
          </StateLayer>
        )}
      </span>
      {showSuccess && (
        <span role="status" className="sr-only">
          {success ? (successLabel ?? children) : null}
        </span>
      )}
    </button>
  )
})

export default Button
