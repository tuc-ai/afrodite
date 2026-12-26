'use client'

import { type FC, type ReactNode, useId } from 'react'
import { cn } from '../../../../cn.ts'
import { inputVariants, TextField, type TextFieldInputProps } from '../../../text-field/index.tsx'
import { currencyDigits, digitsToDecimal, formatMoneyInput, moneyDigits } from '../../money-field.mask.ts'
import { tags } from '../../props.ts'

export type MoneyFieldFieldProps = Omit<
  TextFieldInputProps,
  'id' | 'value' | 'defaultValue' | 'onChange' | 'type' | 'inputMode' | 'aria-invalid'
> & {
  label: string
  /** O valor em string decimal do contrato (`"89.90"`), ou `""` para vazio. */
  value: string
  /** Recebe a string decimal nova (`""` quando o campo é apagado). */
  onValueChange: (value: string) => void
  /** Moeda ISO 4217 (`BRL`) — define símbolo e casas decimais. */
  currency: string
  locale: string
  hint?: ReactNode
  error?: string
}

/**
 * Campo de dinheiro com rótulo, ajuda e erro amarrados (como `TextField.Field`,
 * com os átomos dele). Mostra o valor formatado na moeda (`R$ 1.290,00`) e
 * devolve a string decimal (`"1290.00"`): digita-se como num caixa — cada dígito
 * entra pela direita —, então nunca há vírgula ou ponto para errar.
 * `inputMode="numeric"` abre o teclado numérico no celular; o cursor fica sempre
 * no fim.
 */
export const MoneyFieldField: FC<MoneyFieldFieldProps> = ({
  label,
  value,
  onValueChange,
  currency,
  locale,
  hint,
  error,
  className,
  density,
  required,
  ...rest
}) => {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ')
  const fraction = currencyDigits(currency, locale)

  return (
    <TextField.Root className={className}>
      <TextField.Header>
        <TextField.Label htmlFor={id} required={required}>
          {label}
        </TextField.Label>
      </TextField.Header>
      <TextField.Control>
        <input
          {...rest}
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          value={formatMoneyInput(value, currency, locale)}
          onChange={(event) =>
            onValueChange(digitsToDecimal(moneyDigits(event.currentTarget.value), fraction))
          }
          data-tag={tags.field}
          className={cn(inputVariants({ density }), 'text-right tabular-nums')}
        />
      </TextField.Control>
      {hint ? <TextField.Hint id={hintId}>{hint}</TextField.Hint> : null}
      {error ? <TextField.Error id={errorId}>{error}</TextField.Error> : null}
    </TextField.Root>
  )
}
