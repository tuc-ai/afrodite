import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-3 flex flex-wrap items-center gap-2 group-data-[scale=compact]/state-notice:mt-2',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type StateNoticeActionsProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** A ação do estado (criar, convidar, configurar), abaixo do texto, dentro do `Content`. */
export const StateNoticeActions: FC<StateNoticeActionsProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.actions} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
