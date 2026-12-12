/* Synced from veil/src/components/ui/dropdown-select.tsx by scripts/sync-veil-ui.mjs. */
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown } from '@/assets/icons/veil'
import * as DropdownMenu from '@/components/ui/motion-dropdown'
import Typography from '@/components/ui/typography'
import { DropdownMenuRadioItem } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { dropdownMenuContentStyles, dropdownSelectTriggerStyles } from '@/components/ui/variants/dropdown.variants'
import { useFullscreenPortalContainer } from '@/lib/veil-ui-adapters'
import { useT } from '@/lib/veil-ui-adapters'

export type DropdownOption<T extends string | number> = {
  value: T
  label: string
  triggerLabel?: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  disabled?: boolean
  colorClassName?: string
}

export type DropdownSelectProps<T extends string | number> = {
  value: T
  options: DropdownOption<T>[]
  onChange: (value: T) => void
  ariaLabel: string
  label?: string
  align?: 'start' | 'center' | 'end'
  triggerClassName?: string
  contentClassName?: string
  matchTriggerWidth?: boolean
  itemClassName?: string
  disabled?: boolean
  placeholder?: string
  emptyMessage?: string
  /** Adds a filter box above long lists; the value is matched against each label. */
  searchable?: boolean
}

export default function DropdownSelect<T extends string | number>({
  value,
  options,
  onChange,
  ariaLabel,
  label,
  align = 'start',
  triggerClassName,
  contentClassName,
  matchTriggerWidth,
  itemClassName,
  disabled = false,
  placeholder: placeholderProp,
  emptyMessage: emptyMessageProp,
  searchable = false,
}: Readonly<DropdownSelectProps<T>>) {
  const t = useT('ui')
  const placeholder = placeholderProp ?? t.select
  const emptyMessage = emptyMessageProp ?? t.noOptions
  const [query, setQuery] = useState('')
  const selectedOption = options.find((option) => String(option.value) === String(value)) || options[0]
  const isDisabled = disabled || options.length === 0
  const fullscreenContainer = useFullscreenPortalContainer()
  const needle = query.trim().toLowerCase()
  const shown = needle
    ? options.filter((option) => option.label.toLowerCase().replaceAll('_', ' ').includes(needle))
    : options

  return (
    <div className={label ? 'flex flex-col' : 'contents'}>
      {label && (
        <Typography variant="label" className="mb-1 block text-xs text-gray-500">
          {label}
        </Typography>
      )}
      <DropdownMenu.Root onOpenChange={(open) => !open && setQuery('')}>
        <DropdownMenu.Trigger asChild>
          <button
            type="button"
            aria-label={ariaLabel}
            disabled={isDisabled}
            className={cn(dropdownSelectTriggerStyles, triggerClassName)}
          >
            <span className={cn('flex min-w-0 items-center gap-2', selectedOption?.colorClassName)}>
              {selectedOption?.icon}
              <Typography variant="span" className="truncate">
                {selectedOption?.triggerLabel || selectedOption?.label || placeholder}
              </Typography>
            </span>
            <ChevronDown size={14} className="shrink-0 text-gray-500 dark:text-gray-400" />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal container={fullscreenContainer}>
          <DropdownMenu.Content
            data-floating-surface=""
            align={align}
            sideOffset={4}
            className={cn(
              dropdownMenuContentStyles,
              matchTriggerWidth && 'w-(--radix-dropdown-menu-trigger-width)',
              contentClassName,
            )}
          >
            {searchable && (
              <Input
                autoFocus
                type="search"
                value={query}
                placeholder={t.search}
                aria-label={t.searchIn(ariaLabel)}
                className="mb-1 w-full"
                onChange={(event) => setQuery(event.target.value)}
                // Typing filters the list; only arrows and Escape go to the menu (its typeahead would steal the keys).
                onKeyDown={(event) => {
                  if (!['ArrowDown', 'ArrowUp', 'Escape', 'Tab'].includes(event.key)) event.stopPropagation()
                }}
              />
            )}
            {shown.length === 0 ? (
              <div className="px-2 py-1 text-sm text-gray-500 dark:text-gray-400">
                {needle ? t.noMatches : emptyMessage}
              </div>
            ) : (
              <DropdownMenu.RadioGroup
                value={String(value)}
                onValueChange={(nextValue) => {
                  const nextOption = options.find((option) => String(option.value) === nextValue)

                  if (nextOption && !nextOption.disabled) {
                    onChange(nextOption.value)
                  }
                }}
              >
                {shown.map((option) => (
                  <DropdownMenuRadioItem
                    key={String(option.value)}
                    value={String(option.value)}
                    disabled={option.disabled}
                    className={cn(
                      option.colorClassName,
                      option.disabled && 'opacity-65',
                      itemClassName,
                    )}
                  >
                    {option.icon}
                    <Typography variant="span" className="truncate">
                      {option.label}
                    </Typography>
                    {option.badge && <span className="ml-auto shrink-0 pl-2">{option.badge}</span>}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenu.RadioGroup>
            )}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}
