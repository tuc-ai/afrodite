import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-semibold text-content text-lg',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardTitleProps = HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof variants>

/** Título da seção. Passe `id` aqui e `aria-labelledby` no `Root` para nomear a região. */
export const SectionCardTitle: FC<SectionCardTitleProps> = ({ children, className, variant, ...rest }) => (
  <h2 {...rest} data-tag={tags.title} className={cn(variants({ variant }), className)}>
    {children}
  </h2>
)
