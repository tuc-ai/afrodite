import { cva, type VariantProps } from 'class-variance-authority'
import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { type IconProps, RefreshCw } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mx-auto size-10 shrink-0 animate-spin text-content-muted opacity-70',
      compact: 'size-4 shrink-0 animate-spin text-content-muted',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableLoadingIconProps = IconProps & VariantProps<typeof variants>

export const TableLoadingIcon: FC<TableLoadingIconProps> = ({ variant, className, ...rest }) => (
  <RefreshCw
    {...rest}
    aria-hidden="true"
    className={cn(variants({ variant }), className)}
    data-tag={tags.loading.icon}
  />
)
