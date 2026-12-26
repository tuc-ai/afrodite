import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-normal opacity-80',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ChipDetailProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof variants>

/**
 * Second, lighter line: a qualifier of a compound label. On one line it
 * widened the whole table column; stacked, the pill is as wide as the
 * longer word. Screen readers and copy still get the full label — the
 * separator is `sr-only`.
 */
export const ChipDetail: FC<ChipDetailProps> = ({ children, className, variant, ...rest }) => (
  <>
    <span className="sr-only"> — </span>
    <span {...rest} data-tag={tags.detail} className={cn(variants({ variant }), className)}>
      {children}
    </span>
  </>
)
