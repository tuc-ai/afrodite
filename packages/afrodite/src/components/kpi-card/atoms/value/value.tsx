import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { heroValueSize } from '../../kpi-card.hero.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      // `text-(length:--kpi-hero-size,30px)` vence `text-[30px]` (o `twMerge` fica com o último
      // tamanho) e cai nos 30px quando o valor não é texto. Vem ANTES de `leading-none`:
      // o `twMerge` descarta o `leading-*` anterior a um tamanho de fonte.
      standard:
        'min-w-0 font-bold text-[30px] text-(length:--kpi-hero-size,30px) text-content leading-none tabular-nums',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type KpiCardValueProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  VariantProps<typeof variants> & {
    /** Valor em destaque (número herói). */
    value: ReactNode
  }

/** O número herói: corpo em `cqw`, pelo comprimento do texto (ver `kpi-card.hero.ts`). */
export const KpiCardValue: FC<KpiCardValueProps> = ({ className, variant, value, style, ...rest }) => {
  const size = heroValueSize(value)

  return (
    <span
      {...rest}
      style={size ? ({ ...style, '--kpi-hero-size': size } as CSSProperties) : style}
      data-tag={tags.value}
      className={cn(variants({ variant }), className)}
    >
      {value}
    </span>
  )
}
