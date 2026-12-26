import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, FormHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex min-h-0 flex-1 flex-col',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type FormDialogFormProps = FormHTMLAttributes<HTMLFormElement> & VariantProps<typeof variants>

export const FormDialogForm: FC<FormDialogFormProps> = ({ children, className, variant, ...rest }) => (
  <form noValidate {...rest} data-tag={tags.form} className={cn(variants({ variant }), className)}>
    {children}
  </form>
)
