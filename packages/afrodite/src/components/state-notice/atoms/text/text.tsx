import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-pretty text-base text-content-muted group-data-[scale=compact]/state-notice:text-sm',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type StateNoticeTextProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

/** Texto de apoio: o porquê, ou o que fazer. */
export const StateNoticeText: FC<StateNoticeTextProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.text} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
