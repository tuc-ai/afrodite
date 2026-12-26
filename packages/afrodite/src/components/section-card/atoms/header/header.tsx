import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-wrap items-start justify-between gap-3',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardHeaderProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

export const SectionCardHeader: FC<SectionCardHeaderProps> = ({ children, className, variant, ...rest }) => (
  <header {...rest} data-tag={tags.header} className={cn(variants({ variant }), className)}>
    {children}
  </header>
)
