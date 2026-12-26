import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'animate-pulse rounded-md bg-surface-sunken',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type SkeletonRootProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * Bloco pulsante de carregamento.
 *
 * `surface-sunken` porque o esqueleto é um "vazio" da superfície — e o token já
 * resolve o tema escuro sem `dark:` (`prefers-reduced-motion` congela o pulso
 * globalmente no `afrodite.css`).
 */
export const SkeletonRoot: FC<SkeletonRootProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
