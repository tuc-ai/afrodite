import { SelectField } from './atoms/field/field.tsx'
import { SelectIcon } from './atoms/icon/icon.tsx'
import { SelectListbox } from './atoms/listbox/listbox.tsx'
import { SelectOptionItem } from './atoms/option/option.tsx'
import { SelectRoot } from './atoms/root/root.tsx'
import { SelectTrigger } from './atoms/trigger/trigger.tsx'
import { SelectValue } from './atoms/value/value.tsx'

export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Icon: SelectIcon,
  Listbox: SelectListbox,
  Option: SelectOptionItem,
  /** Rótulo + select + ajuda + erro amarrados. */
  Field: SelectField,
}

export type { SelectFieldProps } from './atoms/field/field.tsx'
export type { SelectOption, SelectRootProps as SelectProps } from './atoms/root/root.tsx'
export { selectTriggerVariants } from './atoms/trigger/trigger.tsx'
export { useSelect } from './hooks/context.select.hook.tsx'
