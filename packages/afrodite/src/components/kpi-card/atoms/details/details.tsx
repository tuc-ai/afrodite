import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { Info } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        "group/details peer/details absolute inset-x-0 bottom-0 z-10 flex min-h-7 cursor-help items-center justify-between gap-2 rounded-md text-left text-content-muted transition-colors duration-(--duration-fast) after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:text-content",
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type KpiCardDetailsProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> &
  VariantProps<typeof variants> & {
    /** Nome acessível do botão de informação. */
    label: string
    /** O rótulo visível do indicador. */
    children: ReactNode
  }

/**
 * Linha de informação no pé do card: hover/foco faz valor e ícone cederem lugar
 * à explicação (`peer/details`), sem tooltip. Precisa vir ANTES de `KpiCard.Hero`
 * e `KpiCard.Description` — o `peer-*` só enxerga irmãos seguintes.
 */
export const KpiCardDetails: FC<KpiCardDetailsProps> = ({ children, className, variant, label, ...rest }) => (
  <button
    type="button"
    {...rest}
    aria-label={label}
    data-tag={tags.details}
    className={cn(variants({ variant }), className)}
  >
    <span className="min-w-0 flex-1 truncate font-medium text-[12px] leading-tight">{children}</span>
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full transition-colors duration-(--duration-fast) group-hover/details:bg-surface-hover">
      <Info className="size-4" aria-hidden="true" />
    </span>
  </button>
)
