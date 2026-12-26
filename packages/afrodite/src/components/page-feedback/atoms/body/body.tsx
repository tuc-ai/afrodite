import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'mx-auto grid min-h-[calc(100dvh-5rem)] w-full max-w-6xl items-center gap-6 px-5 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-12 lg:gap-16',
      section:
        'mx-auto grid w-full max-w-5xl items-center gap-6 py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10 md:py-12',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackBodyProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

/** Grade de duas colunas: ilustração (`Figure`) e texto (`Content`). */
export const PageFeedbackBody: FC<PageFeedbackBodyProps> = ({ children, className, variant, ...rest }) => (
  <section {...rest} data-tag={tags.body} className={cn(variants({ variant }), className)}>
    {children}
  </section>
)
