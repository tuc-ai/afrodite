import { PageHeaderActions } from './atoms/actions/actions.tsx'
import { PageHeaderDescription } from './atoms/description/description.tsx'
import { PageHeaderHeading } from './atoms/heading/heading.tsx'
import { PageHeaderRoot } from './atoms/root/root.tsx'
import { PageHeaderShell } from './atoms/shell/shell.tsx'
import { PageHeaderTitle } from './atoms/title/title.tsx'

export const PageHeader = {
  Shell: PageHeaderShell,
  Root: PageHeaderRoot,
  Heading: PageHeaderHeading,
  Title: PageHeaderTitle,
  Description: PageHeaderDescription,
  Actions: PageHeaderActions,
}

export type { PageHeaderRootProps } from './atoms/root/root.tsx'
