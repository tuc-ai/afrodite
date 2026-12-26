import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex min-h-full w-full flex-col gap-6 px-5 py-8 sm:px-6 lg:px-8',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type PageHeaderShellProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const PageHeaderShell: FC<PageHeaderShellProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.shell} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
