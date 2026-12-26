import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'absolute inset-0 z-1 rounded-xl',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type KpiCardLinkProps = Omit<ComponentProps<'a'>, 'children' | 'aria-label'> &
  VariantProps<typeof variants> & {
    /** Nome acessível do link — diz o que o clique faz, não repete o rótulo. */
    label: string
    /** O recorte que o link aplica já está ativo: `aria-current`. */
    active?: boolean
  }

export const KpiCardLink: FC<KpiCardLinkProps> = ({
  className,
  variant,
  label,
  active = false,
  href,
  ...rest
}) => (
  <a
    {...rest}
    href={href}
    aria-label={label}
    aria-current={active ? 'true' : undefined}
    data-tag={tags.link}
    className={cn(variants({ variant }), className)}
  />
)
