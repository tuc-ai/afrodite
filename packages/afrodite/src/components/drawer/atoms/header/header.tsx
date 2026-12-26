import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex items-start gap-3 border-border border-b px-5 py-5 sm:px-8 sm:py-6',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerHeaderProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Cabeçalho do painel: voltar, título/subtítulo e fechar. */
export const DrawerHeader: FC<DrawerHeaderProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.header} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
