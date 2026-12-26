import { TextFieldControl } from './atoms/control/control.tsx'
import { TextFieldError } from './atoms/error/error.tsx'
import { TextFieldField } from './atoms/field/field.tsx'
import { TextFieldHeader } from './atoms/header/header.tsx'
import { TextFieldHelp } from './atoms/help/help.tsx'
import { TextFieldHint } from './atoms/hint/hint.tsx'
import { TextFieldInput } from './atoms/input/input.tsx'
import { TextFieldLabel, TextFieldRequiredMark } from './atoms/label/label.tsx'
import { TextFieldRoot } from './atoms/root/root.tsx'
import { TextFieldTextArea } from './atoms/text-area/text-area.tsx'
import { TextFieldTrailing } from './atoms/trailing/trailing.tsx'

export const TextField = {
  Root: TextFieldRoot,
  Header: TextFieldHeader,
  Label: TextFieldLabel,
  /** O asterisco do `Label` com `required`, para `legend`/`span` montados à mão. */
  RequiredMark: TextFieldRequiredMark,
  Control: TextFieldControl,
  Input: TextFieldInput,
  Trailing: TextFieldTrailing,
  Hint: TextFieldHint,
  /** The hint as an info button + tooltip in the label row (still the control's description). */
  Help: TextFieldHelp,
  Error: TextFieldError,
  TextArea: TextFieldTextArea,
  /** Rótulo + campo + ajuda + erro com `htmlFor`/`aria-describedby`/`aria-invalid` já amarrados. */
  Field: TextFieldField,
}

export type { TextFieldFieldProps as TextFieldProps, TextFieldFieldProps } from './atoms/field/field.tsx'
export type { TextFieldInputProps as InputProps, TextFieldInputProps } from './atoms/input/input.tsx'
export { inputVariants } from './atoms/input/input.tsx'
export { type FieldAppearance, type FieldOrientation, fieldRowVariants } from './atoms/root/root.tsx'
export type { TextFieldTextAreaProps as GrowingTextAreaProps } from './atoms/text-area/text-area.tsx'
