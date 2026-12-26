import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { Button, type ButtonProps } from '../../../button/index.tsx'

const variants = cva('', {
  variants: {
    size: {
      sm: 'size-9',
      md: 'size-11',
      lg: 'size-12',
    },
  },
  defaultVariants: { size: 'md' },
})

export type IconButtonRootProps = Omit<ButtonProps, 'children' | 'size' | 'pendingLabel'> &
  VariantProps<typeof variants> & {
    children: ReactNode
    label: string
  }

/**
 * Botão só de ícone: `Button.Root` com `size="icon"`; `label` vira nome acessível
 * (`aria-label`) e dica (`title`, que `title={undefined}` desliga quando um `Tooltip`
 * envolve o botão). Não emite `data-tag` próprio — o DOM fica com o `button:root`.
 */
export const IconButtonRoot: FC<IconButtonRootProps> = ({
  children,
  className,
  size,
  label,
  type = 'button',
  ...rest
}) => (
  <Button.Root
    title={label}
    {...rest}
    type={type}
    size="icon"
    aria-label={label}
    className={cn(variants({ size }), className)}
  >
    {children}
  </Button.Root>
)
