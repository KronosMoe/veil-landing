/* Synced from veil/src/components/ui/variants/toolbar.variants.ts by scripts/sync-veil-ui.mjs. */
import {
  ArrowDownAZ,
  ArrowDownNarrowWide,
  ArrowDownWideNarrow,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
  type VeilIconComponent,
} from '@/assets/icons/veil'
import { createElement } from 'react'
import { cn } from '@/lib/utils'
import { dropdownSelectTriggerStyles } from './dropdown.variants'

export const TOOLBAR_ICON_SIZE = 13

/** One icon per sort direction, so the same order looks the same in every toolbar. */
export const SORT_ICONS = {
  newest: CalendarArrowDown,
  oldest: CalendarArrowUp,
  az: ArrowDownAZ,
  za: ArrowDownZA,
  most: ArrowDownWideNarrow,
  least: ArrowDownNarrowWide,
} satisfies Record<string, VeilIconComponent>

export const toolbarIcon = (Icon: VeilIconComponent) => createElement(Icon, { size: TOOLBAR_ICON_SIZE })

/**
 * The one height every toolbar control shares — dropdowns, button groups, toggles and inputs. It is
 * the outer box, tray and border included, so a button group lines up with a dropdown beside it.
 * Mobile gets a full touch target.
 */
export const toolbarControlHeightStyles = 'flow-control'

/** Built on the select trigger so a toolbar dropdown stays recessed like any other input. */
export const toolbarDropdownTriggerStyles = cn(
  dropdownSelectTriggerStyles,
  toolbarControlHeightStyles,
  'min-w-0 justify-start gap-1.5 px-2.5 py-0 text-xs',
)

/** Segmented control: a muted track, and the chosen segment as a solid surface sitting on it. */
export const segmentedTrackStyles = 'flex items-stretch flow-control-radius bg-hover p-1'

export const segmentStyles =
  'flex cursor-pointer items-center justify-center gap-1.5 flow-detail-radius text-xs transition-colors outline-none active:duration-0 focus-visible:ring-2 focus-visible:ring-primary-500/40'

/**
 * The chosen segment everywhere — tabs, button groups, toolbar segments and the Color mode picker.
 * One solid primary fill with a white label, hover lighter and press deeper, exactly like the one
 * filled Button. Spelled out rather than built from `buttonVariants` because these are attribute
 * selectors, and Tailwind only sees literal class names.
 */
export const segmentActiveStyles =
  'bg-primary-600 text-white hover:bg-primary-500 active:bg-primary-700 dark:bg-primary-600 dark:text-white dark:hover:bg-primary-500 dark:active:bg-primary-700'

/** The same fill, applied to Radix's `data-state=active`, for Tabs triggers. */
export const tabActiveStyles =
  'data-[state=active]:bg-primary-600 data-[state=active]:text-white data-[state=active]:hover:bg-primary-500 data-[state=active]:active:bg-primary-700 dark:data-[state=active]:bg-primary-600 dark:data-[state=active]:text-white dark:data-[state=active]:hover:bg-primary-500 dark:data-[state=active]:active:bg-primary-700'

export const segmentIdleStyles =
  'text-gray-600 hover:bg-hover hover:text-gray-900 active:bg-press dark:text-gray-400 dark:hover:text-white'

export const toolbarTrayStyles = cn(toolbarControlHeightStyles, segmentedTrackStyles)

export const toolbarSegmentStyles = cn(segmentStyles, 'min-w-10 px-2.5 sm:min-w-7')

export const toolbarSegmentActiveStyles = segmentActiveStyles

export const toolbarSegmentIdleStyles = segmentIdleStyles

export const toolbarInputStyles = cn(
  toolbarControlHeightStyles,
  'w-full border border-line-strong bg-gray-100 py-0 pr-3 pl-7 text-xs text-gray-800 outline-none transition-colors',
  'placeholder:text-gray-500 hover:border-gray-500 focus-visible:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-500/40',
  'dark:bg-gray-900/70 dark:text-gray-200',
)
