import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardDefinitionListProps = HTMLAttributes<HTMLDListElement> & VariantProps<typeof variants>

/** Lista termo → valor (dados somente leitura de um detalhe). */
export const SectionCardDefinitionList: FC<SectionCardDefinitionListProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <dl {...rest} data-tag={tags.definition.list} className={cn(variants({ variant }), className)}>
    {children}
  </dl>
)
