import { type FC, type ReactNode, useId } from 'react'
import { cn } from '../../../../cn.ts'
import { type FieldOrientation, fieldRowVariants, TextField } from '../../../text-field/index.tsx'
import { tags } from '../../props.ts'
import { SelectIcon } from '../icon/icon.tsx'
import { SelectListbox } from '../listbox/listbox.tsx'
import { SelectRoot, type SelectRootProps } from '../root/root.tsx'
import { SelectTrigger } from '../trigger/trigger.tsx'
import { SelectValue } from '../value/value.tsx'

export type SelectFieldProps = Omit<SelectRootProps, 'id' | 'invalid' | 'children'> & {
  label: string
  hint?: ReactNode
  error?: string
  /** With a `hint`: the info button's name; the hint moves into its tooltip (`TextField.Help`). */
  hintLabel?: string
  /** Vai no wrapper do campo (o `Root` não tem elemento próprio). */
  className?: string
  /** `horizontal`: rótulo à esquerda e valor à direita (combine com `appearance="inline"`). */
  orientation?: FieldOrientation
}

export const SelectField: FC<SelectFieldProps> = ({
  label,
  hint,
  error,
  hintLabel = '',
  className,
  required,
  orientation,
  ...props
}) => {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ')
  const help = Boolean(hint && hintLabel)
  const labelNode = (
    <label htmlFor={id} className="font-medium text-content text-sm">
      {label}
      {required ? (
        <span aria-hidden="true" className="ml-0.5 text-danger">
          *
        </span>
      ) : null}
    </label>
  )

  return (
    <div
      data-tag={tags.field}
      className={cn('flex flex-col gap-1.5', fieldRowVariants({ orientation }), className)}
    >
      {help ? (
        <TextField.Header>
          {labelNode}
          <TextField.Help id={hintId} label={hintLabel}>
            {hint}
          </TextField.Help>
        </TextField.Header>
      ) : (
        labelNode
      )}
      <SelectRoot
        {...props}
        id={id}
        required={required}
        invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
      >
        <SelectTrigger>
          <SelectValue />
          <SelectIcon />
        </SelectTrigger>
        <SelectListbox />
      </SelectRoot>
      {hint && !help ? (
        <p id={hintId} className="text-content-muted text-xs">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-danger text-xs">
          {error}
        </p>
      ) : null}
    </div>
  )
}
