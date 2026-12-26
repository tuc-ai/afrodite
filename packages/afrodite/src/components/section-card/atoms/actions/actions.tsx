import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex shrink-0 flex-wrap items-center gap-2',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardActionsProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Ações à direita do cabeçalho — renderize só quando houver ação. */
export const SectionCardActions: FC<SectionCardActionsProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.actions} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
