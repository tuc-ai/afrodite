import { SkeletonFallbackCard } from './atoms/fallback/card.tsx'
import { SkeletonFallbackGhost } from './atoms/fallback/ghost.tsx'
import { SkeletonFallbackOverlay } from './atoms/fallback/overlay.tsx'
import { SkeletonFallbackRoot } from './atoms/fallback/root.tsx'
import { SkeletonRoot } from './atoms/root/root.tsx'

export const Skeleton = {
  Root: SkeletonRoot,
  /** Bloco degradado: o esqueleto parado por baixo e um aviso (`StateNotice.*`) por cima, no lugar do bloco. */
  Fallback: {
    Root: SkeletonFallbackRoot,
    Ghost: SkeletonFallbackGhost,
    Overlay: SkeletonFallbackOverlay,
    Card: SkeletonFallbackCard,
  },
}

export type { SkeletonFallbackNotice, SkeletonFallbackRootProps } from './atoms/fallback/root.tsx'
export type { SkeletonRootProps } from './atoms/root/root.tsx'
