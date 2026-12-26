import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'min-w-0',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardDefinitionItemProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const SectionCardDefinitionItem: FC<SectionCardDefinitionItemProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.definition.item} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
