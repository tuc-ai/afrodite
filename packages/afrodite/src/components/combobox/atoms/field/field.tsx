import type { FC } from 'react'
import { ComboboxError } from '../error/error.tsx'
import { ComboboxHint } from '../hint/hint.tsx'
import { ComboboxInput } from '../input/input.tsx'
import { ComboboxLabel } from '../label/label.tsx'
import { ComboboxList } from '../list/list.tsx'
import { ComboboxRoot, type ComboboxRootProps } from '../root/root.tsx'
import { ComboboxTrigger } from '../trigger/trigger.tsx'

export type ComboboxFieldProps = Omit<ComboboxRootProps, 'children'>

/**
 * A receita pronta: rótulo + campo + lista + ajuda + erro, com `htmlFor`,
 * `aria-controls`, `aria-activedescendant` e `aria-describedby` amarrados.
 * Com `trigger="select"` o campo é o `Combobox.Trigger` (a busca vai para o painel).
 * Componha os átomos só quando o layout pedir outra ordem.
 */
export const ComboboxField: FC<ComboboxFieldProps> = (props) => (
  <ComboboxRoot {...props}>
    <ComboboxLabel />
    {props.trigger === 'select' ? <ComboboxTrigger /> : <ComboboxInput />}
    <ComboboxList />
    <ComboboxHint />
    <ComboboxError />
  </ComboboxRoot>
)
