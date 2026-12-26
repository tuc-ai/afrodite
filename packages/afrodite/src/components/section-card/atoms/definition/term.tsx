import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-medium text-content-muted text-xs uppercase tracking-wider',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardDefinitionTermProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

export const SectionCardDefinitionTerm: FC<SectionCardDefinitionTermProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <dt {...rest} data-tag={tags.definition.term} className={cn(variants({ variant }), className)}>
    {children}
  </dt>
)
