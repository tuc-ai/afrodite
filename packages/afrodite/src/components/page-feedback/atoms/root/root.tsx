import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'min-h-dvh bg-surface',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PageFeedbackRootProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

/** Estado de página inteira para falhas de navegação, sessão e autorização. */
export const PageFeedbackRoot: FC<PageFeedbackRootProps> = ({ children, className, variant, ...rest }) => (
  <main {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </main>
)
