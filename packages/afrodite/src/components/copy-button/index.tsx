import { CopyButtonRoot } from './atoms/root/root.tsx'

export const CopyButton = {
  Root: CopyButtonRoot,
}

export type { CopyButtonRootProps as CopyButtonProps } from './atoms/root/root.tsx'
export { useCopyToClipboard } from './hooks/clipboard.copy-button.hook.ts'
