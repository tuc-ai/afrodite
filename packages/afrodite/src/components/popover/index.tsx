import { PopoverAnchored } from './atoms/anchored/anchored.tsx'

export const Popover = {
  Anchored: PopoverAnchored,
}

export type {
  PopoverAnchoredProps as AnchoredPopoverProps,
  PopoverAnchoredProps,
} from './atoms/anchored/anchored.tsx'
export type {
  AnchorAlign,
  AnchoredPosition,
  AnchoredPositionOptions,
  AnchorSide,
} from './hooks/anchored-position.popover.hook.ts'
export { useAnchoredPosition } from './hooks/anchored-position.popover.hook.ts'
