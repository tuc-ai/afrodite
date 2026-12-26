import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'shrink-0 border-border border-t bg-(--surface-overlay) px-5 py-4 sm:rounded-bl-2xl sm:px-8 sm:py-5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerFooterProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * Action footer, OUTSIDE the scrolling area. A `sticky` footer inside the
 * body does not cover the scroll's bottom padding: content slides under it
 * and shows in the gap between the footer and the edge. A submit button here ties to the
 * `<form>` do corpo por `form={id}`.
 */
export const DrawerFooter: FC<DrawerFooterProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.footer} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
