import { forwardRef, type ForwardRefExoticComponent, type RefAttributes, type SVGProps } from 'react'

/** 0 stroke, 1 secondary stroke, 2 faded stroke, 3 dot, 4 solid shape, 5 faded solid shape */
export type IconNode = ReadonlyArray<readonly [kind: number, d: string]>

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** Width and height. Default 24. */
  size?: number | string
  /** Default "currentColor". */
  color?: string
  /** Same scale as the drawings it replaces (default 2). Solid icons ignore it. */
  strokeWidth?: number | string
  /** Keep the stroke the same pixel width at any size. */
  absoluteStrokeWidth?: boolean
}

export type VeilIcon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>
/** Compatibility aliases for components that accept a generic icon prop type. */
export type VeilIconComponent = VeilIcon
export type VeilIconProps = IconProps

/* The drawings sit on a 24 grid cropped to 21 units, the same crop as Veil's channel icons. */
const CROP = 21
const VIEW_BOX = '1.5 1.5 21 21'
const OPACITY: Record<number, number> = { 1: 0.6, 2: 0.28, 5: 0.28 }

export function createIcon(name: string, displayName: string, nodes: IconNode, solid = false): VeilIcon {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 24, color = 'currentColor', strokeWidth = 2, absoluteStrokeWidth, className, children, ...rest },
    ref,
  ) {
    const px = Number(size)
    const scale = absoluteStrokeWidth && px > 0 ? CROP / px : CROP / 24
    const labelled = Object.keys(rest).some((key) => key.startsWith('aria-') || key === 'role' || key === 'title')
    const dotColor = rest.stroke ?? color

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={VIEW_BOX}
        fill={solid ? color : 'none'}
        stroke={solid ? 'none' : color}
        strokeWidth={solid ? undefined : Number(strokeWidth) * scale}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={['veil-icon', `veil-icon-${name}`, solid && 'veil-icon-solid', className].filter(Boolean).join(' ')}
        aria-hidden={children || labelled ? undefined : true}
        {...rest}
      >
        {children}
        {nodes.map(([kind, d], index) => (
          <path
            key={index}
            d={d}
            opacity={OPACITY[kind]}
            fillRule={kind >= 4 ? 'evenodd' : undefined}
            fill={kind === 3 ? dotColor : undefined}
            stroke={kind === 3 ? 'none' : undefined}
          />
        ))}
      </svg>
    )
  })
  Icon.displayName = displayName
  return Icon
}
