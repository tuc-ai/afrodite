import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mx-auto flex h-20 w-full max-w-6xl items-center px-5 sm:px-8',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackHeaderProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

/** Faixa do topo; o consumidor põe a marca (`BrandLogo.*`) dentro. */
export const PageFeedbackHeader: FC<PageFeedbackHeaderProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <header {...rest} data-tag={tags.header} className={cn(variants({ variant }), className)}>
    {children}
  </header>
)
