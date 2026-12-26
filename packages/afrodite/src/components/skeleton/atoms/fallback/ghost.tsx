import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('h-full [&_.animate-pulse]:animate-none', {
  variants: {
    /** O mesmo `stretch` do `Skeleton.Fallback.Root`. */
    stretch: {
      true: 'flex min-h-0 flex-1 flex-col',
      false: '',
    },
  },
  defaultVariants: {
    stretch: false,
  },
})

export type SkeletonFallbackGhostProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * O esqueleto do bloco — o MESMO que o `<Suspense>` dele mostra — parado (sem
 * pulso). É decorativo (`aria-hidden`); só o aviso chega ao leitor de tela.
 */
export const SkeletonFallbackGhost: FC<SkeletonFallbackGhostProps> = ({
  children,
  className,
  stretch,
  ...rest
}) => (
  <div
    {...rest}
    aria-hidden="true"
    data-tag={tags.fallback.ghost}
    className={cn(variants({ stretch }), className)}
  >
    {children}
  </div>
)
