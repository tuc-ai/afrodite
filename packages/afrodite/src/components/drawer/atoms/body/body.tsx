import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      // `pt` on the body: without it content is glued to the header edge — the top gap belongs to the body, not to each screen's first child.
      standard:
        'flex flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-5 pb-5 text-content-muted sm:px-8 sm:pt-6 sm:pb-8',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerBodyProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Área que rola dentro do painel. */
export const DrawerBody: FC<DrawerBodyProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.body} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
