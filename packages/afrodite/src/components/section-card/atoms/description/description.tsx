import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-1 max-w-prose text-content-muted text-sm',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardDescriptionProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

export const SectionCardDescription: FC<SectionCardDescriptionProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <p {...rest} data-tag={tags.description} className={cn(variants({ variant }), className)}>
    {children}
  </p>
)
