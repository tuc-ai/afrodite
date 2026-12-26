import { ToastAction } from './atoms/action/action.tsx'
import { ToastClose } from './atoms/close/close.tsx'
import { ToastContent } from './atoms/content/content.tsx'
import { ToastContext } from './atoms/context/context.tsx'
import { ToastIcon } from './atoms/icon/icon.tsx'
import { ToastItem } from './atoms/item/item.tsx'
import { ToastMessage } from './atoms/message/message.tsx'
import { ToastRegion } from './atoms/region/region.tsx'
import { ToastRoot } from './atoms/root/root.tsx'
import { ToastTitle } from './atoms/title/title.tsx'
import { ToastViewport } from './atoms/viewport/viewport.tsx'

export const Toast = {
  Root: ToastRoot,
  Icon: ToastIcon,
  Content: ToastContent,
  Title: ToastTitle,
  Message: ToastMessage,
  Context: ToastContext,
  Action: ToastAction,
  Close: ToastClose,
  Viewport: ToastViewport,
  Item: ToastItem,
  /** One per page: draws what `toast()` sends. */
  Region: ToastRegion,
}

export type { ToastActionProps } from './atoms/action/action.tsx'
export type { ToastCloseProps } from './atoms/close/close.tsx'
export type { ToastContentProps } from './atoms/content/content.tsx'
export type { ToastContextProps } from './atoms/context/context.tsx'
export type { ToastIconProps } from './atoms/icon/icon.tsx'
export type { ToastItemProps } from './atoms/item/item.tsx'
export type { ToastMessageProps } from './atoms/message/message.tsx'
export type { ToastRegionProps } from './atoms/region/region.tsx'
export type { ToastRootProps as ToastProps, ToastRootProps, ToastTone } from './atoms/root/root.tsx'
export { TOAST_EXIT_MS, toastVariants } from './atoms/root/root.tsx'
export type { ToastTitleProps } from './atoms/title/title.tsx'
export type { ToastViewportProps } from './atoms/viewport/viewport.tsx'
export type { ToastOptions } from './toast.store.ts'
export { toast } from './toast.store.ts'
