import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva(
  'absolute inset-x-0 top-0 bottom-7 flex items-center justify-between gap-3 transition-[opacity,translate] delay-(--duration-fast) duration-(--duration-fast) ease-out',
  {
    variants: {
      /** Há `KpiCard.Details` antes: o valor sobe e some no hover/foco dele. */
      withDetails: {
        true: 'peer-hover/details:-translate-y-1 peer-hover/details:opacity-0 peer-hover/details:delay-0 peer-focus/details:-translate-y-1 peer-focus/details:opacity-0 peer-focus/details:delay-0',
        false: '',
      },
    },
    defaultVariants: {
      withDetails: false,
    },
  },
)

export type KpiCardHeroProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Faixa do número herói e do selo do ícone. */
export const KpiCardHero: FC<KpiCardHeroProps> = ({ children, className, withDetails, ...rest }) => (
  <div {...rest} data-kpi-value data-tag={tags.hero} className={cn(variants({ withDetails }), className)}>
    {children}
  </div>
)
