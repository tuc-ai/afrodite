import { AlertDialogCancel } from './atoms/cancel/cancel.tsx'
import { AlertDialogClose } from './atoms/close/close.tsx'
import { AlertDialogConfirm } from './atoms/confirm/confirm.tsx'
import { AlertDialogContent } from './atoms/content/content.tsx'
import { AlertDialogDescription } from './atoms/description/description.tsx'
import { AlertDialogDetail } from './atoms/detail/detail.tsx'
import { AlertDialogDialog } from './atoms/dialog/dialog.tsx'
import { AlertDialogError } from './atoms/error/error.tsx'
import { AlertDialogFooter } from './atoms/footer/footer.tsx'
import { AlertDialogHeader } from './atoms/header/header.tsx'
import { AlertDialogIcon } from './atoms/icon/icon.tsx'
import { AlertDialogOverlay } from './atoms/overlay/overlay.tsx'
import { AlertDialogPortal } from './atoms/portal/portal.tsx'
import { AlertDialogRoot } from './atoms/root/root.tsx'
import { AlertDialogTitle } from './atoms/title/title.tsx'

export const AlertDialog = {
  Root: AlertDialogRoot,
  Portal: AlertDialogPortal,
  Overlay: AlertDialogOverlay,
  Content: AlertDialogContent,
  Header: AlertDialogHeader,
  Icon: AlertDialogIcon,
  Close: AlertDialogClose,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Detail: AlertDialogDetail,
  Error: AlertDialogError,
  Footer: AlertDialogFooter,
  Cancel: AlertDialogCancel,
  Confirm: AlertDialogConfirm,
  Dialog: AlertDialogDialog,
}

export type { AlertDialogCancelProps } from './atoms/cancel/cancel.tsx'
export type { AlertDialogCloseProps } from './atoms/close/close.tsx'
export type { AlertDialogConfirmProps } from './atoms/confirm/confirm.tsx'
export type { AlertDialogContentProps } from './atoms/content/content.tsx'
export type { AlertDialogDescriptionProps } from './atoms/description/description.tsx'
export type { AlertDialogDetailProps } from './atoms/detail/detail.tsx'
export type {
  AlertDialogDialogProps as AlertDialogProps,
  AlertDialogDialogProps,
} from './atoms/dialog/dialog.tsx'
export type { AlertDialogErrorProps } from './atoms/error/error.tsx'
export type { AlertDialogFooterProps } from './atoms/footer/footer.tsx'
export type { AlertDialogHeaderProps } from './atoms/header/header.tsx'
export type { AlertDialogIconProps, AlertDialogTone } from './atoms/icon/icon.tsx'
export type { AlertDialogOverlayProps } from './atoms/overlay/overlay.tsx'
export type { AlertDialogPortalProps } from './atoms/portal/portal.tsx'
export type { AlertDialogRootProps } from './atoms/root/root.tsx'
export type { AlertDialogTitleProps } from './atoms/title/title.tsx'
