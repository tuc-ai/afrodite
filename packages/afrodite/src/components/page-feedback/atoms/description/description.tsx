import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-4 max-w-xl text-base text-content-muted leading-7',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackDescriptionProps = HTMLAttributes<HTMLParagraphElement> &
  VariantProps<typeof variants>

export const PageFeedbackDescription: FC<PageFeedbackDescriptionProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <p {...rest} data-tag={tags.description} className={cn(variants({ variant }), className)}>
    {children}
  </p>
)
