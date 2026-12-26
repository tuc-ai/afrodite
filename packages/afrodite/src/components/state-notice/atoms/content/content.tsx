import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      /** `mr-auto` keeps it at the left of the reversed row of the `Root`, with or without a drawing. */
      standard:
        'wrap-anywhere mr-auto flex min-w-0 max-w-md flex-col items-start gap-3 group-data-[scale=compact]/state-notice:gap-1',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type StateNoticeContentProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** The column of title, supporting text and action, at the left of (or below) the drawing. */
export const StateNoticeContent: FC<StateNoticeContentProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.content} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
