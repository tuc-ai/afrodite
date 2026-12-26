import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-4 max-w-xl font-semibold text-3xl text-content leading-tight sm:text-4xl',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackTitleProps = HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof variants> & {
    /** `h1` na página de falha; `h2` quando o estado mora dentro de uma página (`Section`). */
    as?: 'h1' | 'h2'
  }

export const PageFeedbackTitle: FC<PageFeedbackTitleProps> = ({
  children,
  className,
  variant,
  as: Heading = 'h1',
  ...rest
}) => (
  <Heading {...rest} data-tag={tags.title} className={cn(variants({ variant }), className)}>
    {children}
  </Heading>
)
