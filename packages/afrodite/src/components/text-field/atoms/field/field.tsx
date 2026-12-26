import { type FC, type ReactNode, useId } from 'react'
import { TextFieldControl } from '../control/control.tsx'
import { TextFieldError } from '../error/error.tsx'
import { TextFieldHeader } from '../header/header.tsx'
import { TextFieldHelp } from '../help/help.tsx'
import { TextFieldHint } from '../hint/hint.tsx'
import { TextFieldInput, type TextFieldInputProps } from '../input/input.tsx'
import { TextFieldLabel } from '../label/label.tsx'
import { type FieldOrientation, TextFieldRoot } from '../root/root.tsx'
import { TextFieldTrailing } from '../trailing/trailing.tsx'

export type TextFieldFieldProps = Omit<TextFieldInputProps, 'id' | 'aria-invalid'> & {
  label: string
  hint?: ReactNode
  error?: string
  trailing?: ReactNode
  labelAction?: ReactNode
  /** With a `hint`: the info button's name; the hint moves into its tooltip (`TextField.Help`). */
  hintLabel?: string
  /** `horizontal`: rótulo à esquerda e valor à direita (combine com `appearance="inline"`). */
  orientation?: FieldOrientation
}

export const TextFieldField: FC<TextFieldFieldProps> = ({
  label,
  hint,
  error,
  trailing,
  labelAction,
  hintLabel,
  className,
  required,
  orientation,
  ...props
}) => {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`

  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ')

  return (
    <TextFieldRoot className={className} orientation={orientation}>
      <TextFieldHeader>
        <TextFieldLabel htmlFor={id} required={required}>
          {label}
        </TextFieldLabel>
        {labelAction}
        {hint && hintLabel ? (
          <TextFieldHelp id={hintId} label={hintLabel}>
            {hint}
          </TextFieldHelp>
        ) : null}
      </TextFieldHeader>

      <TextFieldControl>
        <TextFieldInput
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          // Reserva a área do controle para o texto digitado não passar por
          // baixo dele.
          className={trailing ? 'pr-12' : undefined}
          {...props}
        />

        {trailing && <TextFieldTrailing>{trailing}</TextFieldTrailing>}
      </TextFieldControl>

      {hint && !hintLabel && <TextFieldHint id={hintId}>{hint}</TextFieldHint>}

      {/* `role="alert"` (no átomo `Error`) para que a mensagem seja anunciada
          quando aparece depois do envio, e não apenas quando o campo recebe foco. */}
      {error && <TextFieldError id={errorId}>{error}</TextFieldError>}
    </TextFieldRoot>
  )
}
