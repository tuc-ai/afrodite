import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export const chipVariants = cva(
  // `whitespace-nowrap`: a two-word label in a tight column used to wrap inside the chip.
  'stripes inline-flex items-center gap-1 whitespace-nowrap rounded-sm border border-current/50 border-dotted px-3 py-1 font-bold text-xs',
  {
    variants: {
      variant: {
        success: 'bg-success-subtle text-success-subtle-content',
        info: 'bg-info-subtle text-info-subtle-content',
        warning: 'bg-warning-subtle text-warning-subtle-content',
        danger: 'bg-danger-subtle text-danger-subtle-content',
        neutral: 'bg-surface-sunken text-content-muted',
        custom: '',
      },
      layout: {
        inline: '',
        // Two lines need a softer corner than one; `rounded-md` keeps the same shape at the taller height.
        stacked: 'rounded-md',
      },
    },
    defaultVariants: { variant: 'neutral', layout: 'inline' },
  },
)

export type ChipVariant = NonNullable<VariantProps<typeof chipVariants>['variant']>

export type ChipRootProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof chipVariants>

/**
 * Status chip: text only, color reinforces the label. For a compound label
 * (`Chip.Content` + `Chip.Label` + `Chip.Detail`), use `layout="stacked"`.
 */
export const ChipRoot: FC<ChipRootProps> = ({ children, className, variant, layout, ...rest }) => (
  <span {...rest} data-tag={tags.root} className={cn(chipVariants({ variant, layout }), className)}>
    {children}
  </span>
)
