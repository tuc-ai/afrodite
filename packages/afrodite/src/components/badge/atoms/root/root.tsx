import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export const badgeVariants = cva(
  'inline-flex w-fit items-center gap-1 rounded-full border px-3 py-1 font-semibold text-xs',
  {
    variants: {
      palette: {
        neutral: 'border-border bg-surface-raised text-content',
        brand: 'border-accent bg-accent-subtle text-accent-subtle-content',
        danger: 'border-danger bg-danger-subtle text-danger',
        success: 'border-success bg-success-subtle text-success',
        warning: 'border-warning bg-warning-subtle text-warning',
        info: 'border-info bg-info-subtle text-info',
      },
      emphasis: {
        normal: '',
        strong: 'uppercase tracking-[0.12em]',
      },
    },
    defaultVariants: {
      palette: 'neutral',
      emphasis: 'strong',
    },
  },
)

export type BadgeRootProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof badgeVariants>

export const BadgeRoot: FC<BadgeRootProps> = ({ children, className, palette, emphasis, ...rest }) => (
  <span {...rest} data-tag={tags.root} className={cn(badgeVariants({ palette, emphasis }), className)}>
    {children}
  </span>
)
