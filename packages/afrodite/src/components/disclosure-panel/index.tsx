import { DisclosurePanelContent } from './atoms/content/content.tsx'
import { DisclosurePanelRoot } from './atoms/root/root.tsx'
import { DisclosurePanelToggle } from './atoms/toggle/toggle.tsx'

export const DisclosurePanel = {
  Root: DisclosurePanelRoot,
  Content: DisclosurePanelContent,
  Toggle: DisclosurePanelToggle,
}

export type { DisclosurePanelContentProps } from './atoms/content/content.tsx'
export type { DisclosurePanelRootProps } from './atoms/root/root.tsx'
export type { DisclosurePanelToggleProps } from './atoms/toggle/toggle.tsx'
export { parseDisclosureCookie } from './disclosure-panel.cookie.ts'
export type { DisclosurePanelContextValue } from './hooks/context.disclosure-panel.hook.tsx'
export { useDisclosurePanel } from './hooks/context.disclosure-panel.hook.tsx'
