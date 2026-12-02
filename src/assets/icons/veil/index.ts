export type { IconNode, IconProps, VeilIconComponent, VeilIconProps, VeilIcon } from './createIcon'
export * from './line'
export * from './solid'
export * from './channels'

/* Names still used by app code that are not separate drawings in the kit. */
export { ChartColumn as ChartBar, Circle as CircleDashed, Flag as MapPin, RefreshCw as Repeat } from './line'
