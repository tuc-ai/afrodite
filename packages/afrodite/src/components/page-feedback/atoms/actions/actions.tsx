import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-7 flex flex-wrap items-center gap-3',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackActionsProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Linha de ações (o `Button.Root asChild` com o link de saída). */
export const PageFeedbackActions: FC<PageFeedbackActionsProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.actions} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
