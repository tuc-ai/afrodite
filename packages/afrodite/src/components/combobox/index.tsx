import { ComboboxError } from './atoms/error/error.tsx'
import { ComboboxField } from './atoms/field/field.tsx'
import { ComboboxHint } from './atoms/hint/hint.tsx'
import { ComboboxInput } from './atoms/input/input.tsx'
import { ComboboxLabel } from './atoms/label/label.tsx'
import { ComboboxList } from './atoms/list/list.tsx'
import { ComboboxOptionItem } from './atoms/option/option.tsx'
import { ComboboxRoot } from './atoms/root/root.tsx'
import { ComboboxTrigger } from './atoms/trigger/trigger.tsx'

export const Combobox = {
  Root: ComboboxRoot,
  Label: ComboboxLabel,
  Input: ComboboxInput,
  /** Gatilho fechado de `trigger="select"` (no lugar do `Input`). */
  Trigger: ComboboxTrigger,
  List: ComboboxList,
  Option: ComboboxOptionItem,
  Hint: ComboboxHint,
  Error: ComboboxError,
  /** Rótulo + campo + lista + ajuda + erro, já amarrados. */
  Field: ComboboxField,
}

export type { ComboboxFieldProps } from './atoms/field/field.tsx'
export type { ComboboxRootProps as ComboboxProps } from './atoms/root/root.tsx'
export type { ComboboxTriggerProps } from './atoms/trigger/trigger.tsx'
export { filterComboboxOptions, normalizeSearch } from './combobox.filter.ts'
export { useCombobox } from './hooks/context.combobox.hook.tsx'
export type { ComboboxLabels, ComboboxOption, ComboboxTriggerMode } from './hooks/state.combobox.hook.ts'
