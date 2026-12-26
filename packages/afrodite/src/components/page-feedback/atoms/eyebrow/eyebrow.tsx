import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

/** Selo acima do título; o tom segue o tipo de falha. Sem default: o consumidor sempre diz qual. */
export const pageFeedbackVariants = cva(
  'w-fit rounded-full border px-3 py-1 font-semibold text-xs uppercase',
  {
    variants: {
      variant: {
        'not-found': 'border-accent bg-accent-subtle text-accent-subtle-content',
        forbidden: 'border-warning bg-warning-subtle text-warning',
        unauthorized: 'border-info bg-info-subtle text-info',
        unavailable: 'border-warning bg-warning-subtle text-warning',
        custom: '',
      },
    },
  },
)

/**
 * The failure kinds (without the `custom` way out): `not-found`, `forbidden`, `unauthorized` and `unavailable`
 * (the read failed). Empty and no results are the `StateNotice`.
 */
export type PageFeedbackVariant = Exclude<
  NonNullable<VariantProps<typeof pageFeedbackVariants>['variant']>,
  'custom'
>

export type PageFeedbackEyebrowProps = HTMLAttributes<HTMLParagraphElement> & {
  variant: PageFeedbackVariant | 'custom'
}

export const PageFeedbackEyebrow: FC<PageFeedbackEyebrowProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <p {...rest} data-tag={tags.eyebrow} className={cn(pageFeedbackVariants({ variant }), className)}>
    {children}
  </p>
)
