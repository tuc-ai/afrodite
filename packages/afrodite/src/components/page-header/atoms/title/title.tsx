import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-semibold text-2xl text-content tracking-[-0.02em]',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type PageHeaderTitleProps = HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof variants>

export const PageHeaderTitle: FC<PageHeaderTitleProps> = ({ children, className, variant, ...rest }) => (
  <h1 {...rest} data-tag={tags.title} className={cn(variants({ variant }), className)}>
    {children}
  </h1>
)
