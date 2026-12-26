import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps, CSSProperties, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'grid w-full overflow-auto rounded-md border bg-surface',
        // `py-2.25` (9px): 24px de linha + 18 + 2 de borda = 44px, a mesma altura
        // do `Input` de uma linha. Com `py-2.5` o campo nasceria 2px mais alto
        // que os vizinhos — a diferença que ninguém nomeia mas todo mundo vê.
        'px-3 py-2.25 text-base leading-6',
        'transition-colors duration-(--duration-fast)',
        // Altura em linhas: as custom properties vêm de `minLines`/`maxLines`.
        'min-h-[calc(var(--lines-min)*1.5rem+20px)] max-h-[calc(var(--lines-max)*1.5rem+20px)]',
      ],
      custom: '',
    },
    invalid: {
      true: 'border-danger',
      false: 'border-border',
    },
    // `inline`: mesma linha rótulo | valor do `Input`; 20px de linha + 10 + 2 de borda = 32px.
    appearance: {
      boxed: '',
      inline: [
        '-mx-1.5 w-[calc(100%+--spacing(3))] bg-transparent px-1.5 py-1.25 text-sm leading-5',
        'min-h-[calc(var(--lines-min)*1.25rem+12px)] max-h-[calc(var(--lines-max)*1.25rem+12px)]',
        'not-has-[textarea:read-only]:hover:bg-surface-sunken',
      ],
    },
  },
  compoundVariants: [{ appearance: 'inline', invalid: false, class: 'border-transparent' }],
  defaultVariants: { variant: 'standard', invalid: false, appearance: 'boxed' },
})

export type TextFieldTextAreaProps = Omit<ComponentProps<'textarea'>, 'rows' | 'value'> &
  Omit<VariantProps<typeof variants>, 'invalid'> & {
    value: string
    invalid?: boolean
    /** Altura mínima, em linhas. Default: 1 — a mesma altura do `Input`. */
    minLines?: number
    /** Altura máxima antes de rolar, em linhas. Default: 6. */
    maxLines?: number
  }

/**
 * Campo de texto que **começa com uma linha** e cresce conforme o conteúdo
 * quebra — a linha nova empurra o layout em vez de aparecer numa barra de
 * rolagem interna. Passando de `maxLines`, aí sim ele rola.
 *
 * A altura sai do CSS, não de JavaScript: uma réplica invisível do texto ocupa
 * a MESMA célula de grid do `<textarea>` e é ela que dimensiona a linha; o
 * campo se estica sobre ela. Medir com `scrollHeight` no `onChange` também
 * funcionaria, mas custa um reflow síncrono por tecla e pisca quando o React
 * repinta entre a medição e a aplicação da altura.
 *
 * O espaço no fim da réplica não é enfeite: sem ele, a linha recém-aberta pelo
 * Enter final tem altura zero e o campo só cresce na PRÓXIMA tecla.
 *
 * A moldura (borda, fundo, respiro) é do invólucro, não do `<textarea>` — é o
 * invólucro que rola no teto, e uma borda que rola junto sairia da tela.
 */
export const TextFieldTextArea: FC<TextFieldTextAreaProps> = ({
  className,
  variant,
  appearance,
  value,
  invalid = false,
  minLines = 1,
  maxLines = 6,
  ...rest
}) => (
  <div
    data-tag={tags.textArea}
    className={cn(variants({ variant, invalid, appearance }), className)}
    style={{ '--lines-min': minLines, '--lines-max': maxLines } as CSSProperties}
  >
    <span aria-hidden="true" className="invisible [grid-area:1/1/2/2] whitespace-pre-wrap wrap-break-word">
      {`${value} `}
    </span>
    <textarea
      {...rest}
      rows={1}
      value={value}
      aria-invalid={invalid || undefined}
      className={cn(
        'resize-none overflow-hidden border-0 bg-transparent p-0 [grid-area:1/1/2/2]',
        'text-content placeholder:text-content-subtle focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-50',
        appearance === 'inline' && 'disabled:cursor-default disabled:opacity-100',
      )}
    />
  </div>
)
