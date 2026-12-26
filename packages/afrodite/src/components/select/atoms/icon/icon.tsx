'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { ChevronDown, type IconProps } from '../../../icon/index.tsx'
import { useSelect } from '../../hooks/context.select.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'size-4 shrink-0 text-content-muted transition-transform duration-(--duration-base) ease-out',
      custom: '',
    },
    open: {
      true: 'rotate-180',
      false: '',
    },
    // `inline`: o chevron aparece no hover, no foco e aberto; some se desabilitado.
    // Em tela de toque (sem hover) fica sempre visível.
    appearance: {
      boxed: '',
      inline: [
        'opacity-0 transition-[rotate,opacity] pointer-coarse:opacity-100',
        'group-hover/trigger:opacity-100 group-focus-visible/trigger:opacity-100 group-disabled/trigger:hidden',
      ],
    },
  },
  compoundVariants: [{ appearance: 'inline', open: true, class: 'opacity-100' }],
  defaultVariants: { variant: 'standard', open: false, appearance: 'boxed' },
})

export type SelectIconProps = IconProps & Pick<VariantProps<typeof variants>, 'variant'>

/** Chevron do gatilho — gira enquanto a lista está aberta. */
export const SelectIcon: FC<SelectIconProps> = ({ className, variant, ...rest }) => {
  const { open, appearance } = useSelect()

  return (
    <ChevronDown
      {...rest}
      aria-hidden="true"
      data-tag={tags.icon}
      className={cn(variants({ variant, open, appearance }), className)}
    />
  )
}
