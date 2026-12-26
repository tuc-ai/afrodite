import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-1 break-words text-content text-sm',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardDefinitionValueProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

export const SectionCardDefinitionValue: FC<SectionCardDefinitionValueProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <dd {...rest} data-tag={tags.definition.value} className={cn(variants({ variant }), className)}>
    {children}
  </dd>
)
