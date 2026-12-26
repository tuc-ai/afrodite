import { TreeAction } from './atoms/action/action.tsx'
import { TreeRoot } from './atoms/root/root.tsx'

export const Tree = {
  Root: TreeRoot,
  Action: TreeAction,
}

export type { TreeActionProps } from './atoms/action/action.tsx'
export type { TreeRootProps } from './atoms/root/root.tsx'
export type { TreeNode } from './props.ts'
