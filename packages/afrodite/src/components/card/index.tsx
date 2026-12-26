import { CardActions } from './atoms/actions/actions.tsx'
import { CardContent } from './atoms/content/content.tsx'
import { CardHeader } from './atoms/header/header.tsx'
import { CardIcon } from './atoms/icon/icon.tsx'
import { CardOverlay } from './atoms/overlay/overlay.tsx'
import { CardRoot } from './atoms/root/root.tsx'
import { CardSkeleton } from './atoms/skeleton/skeleton.tsx'
import { CardTitle } from './atoms/title/title.tsx'

export const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Icon: CardIcon,
  Title: CardTitle,
  Actions: CardActions,
  Content: CardContent,
  Overlay: CardOverlay,
  /** Grade fantasma num `Card.Root mode="metric"`. */
  Skeleton: CardSkeleton,
}

export type { CardRootProps } from './atoms/root/root.tsx'
export { cardVariants } from './atoms/root/root.tsx'
