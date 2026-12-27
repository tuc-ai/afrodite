import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { TopLayer } from '../../../../top-layer.tsx'
import { tags } from '../../props.ts'

const viewportVariants = cva('pointer-events-none fixed z-80 flex w-120 max-w-[calc(100vw-2rem)] flex-col', {
  variants: {
    placement: {
      'bottom-right': 'right-4 bottom-4',
      'bottom-left': 'left-4 bottom-4',
      'top-right': 'top-4 right-4',
      'top-center': '-translate-x-1/2 top-4 left-1/2',
    },
    gap: {
      cozy: 'gap-2',
      loose: 'gap-3',
    },
  },
  defaultVariants: { placement: 'top-right', gap: 'cozy' },
})

export type ToastViewportProps = HTMLAttributes<HTMLOListElement> &
  VariantProps<typeof viewportVariants> & {
    /** Nome acessível da lista (ex.: "Notificações"). Sem ele a lista fica anônima. */
    label?: string
  }

export const ToastViewport: FC<ToastViewportProps> = ({
  children,
  className,
  placement,
  gap,
  label,
  ...rest
}) => (
  <TopLayer>
    <ol
      {...rest}
      aria-label={label}
      data-tag={tags.viewport}
      data-placement={placement ?? 'top-right'}
      className={cn(viewportVariants({ placement, gap }), className)}
    >
      {children}
    </ol>
  </TopLayer>
)
