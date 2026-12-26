import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-wrap items-center gap-2 sm:gap-3',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerTitleRowProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Linha do título com a ação opcional (`Drawer.Action`) ao lado. */
export const DrawerTitleRow: FC<DrawerTitleRowProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.titleRow} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
