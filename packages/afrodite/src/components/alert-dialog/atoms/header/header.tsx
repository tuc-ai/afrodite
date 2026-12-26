import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex items-start justify-between gap-5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogHeaderProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Linha do topo: ícone do tom à esquerda, fechar à direita. */
export const AlertDialogHeader: FC<AlertDialogHeaderProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.header} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
