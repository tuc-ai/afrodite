import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'absolute inset-0 flex items-center justify-center p-5',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type SkeletonFallbackOverlayProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Camada por cima do esqueleto parado que centraliza o card do aviso. */
export const SkeletonFallbackOverlay: FC<SkeletonFallbackOverlayProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.fallback.overlay} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
