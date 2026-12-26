import { TabsList } from './atoms/list/list.tsx'
import { TabsPanel } from './atoms/panel/panel.tsx'
import { TabsRoot } from './atoms/root/root.tsx'
import { TabsTab } from './atoms/tab/tab.tsx'

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
}

export type { TabsListProps } from './atoms/list/list.tsx'
export type { TabsPanelProps } from './atoms/panel/panel.tsx'
export type { TabsRootProps } from './atoms/root/root.tsx'
export type { TabsTabProps } from './atoms/tab/tab.tsx'
export type { TabsAppearance } from './hooks/context.tabs.hook.tsx'
