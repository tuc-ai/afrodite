import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, Ref } from 'react'
import { cn } from '../../../../../cn.ts'
import { IconButton, type IconButtonRootProps } from '../../../../icon-button/index.tsx'
import { Tooltip } from '../../../../tooltip/index.tsx'

/** `[&_svg]:size-4.5` vence o `size-5` do ícone (seletor descendente, mais específico). */
const variants = cva('relative z-10 [&_svg]:size-4.5', {
  variants: {
    tone: {
      neutral: '',
      danger:
        'hover:bg-danger-subtle hover:text-danger focus-visible:bg-danger-subtle focus-visible:text-danger',
    },
  },
  defaultVariants: { tone: 'neutral' },
})

export type TableActionIconProps = Omit<
  IconButtonRootProps,
  'appearance' | 'palette' | 'radius' | 'size' | 'asChild'
> &
  VariantProps<typeof variants> & {
    ref?: Ref<HTMLButtonElement>
  }

export const TableActionIcon: FC<TableActionIconProps> = ({ children, className, tone, label, ...rest }) => (
  <Tooltip.Root content={label} side="top">
    <IconButton.Root
      {...rest}
      appearance="outline"
      palette="neutral"
      radius="full"
      label={label}
      className={cn(variants({ tone }), className)}
    >
      {children}
    </IconButton.Root>
  </Tooltip.Root>
)
