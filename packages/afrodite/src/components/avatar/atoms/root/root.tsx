import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-subtle font-semibold text-[11px] text-accent-subtle-content',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AvatarRootProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

/** Avatar circular pequeno com as iniciais do usuário (ou ícone de pessoa sem nome). */
export const AvatarRoot: FC<AvatarRootProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} aria-hidden data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
