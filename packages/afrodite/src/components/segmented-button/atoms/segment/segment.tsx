import { cva } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva(
  [
    'flex h-full flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap px-3',
    'font-medium text-sm transition-colors duration-(--duration-fast)',
    '[&:not(:first-child)]:border-l [&:not(:first-child)]:border-border',
  ],
  {
    variants: {
      state: {
        selected: 'bg-accent-subtle font-semibold text-accent-subtle-content',
        unselected: 'text-content-muted hover:bg-surface-hover',
      },
    },
    defaultVariants: { state: 'unselected' },
  },
)

export type SegmentedButtonSegmentProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Active segment: `aria-pressed` (or `aria-selected` with `role="tab"`) and the variant `state` axis. */
  selected: boolean
}

export const SegmentedButtonSegment: FC<SegmentedButtonSegmentProps> = ({
  children,
  className,
  selected,
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    {...(rest.role === 'tab' ? { 'aria-selected': selected } : { 'aria-pressed': selected })}
    data-tag={tags.segment}
    className={cn(variants({ state: selected ? 'selected' : 'unselected' }), className)}
  >
    <span className="truncate">{children}</span>
  </button>
)
