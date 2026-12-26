import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-1 text-content-muted text-sm leading-relaxed',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerSubtitleProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const DrawerSubtitle: FC<DrawerSubtitleProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.subtitle} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
