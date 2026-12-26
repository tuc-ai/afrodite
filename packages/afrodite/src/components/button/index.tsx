import { ButtonRoot } from './atoms/root/root.tsx'
import { ButtonText } from './atoms/text/text.tsx'

export const Button = {
  Root: ButtonRoot,
  Text: ButtonText,
}

export type { ButtonRootProps as ButtonProps, ButtonRootProps } from './atoms/root/root.tsx'
export { buttonVariants } from './atoms/root/root.tsx'
export type { ButtonTextProps } from './atoms/text/text.tsx'
