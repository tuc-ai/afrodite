import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex shrink-0 items-center justify-end gap-3 border-border border-t px-6 py-4',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDialogFooterProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

/** Irmão do `Body`, fora da área que rola — nunca `sticky` dentro dele. */
export const ModalDialogFooter: FC<ModalDialogFooterProps> = ({ children, className, variant, ...rest }) => (
  <footer {...rest} data-tag={tags.dialog.footer} className={cn(variants({ variant }), className)}>
    {children}
  </footer>
)
