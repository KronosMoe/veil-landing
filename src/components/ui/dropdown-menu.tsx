/* Synced from veil/src/components/ui/dropdown-menu.tsx by scripts/sync-veil-ui.mjs. */
import React from 'react'
import * as RadixDropdownMenu from '@/components/ui/motion-dropdown'
import { Check, ChevronRight } from '@/assets/icons/veil'
import { cn } from '@/lib/utils'
import { useFullscreenPortalContainer } from '@/lib/veil-ui-adapters'
import {
  dropdownAvailableSpaceVars,
  dropdownMenuContentStyles,
  dropdownMenuItemStyles,
} from './variants/dropdown.variants'

export const DropdownMenuRoot = RadixDropdownMenu.Root
export const DropdownMenuTrigger = RadixDropdownMenu.Trigger
export const DropdownMenuPortal = RadixDropdownMenu.Portal
export const DropdownMenuRadioGroup = RadixDropdownMenu.RadioGroup
export const DropdownMenuSub = RadixDropdownMenu.Sub
/** For content shared with context menus, where the indicator is supplied by the caller. */
export const DropdownMenuRadioOption = RadixDropdownMenu.RadioItem
export const DropdownMenuSubAnchor = RadixDropdownMenu.SubTrigger
export const DropdownMenuItemIndicator = RadixDropdownMenu.ItemIndicator

export const DropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Content>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Content>
>(function DropdownMenuContent({ className, sideOffset = 4, children, ...props }, ref) {
  const container = useFullscreenPortalContainer()
  return (
    <RadixDropdownMenu.Portal container={container}>
      <RadixDropdownMenu.Content
        ref={ref}
        data-floating-surface=""
        sideOffset={sideOffset}
        className={cn(dropdownMenuContentStyles, dropdownAvailableSpaceVars, className)}
        {...props}
      >
        {children}
      </RadixDropdownMenu.Content>
    </RadixDropdownMenu.Portal>
  )
})

export const DropdownMenuItem = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Item>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Item>
>(function DropdownMenuItem({ className, ...props }, ref) {
  return <RadixDropdownMenu.Item ref={ref} className={cn(dropdownMenuItemStyles, className)} {...props} />
})

export const DropdownMenuRadioItem = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.RadioItem>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.RadioItem>
>(function DropdownMenuRadioItem({ className, children, ...props }, ref) {
  return (
    <RadixDropdownMenu.RadioItem ref={ref} className={cn(dropdownMenuItemStyles, className, 'pr-8')} {...props}>
      {children}
      <RadixDropdownMenu.ItemIndicator className="absolute right-2">
        <Check size={13} />
      </RadixDropdownMenu.ItemIndicator>
    </RadixDropdownMenu.RadioItem>
  )
})

export const DropdownMenuCheckboxItem = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.CheckboxItem>
>(function DropdownMenuCheckboxItem({ className, children, ...props }, ref) {
  return (
    <RadixDropdownMenu.CheckboxItem ref={ref} className={cn(dropdownMenuItemStyles, className, 'pr-8')} {...props}>
      {children}
      <RadixDropdownMenu.ItemIndicator className="absolute right-2">
        <Check size={13} />
      </RadixDropdownMenu.ItemIndicator>
    </RadixDropdownMenu.CheckboxItem>
  )
})

export const DropdownMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Separator>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Separator>
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <RadixDropdownMenu.Separator
      ref={ref}
      className={cn('my-1 h-px bg-gray-300 dark:bg-gray-800', className)}
      {...props}
    />
  )
})

export const DropdownMenuLabel = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Label>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Label>
>(function DropdownMenuLabel({ className, ...props }, ref) {
  return (
    <RadixDropdownMenu.Label
      ref={ref}
      className={cn('px-2 py-1 text-[10px] font-semibold text-gray-500', className)}
      {...props}
    />
  )
})

export const DropdownMenuSubTrigger = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.SubTrigger>
>(function DropdownMenuSubTrigger({ className, children, ...props }, ref) {
  return (
    <RadixDropdownMenu.SubTrigger ref={ref} className={cn(dropdownMenuItemStyles, className)} {...props}>
      {children}
      {/* Every submenu says so: the arrow points where it opens. */}
      <ChevronRight size={13} aria-hidden="true" data-slot="submenu-indicator" className="ml-auto shrink-0" />
    </RadixDropdownMenu.SubTrigger>
  )
})

export const DropdownMenuSubContent = React.forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.SubContent>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.SubContent>
>(function DropdownMenuSubContent({ className, sideOffset = 6, ...props }, ref) {
  const container = useFullscreenPortalContainer()
  return (
    <RadixDropdownMenu.Portal container={container}>
      <RadixDropdownMenu.SubContent
        ref={ref}
        data-floating-surface=""
        sideOffset={sideOffset}
        className={cn(dropdownMenuContentStyles, dropdownAvailableSpaceVars, className)}
        {...props}
      />
    </RadixDropdownMenu.Portal>
  )
})
