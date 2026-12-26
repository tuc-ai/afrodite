import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'text-balance font-semibold text-content text-xl group-data-[scale=compact]/state-notice:text-base',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type StateNoticeTitleProps = HTMLAttributes<HTMLElement> &
  VariantProps<typeof variants> & {
    /** `h2` when the state is the whole content of the page. */
    as?: 'span' | 'h2'
  }

export const StateNoticeTitle: FC<StateNoticeTitleProps> = ({
  children,
  className,
  variant,
  as: Tag = 'span',
  ...rest
}) => (
  <Tag {...rest} data-tag={tags.title} className={cn(variants({ variant }), className)}>
    {children}
  </Tag>
)
