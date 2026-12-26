import { RatingCount } from './atoms/count/count.tsx'
import { RatingRoot } from './atoms/root/root.tsx'
import { RatingStar } from './atoms/star/star.tsx'

export const Rating = {
  Root: RatingRoot,
  Star: RatingStar,
  Count: RatingCount,
}

export type { RatingRootProps } from './atoms/root/root.tsx'
export { RATING_MAX, ratingFills } from './rating.fill.ts'
