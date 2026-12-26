import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mb-2 flex items-center justify-between',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerNavRootProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Barra de navegação entre meses: anterior, rótulos dos meses e próximo. */
export const DatePickerNavRoot: FC<DatePickerNavRootProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.nav.root} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
