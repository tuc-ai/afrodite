import { FormDialogDialog } from './atoms/dialog/dialog.tsx'
import { FormDialogForm } from './atoms/form/form.tsx'
import { FormDialogRoot } from './atoms/root/root.tsx'

export const FormDialog = {
  Root: FormDialogRoot,
  Form: FormDialogForm,
  Dialog: FormDialogDialog,
}

export type {
  FormDialogDialogProps as FormDialogProps,
  FormDialogDialogProps,
} from './atoms/dialog/dialog.tsx'
export type { FormDialogFormProps } from './atoms/form/form.tsx'
export type { FormDialogRootProps } from './atoms/root/root.tsx'
