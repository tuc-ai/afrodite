import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

// Entra só depois que o herói saiu (ver `KpiCard.Hero`). A faixa sobe 8px no respiro
// do card (`-top-2`) e a entrelinha é `snug`: três linhas a 13px (~54px) cabem sem
// invadir o rótulo no pé, que segue visível porque é ele que está sob o cursor.
const variants = cva('', {
  variants: {
    variant: {
      standard:
        'pointer-events-none absolute inset-x-0 -top-2 bottom-7 flex translate-y-1 items-center opacity-0 transition-[opacity,translate] duration-(--duration-fast) ease-out peer-hover/details:translate-y-0 peer-hover/details:opacity-100 peer-hover/details:delay-(--duration-fast) peer-focus/details:translate-y-0 peer-focus/details:opacity-100 peer-focus/details:delay-(--duration-fast)',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type KpiCardDescriptionProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Explicação que substitui o valor ao passar o mouse ou focar o `KpiCard.Details`. */
export const KpiCardDescription: FC<KpiCardDescriptionProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div
    {...rest}
    data-kpi-description
    data-tag={tags.description}
    className={cn(variants({ variant }), className)}
  >
    <span className="line-clamp-3 text-[13px] text-content leading-snug">{children}</span>
  </div>
)
