import { ChipContent } from './atoms/content/content.tsx'
import { ChipDetail } from './atoms/detail/detail.tsx'
import { ChipLabel } from './atoms/label/label.tsx'
import { ChipRoot } from './atoms/root/root.tsx'

export const Chip = {
  Root: ChipRoot,
  Content: ChipContent,
  Label: ChipLabel,
  Detail: ChipDetail,
}

export type { ChipRootProps, ChipVariant } from './atoms/root/root.tsx'
export { chipVariants } from './atoms/root/root.tsx'
