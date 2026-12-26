import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'order-2 flex justify-center md:order-1',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackFigureProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Coluna da ilustração — abaixo do texto no celular, à esquerda a partir de `md`. */
export const PageFeedbackFigure: FC<PageFeedbackFigureProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.figure} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
