import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent-subtle-content',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type KpiCardIconProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

/** Selo do ícone do indicador (ex.: <Icon className="size-5" />). */
export const KpiCardIcon: FC<KpiCardIconProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.icon} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
