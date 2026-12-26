'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useSelect } from '../../hooks/context.select.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'min-w-0 flex-1 truncate',
      custom: '',
    },
    empty: {
      true: 'text-content-subtle',
      false: '',
    },
  },
  defaultVariants: { variant: 'standard', empty: false },
})

export type SelectValueProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  Pick<VariantProps<typeof variants>, 'variant'>

/** Rótulo da opção escolhida — ou o placeholder, esmaecido, enquanto não há escolha. */
export const SelectValue: FC<SelectValueProps> = ({ className, variant, ...rest }) => {
  const { selected, placeholder } = useSelect()

  return (
    <span {...rest} data-tag={tags.value} className={cn(variants({ variant, empty: !selected }), className)}>
      {selected?.label ?? placeholder}
    </span>
  )
}
