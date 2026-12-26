import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { Check, Minus } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface text-transparent transition-colors duration-(--duration-fast) peer-checked:border-accent peer-checked:bg-accent peer-checked:text-content-onaccent',
        'peer-data-[indeterminate=true]:border-accent peer-data-[indeterminate=true]:bg-accent peer-data-[indeterminate=true]:text-content-onaccent',
      ],
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CheckboxIndicatorProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> &
  VariantProps<typeof variants> & {
    indeterminate?: boolean
  }

/**
 * O `<input>` continua sendo o controle real (foco, teclado e estado nativos), visualmente
 * escondido; a caixa ao lado é decorativa (`aria-hidden`) e lê o estado por `peer-checked:`.
 * Input e caixa são irmãos diretos do `Checkbox.Root` — sem wrapper, senão o `peer` quebra.
 * `aria-checked="mixed"` é quem anuncia o estado indeterminado. `className` vai na caixa.
 */
export const CheckboxIndicator: FC<CheckboxIndicatorProps> = ({
  className,
  variant,
  indeterminate = false,
  ...rest
}) => (
  <>
    <input
      {...rest}
      type="checkbox"
      data-indeterminate={indeterminate || undefined}
      aria-checked={indeterminate ? 'mixed' : undefined}
      data-tag={tags.indicator.root}
      className="peer sr-only"
    />
    <span aria-hidden="true" data-tag={tags.indicator.box} className={cn(variants({ variant }), className)}>
      {indeterminate ? (
        <Minus className="size-3.5" strokeWidth={3} />
      ) : (
        <Check className="size-3.5" strokeWidth={3} />
      )}
    </span>
  </>
)
