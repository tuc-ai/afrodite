import { MultiSelectClear } from './atoms/clear/clear.tsx'
import { MultiSelectFooter } from './atoms/footer/footer.tsx'
import { MultiSelectLabel } from './atoms/label/label.tsx'
import { MultiSelectList } from './atoms/list/list.tsx'
import { MultiSelectOptionItem } from './atoms/option/option.tsx'
import { MultiSelectPanel } from './atoms/panel/panel.tsx'
import { MultiSelectRoot } from './atoms/root/root.tsx'
import { MultiSelectSearch } from './atoms/search/search.tsx'
import { MultiSelectTrigger } from './atoms/trigger/trigger.tsx'

export const MultiSelect = {
  Root: MultiSelectRoot,
  Label: MultiSelectLabel,
  Trigger: MultiSelectTrigger,
  Panel: MultiSelectPanel,
  Search: MultiSelectSearch,
  List: MultiSelectList,
  Option: MultiSelectOptionItem,
  Footer: MultiSelectFooter,
  Clear: MultiSelectClear,
}

export type {
  MultiSelectLabels,
  MultiSelectOption,
  MultiSelectRootProps as MultiSelectProps,
} from './atoms/root/root.tsx'
export { useMultiSelect } from './hooks/context.multi-select.hook.tsx'
