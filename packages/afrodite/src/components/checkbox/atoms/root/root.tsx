import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'group flex w-full cursor-pointer items-start gap-3 rounded-md border border-border bg-surface',
        'transition-colors duration-(--duration-fast) hover:border-border-strong hover:bg-surface-hover',
        'has-[:checked]:border-border-strong has-[:checked]:bg-surface-raised',
      ],
      /** Cartão selecionável (vindo das peças soltas antigas). */
      card: [
        'group inline-flex w-full gap-3 rounded-xl border border-border bg-surface p-4',
        'transition-colors duration-(--duration-fast) hover:bg-surface-hover',
        'has-[:checked]:border-accent has-[:checked]:bg-accent-subtle',
      ],
      /** Só o alinhamento caixa + texto, sem moldura. */
      bare: 'group inline-flex gap-3',
      custom: '',
    },
    /** Altura e respiro da moldura — só vale com `variant="standard"` (ver `compoundVariants`). */
    density: {
      compact: '',
      comfortable: '',
    },
    disabled: {
      // Sem `pointer-events-none`: ele esconderia o `cursor-not-allowed`, que é o aviso de "desabilitado".
      true: 'cursor-not-allowed opacity-60',
      false: '',
    },
    /** `inline`: sem moldura nem fundo em repouso (linha rótulo | valor); fundo só no hover. */
    appearance: {
      boxed: '',
      inline: '',
    },
  },
  compoundVariants: [
    { variant: 'standard', density: 'compact', class: 'min-h-11 px-3 py-2' },
    { variant: 'standard', density: 'comfortable', class: 'min-h-12 px-4 py-3' },
    {
      appearance: 'inline',
      class: [
        '-mx-1.5 min-h-8 w-[calc(100%+--spacing(3))] items-center rounded-md border-transparent bg-transparent px-1.5 py-1',
        'hover:border-transparent hover:bg-surface-sunken has-[:checked]:border-transparent has-[:checked]:bg-transparent',
      ],
    },
    { appearance: 'inline', disabled: true, class: 'cursor-default opacity-100 hover:bg-transparent' },
  ],
  defaultVariants: { variant: 'standard', density: 'comfortable', disabled: false, appearance: 'boxed' },
})

export type CheckboxRootProps = LabelHTMLAttributes<HTMLLabelElement> & VariantProps<typeof variants>

/**
 * O `<label>` envolve o `<input>` do `Checkbox.Indicator`: a associação é implícita
 * (sem `htmlFor`) e o clique em qualquer ponto da moldura alterna o controle.
 * `disabled` aqui só estiliza — o `Indicator` também precisa recebê-lo.
 */
export const CheckboxRoot: FC<CheckboxRootProps> = ({
  children,
  className,
  variant,
  density,
  disabled,
  appearance,
  ...rest
}) => (
  // biome-ignore lint/a11y/noLabelWithoutControl: o `<input>` chega como filho, via `Checkbox.Indicator`.
  <label
    {...rest}
    data-disabled={disabled || undefined}
    data-tag={tags.root}
    className={cn(variants({ variant, density, disabled, appearance }), className)}
  >
    {children}
  </label>
)
