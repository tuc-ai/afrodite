import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-xs text-content-muted',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CheckboxDescriptionProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof variants>

/**
 * Linha de apoio do checkbox — presentacional, sem estado: fica server-safe.
 * Sem `id` automático: quem a usa passa `id` aqui e o mesmo valor em
 * `aria-describedby` no `Checkbox.Indicator`.
 */
export const CheckboxDescription: FC<CheckboxDescriptionProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <span {...rest} data-tag={tags.description} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
