import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { Star } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      // O tamanho segue o `size` do `Rating.Root` (`group/rating` + `data-size`), sem prop repetida.
      standard:
        'relative inline-flex size-4 shrink-0 group-data-[size=sm]/rating:size-3.5 group-data-[size=lg]/rating:size-5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type RatingStarProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof variants> & {
    /** Quanto da estrela pinta, de 0 a 1 (a fração da última estrela de 4,6). */
    fill: number
  }

/**
 * Uma estrela: o contorno no tom de borda e, por cima, a estrela cheia cortada
 * na largura da fração (`--fill`). Decorativa — quem anuncia a nota é o
 * `Rating.Root` (`role="img"` com o rótulo).
 */
export const RatingStar: FC<RatingStarProps> = ({ className, variant, fill, ...rest }) => (
  <span
    {...rest}
    aria-hidden="true"
    data-tag={tags.star}
    className={cn(variants({ variant }), className)}
    style={{ '--fill': `${Math.min(Math.max(fill, 0), 1) * 100}%` } as CSSProperties}
  >
    <Star className="size-full text-border-strong" strokeWidth={1.75} />
    <span className="absolute inset-y-0 left-0 w-(--fill) overflow-hidden">
      <Star className="size-full min-w-full fill-warning text-warning" strokeWidth={1.75} />
    </span>
  </span>
)
