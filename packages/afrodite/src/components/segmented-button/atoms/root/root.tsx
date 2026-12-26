import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex h-10 w-full overflow-hidden rounded-xl border border-border bg-surface',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SegmentedButtonRootProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * Controle segmentado (ex.: alternar entre duas visões).
 * `div` (não `<fieldset>`): flex em fieldset colapsa a altura no Safari.
 */
export const SegmentedButtonRoot: FC<SegmentedButtonRootProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
