import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'shrink-0',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerActionProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Ação ao lado do título (ex.: um chip de status). */
export const DrawerAction: FC<DrawerActionProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.action} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
