import { DrawerAction } from './atoms/action/action.tsx'
import { DrawerBack } from './atoms/back/back.tsx'
import { DrawerBody } from './atoms/body/body.tsx'
import { DrawerClose } from './atoms/close/close.tsx'
import { DrawerFooter } from './atoms/footer/footer.tsx'
import { DrawerHeader } from './atoms/header/header.tsx'
import { DrawerHeading } from './atoms/heading/heading.tsx'
import { DrawerPanel } from './atoms/panel/panel.tsx'
import { DrawerRoot } from './atoms/root/root.tsx'
import { DrawerScrim } from './atoms/scrim/scrim.tsx'
import { DrawerSubtitle } from './atoms/subtitle/subtitle.tsx'
import { DrawerTitle } from './atoms/title/title.tsx'
import { DrawerTitleRow } from './atoms/title-row/title-row.tsx'

export const Drawer = {
  Root: DrawerRoot,
  Scrim: DrawerScrim,
  Panel: DrawerPanel,
  Header: DrawerHeader,
  Back: DrawerBack,
  Heading: DrawerHeading,
  TitleRow: DrawerTitleRow,
  Title: DrawerTitle,
  Action: DrawerAction,
  Subtitle: DrawerSubtitle,
  Close: DrawerClose,
  Body: DrawerBody,
  Footer: DrawerFooter,
}

export type { DrawerActionProps } from './atoms/action/action.tsx'
export type { DrawerBackProps } from './atoms/back/back.tsx'
export type { DrawerBodyProps } from './atoms/body/body.tsx'
export type { DrawerCloseProps } from './atoms/close/close.tsx'
export type { DrawerFooterProps } from './atoms/footer/footer.tsx'
export type { DrawerHeaderProps } from './atoms/header/header.tsx'
export type { DrawerHeadingProps } from './atoms/heading/heading.tsx'
export type { DrawerPanelProps } from './atoms/panel/panel.tsx'
export type { DrawerRootProps as DrawerProps, DrawerRootProps } from './atoms/root/root.tsx'
export type { DrawerScrimProps } from './atoms/scrim/scrim.tsx'
export type { DrawerSubtitleProps } from './atoms/subtitle/subtitle.tsx'
export type { DrawerTitleProps } from './atoms/title/title.tsx'
export type { DrawerTitleRowProps } from './atoms/title-row/title-row.tsx'
export type { DrawerContextValue } from './hooks/context.drawer.hook.tsx'
export { useDrawer } from './hooks/context.drawer.hook.tsx'
