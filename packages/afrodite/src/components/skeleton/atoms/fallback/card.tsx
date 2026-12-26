import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'card w-full max-w-md px-5 py-4 shadow-sm',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type SkeletonFallbackCardProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Small card that takes the notice (`StateNotice.*`, `scale="compact"`, unframed). */
export const SkeletonFallbackCard: FC<SkeletonFallbackCardProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.fallback.card} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
