import * as Dialog from '../../dialog.tsx'
import { ModalDetailBody } from './atoms/detail/body.tsx'
import { ModalDetailCard } from './atoms/detail/card.tsx'
import { ModalDetailContainer } from './atoms/detail/container.tsx'
import { ModalDetailField } from './atoms/detail/field.tsx'
import { ModalDetailGrid } from './atoms/detail/grid.tsx'
import { ModalDetailHeader } from './atoms/detail/header.tsx'
import { ModalDetailRoot } from './atoms/detail/root.tsx'
import { ModalDialogBody } from './atoms/dialog/body.tsx'
import { ModalDialogClose } from './atoms/dialog/close.tsx'
import { ModalDialogContent } from './atoms/dialog/content.tsx'
import { ModalDialogDescription } from './atoms/dialog/description.tsx'
import { ModalDialogFooter } from './atoms/dialog/footer.tsx'
import { ModalDialogHeader } from './atoms/dialog/header.tsx'
import { ModalDialogOverlay } from './atoms/dialog/overlay.tsx'
import { ModalDialogPortal } from './atoms/dialog/portal.tsx'
import { ModalDialogRoot } from './atoms/dialog/root.tsx'
import { ModalDialogTitle } from './atoms/dialog/title.tsx'
import { ModalDialogTrigger } from './atoms/dialog/trigger.tsx'
import { ModalWindow } from './atoms/window/window.ts'

export const Modal = {
  Window: ModalWindow,
  Dialog: {
    Root: ModalDialogRoot,
    Trigger: ModalDialogTrigger,
    Portal: ModalDialogPortal,
    Overlay: ModalDialogOverlay,
    Content: ModalDialogContent,
    Header: ModalDialogHeader,
    Title: ModalDialogTitle,
    Description: ModalDialogDescription,
    Close: ModalDialogClose,
    Body: ModalDialogBody,
    Footer: ModalDialogFooter,
    /** `Dialog.Close` cru, para `asChild` em botões do rodapé. */
    Primitive: { Close: Dialog.Close },
  },
  Detail: {
    Root: ModalDetailRoot,
    Header: ModalDetailHeader,
    Body: ModalDetailBody,
    Card: ModalDetailCard,
    Container: ModalDetailContainer,
    Field: ModalDetailField,
    Grid: ModalDetailGrid,
  },
}

export type { ModalDetailBodyProps } from './atoms/detail/body.tsx'
export type { ModalDetailCardProps } from './atoms/detail/card.tsx'
export type { ModalDetailContainerProps } from './atoms/detail/container.tsx'
export type { ModalDetailFieldProps } from './atoms/detail/field.tsx'
export type { ModalDetailGridProps } from './atoms/detail/grid.tsx'
export type { ModalDetailHeaderProps } from './atoms/detail/header.tsx'
export type { ModalDetailRootProps } from './atoms/detail/root.tsx'
export type { ModalDialogBodyProps } from './atoms/dialog/body.tsx'
export type { ModalDialogCloseProps } from './atoms/dialog/close.tsx'
export type { ModalDialogContentProps } from './atoms/dialog/content.tsx'
export type { ModalDialogDescriptionProps } from './atoms/dialog/description.tsx'
export type { ModalDialogFooterProps } from './atoms/dialog/footer.tsx'
export type { ModalDialogHeaderProps } from './atoms/dialog/header.tsx'
export type { ModalDialogOverlayProps } from './atoms/dialog/overlay.tsx'
export type { ModalDialogTitleProps } from './atoms/dialog/title.tsx'
