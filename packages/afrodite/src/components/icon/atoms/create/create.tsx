import type { FC, SVGProps } from 'react'
import { cn } from '../../../../cn.ts'
import type { IconData } from '../../../../icons/types.ts'
import { tags } from '../../props.ts'

/** The icon prop contract. `strokeWidth` is accepted and dropped: the glyphs are solid. */
export type IconProps = Omit<SVGProps<SVGSVGElement>, 'ref'> & {
  size?: number | string
}

export type IconComponent = FC<IconProps>

export const Glyph: FC<IconProps & { data: IconData }> = ({
  data: { key, d },
  size = 24,
  strokeWidth: _strokeWidth,
  className,
  ...rest
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    fillRule="evenodd"
    aria-hidden="true"
    {...rest}
    data-icon={key}
    data-tag={tags.root}
    className={cn(className)}
  >
    <path d={d} />
  </svg>
)
