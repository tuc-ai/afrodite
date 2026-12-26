import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'order-1 min-w-0 md:order-2',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackContentProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Coluna do texto: `Eyebrow`, `Title`, `Description` e `Actions`. */
export const PageFeedbackContent: FC<PageFeedbackContentProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.content} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
