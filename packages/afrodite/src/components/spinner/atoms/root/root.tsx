import type { FC, SVGProps } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type SpinnerRootProps = SVGProps<SVGSVGElement> & {
  /** What is loading. Announced by screen readers. */
  label: string
}

/** Seven ribs of the shell lighting up in turn. For waits without a known shape; a list loads with a skeleton. */
export const SpinnerRoot: FC<SpinnerRootProps> = ({ className, label, ...rest }) => (
  <svg
    {...rest}
    viewBox="0 0 24 24"
    role="img"
    aria-label={label}
    data-tag={tags.root}
    className={cn('size-6 text-accent', className)}
  >
    {[-3, -2, -1, 0, 1, 2, 3].map((rib) => (
      <path
        key={rib}
        d="M12 17.5V5.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        transform={`rotate(${rib * 24} 12 20)`}
        className="motion-safe:animate-spinner-rib"
        style={{ animationDelay: `${(rib + 3) * 90}ms` }}
      />
    ))}
  </svg>
)
