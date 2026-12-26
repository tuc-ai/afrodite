import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-sm font-medium text-content',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TextFieldLabelProps = LabelHTMLAttributes<HTMLLabelElement> &
  VariantProps<typeof variants> & {
    /** Mostra o asterisco visual; o `required` do campo é que anuncia a obrigatoriedade. */
    required?: boolean
  }

/**
 * O asterisco visual de obrigatório, para rótulos montados à mão (`legend`, `span`). Só visual: quem
 * anuncia a obrigatoriedade é o `required` (ou a descrição) do próprio campo.
 */
export const TextFieldRequiredMark: FC = () => (
  <span aria-hidden="true" className="ml-0.5 text-danger">
    *
  </span>
)

/** Rótulo do campo — `placeholder` **não** é rótulo. */
export const TextFieldLabel: FC<TextFieldLabelProps> = ({
  children,
  className,
  variant,
  htmlFor,
  required,
  ...rest
}) => (
  <label {...rest} htmlFor={htmlFor} data-tag={tags.label} className={cn(variants({ variant }), className)}>
    {children}
    {required && <TextFieldRequiredMark />}
  </label>
)
