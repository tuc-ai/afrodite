import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export const fieldRowVariants = cva('', {
  variants: {
    orientation: {
      vertical: '',
      horizontal:
        'grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-baseline gap-x-3 gap-y-1 *:first:mb-0 *:not-first:col-start-2',
    },
  },
  defaultVariants: { orientation: 'vertical' },
})

export type FieldOrientation = NonNullable<VariantProps<typeof fieldRowVariants>['orientation']>

/** Moldura do controle: `boxed` (padrão) ou `inline`, sem borda nem fundo em repouso. */
export type FieldAppearance = 'boxed' | 'inline'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-col gap-1.5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TextFieldRootProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof variants> &
  VariantProps<typeof fieldRowVariants>

export const TextFieldRoot: FC<TextFieldRootProps> = ({
  children,
  className,
  variant,
  orientation,
  ...rest
}) => (
  <div
    {...rest}
    data-tag={tags.root}
    className={cn(variants({ variant }), fieldRowVariants({ orientation }), className)}
  >
    {children}
  </div>
)
