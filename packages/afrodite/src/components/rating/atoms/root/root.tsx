import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'
import { ratingFills } from '../../rating.fill.ts'
import { RatingStar } from '../star/star.tsx'

const variants = cva('group/rating inline-flex items-center', {
  variants: {
    variant: {
      standard: 'gap-1',
      custom: '',
    },
    size: {
      sm: '',
      md: '',
      lg: '',
    },
  },
  defaultVariants: { variant: 'standard', size: 'md' },
})

export type RatingRootProps = Omit<HTMLAttributes<HTMLSpanElement>, 'role'> &
  VariantProps<typeof variants> & {
    /** A nota, de 0 a 5 (fração pinta parte da estrela). */
    value: number | null
    label: string
  }

export const RatingRoot: FC<RatingRootProps> = ({
  children,
  className,
  variant,
  size,
  value,
  label,
  ...rest
}) => (
  <span
    {...rest}
    data-size={size ?? 'md'}
    data-tag={tags.root}
    className={cn(variants({ variant, size }), className)}
  >
    <span role="img" aria-label={label} className="inline-flex items-center gap-0.5">
      {ratingFills(value).map((fill, index) => (
        // A posição é a identidade da estrela: a lista é fixa (5) e nunca reordena.
        // biome-ignore lint/suspicious/noArrayIndexKey: lista fixa de 5 posições.
        <RatingStar key={index} fill={fill} />
      ))}
    </span>
    {children}
  </span>
)
