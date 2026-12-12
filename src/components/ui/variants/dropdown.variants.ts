/* Synced from veil/src/components/ui/variants/dropdown.variants.ts by scripts/sync-veil-ui.mjs. */
import { cn } from '@/lib/utils'

export const dropdownMenuContentStyles = `
  animate-slideUpAndFade flow-menu z-[1000] min-w-36 bg-gray-50 text-gray-900
  dark:bg-gray-900 dark:text-white
`

/**
 * One interaction language for every list item — dropdown/context menus, the settings panel menu, nav rows and
 * the home feed. Rest is flat; hover lays the translucent hover layer over it; selected holds a stronger layer
 * that hover does not weaken. No borders appear and nothing moves, so rows never jitter under the pointer.
 * Tailwind only sees classes written out literally, so each state is spelled in full.
 */
export const itemDepthRestStyles = `bg-transparent transition-colors active:duration-0`

export const itemDepthHoverStyles = `hover:bg-hover active:bg-press`

/** Radix drives keyboard and pointer navigation through data-highlighted, not focus alone. */
export const itemDepthHighlightedStyles = `focus:bg-hover data-[highlighted]:bg-hover`

export const itemDepthSelectedStyles = `bg-selected hover:bg-selected`

export const itemDepthCheckedStyles = `data-[state=checked]:bg-selected data-[state=checked]:font-semibold`

export const dropdownMenuItemStyles = cn(
  'relative flex cursor-pointer items-center gap-2 flow-nav-row px-2.5 py-1 text-sm outline-none select-none',
  itemDepthRestStyles,
  itemDepthHoverStyles,
  itemDepthHighlightedStyles,
  itemDepthCheckedStyles,
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-40',
)

export const dropdownAvailableSpaceVars = `
  [--floating-available-height:var(--radix-dropdown-menu-content-available-height)]
  [--floating-available-width:var(--radix-dropdown-menu-content-available-width)]
`

export const contextMenuAvailableSpaceVars = `
  [--floating-available-height:var(--radix-context-menu-content-available-height)]
  [--floating-available-width:var(--radix-context-menu-content-available-width)]
`

export const contextMenuContentStyles = cn(
  dropdownMenuContentStyles,
  contextMenuAvailableSpaceVars,
  'z-[1000] flex flex-col gap-0.5',
)

export const contextMenuItemStyles = dropdownMenuItemStyles

export const contextMenuDangerItemStyles = cn(
  dropdownMenuItemStyles,
  'text-error hover:bg-error/10 focus:bg-error/10 data-[highlighted]:bg-error/10 active:bg-error/15',
)

/** The menu colour also paints the shell around it, so only the detail pane reads as a separate surface. */
/** The menu colour also paints the shell around it, so only the detail pane reads as a separate surface. */
export const sideMenuSurfaceStyles = `bg-gray-100 dark:bg-gray-900`

export const sideMenuStyles = `relative z-10 border-r border-line bg-gray-100 dark:bg-gray-900`

export const sideMenuDividerStyles = `my-3 border-t border-line`

export const sideMenuItemStyles = cn(
  'cursor-pointer flow-nav-row py-1 pl-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400',
  itemDepthRestStyles,
  itemDepthHoverStyles,
  'dark:hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40',
)

export const sideMenuItemSelectedStyles = cn(itemDepthSelectedStyles, 'font-semibold text-gray-900 dark:text-white')

/**
 * Nav lists sit on the translucent channel-list tray; the state layers are translucent too, so a theme's
 * gradient shows through hover and selection exactly as it does through the tray.
 */
export const navItemStyles = cn('flow-nav-row', itemDepthRestStyles, itemDepthHoverStyles)

export const navItemSelectedStyles = itemDepthSelectedStyles

// A destructive action at the foot of a settings menu: a row like the others, in the error colour, not a filled button.
export const sideMenuDangerButtonStyles = `
  flex min-h-11 w-full cursor-pointer items-center gap-2.5 flow-nav-row px-2 text-sm font-medium text-error
  transition-colors duration-(--motion-fast) hover:bg-error/10 active:bg-error/15 active:duration-0 md:min-h-9
  outline-none focus-visible:ring-2 focus-visible:ring-error/40
`

export const dropdownSelectTriggerStyles = `
  flex min-w-40 cursor-pointer items-center justify-between gap-2 flow-control border px-3 py-1.5 text-sm
  transition-colors outline-none
  border-line-strong bg-gray-100 text-gray-900
  hover:border-gray-500 focus-visible:border-primary-500 data-[state=open]:bg-selected
  disabled:cursor-not-allowed disabled:opacity-50
  dark:bg-gray-900/70 dark:text-white
`

/** A row of a dashboard list: a button that fills the width, with the row's own hover and press layers. */
export const dashboardRowStyles =
  'hover:bg-hover active:bg-press focus-visible:ring-primary-500/40 flex w-full items-start flow-nav-row gap-2.5 px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset active:duration-0 sm:px-4'
