'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useDrawer } from '../../hooks/context.drawer.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'min-w-0 font-semibold text-2xl text-content',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerTitleProps = HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof variants>

/** Visible title that also names the dialog for assistive tech. */
export const DrawerTitle: FC<DrawerTitleProps> = ({ children, className, variant, ...rest }) => {
  const { titleId } = useDrawer()

  return (
    <h2 {...rest} id={titleId} data-tag={tags.title} className={cn(variants({ variant }), className)}>
      {children}
    </h2>
  )
}
