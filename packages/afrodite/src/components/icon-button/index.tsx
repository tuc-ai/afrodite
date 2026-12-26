import { IconButtonExpanding } from './atoms/expanding/expanding.tsx'
import { IconButtonRoot } from './atoms/root/root.tsx'

export { REVEAL_MOTION } from './atoms/expanding/expanding.tsx'

export const IconButton = {
  Root: IconButtonRoot,
  Expanding: IconButtonExpanding,
}

export type {
  IconButtonExpandingProps as ExpandingIconButtonProps,
  IconButtonExpandingProps,
} from './atoms/expanding/expanding.tsx'
export type { IconButtonRootProps as IconButtonProps, IconButtonRootProps } from './atoms/root/root.tsx'
