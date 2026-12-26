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

export type SectionCardHeadingProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Coluna do título e da descrição (à esquerda das ações). */
export const SectionCardHeading: FC<SectionCardHeadingProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.heading} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
