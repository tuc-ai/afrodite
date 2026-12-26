import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-wrap items-center justify-between gap-x-6 gap-y-4',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type PageHeaderRootProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

export const PageHeaderRoot: FC<PageHeaderRootProps> = ({ children, className, variant, ...rest }) => (
  <header {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </header>
)
