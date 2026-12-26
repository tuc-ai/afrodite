import { KpiCardCard } from './atoms/card/card.tsx'
import { KpiCardDelta } from './atoms/delta/delta.tsx'
import { KpiCardDescription } from './atoms/description/description.tsx'
import { KpiCardDetails } from './atoms/details/details.tsx'
import { KpiCardFrame } from './atoms/frame/frame.tsx'
import { KpiCardHero } from './atoms/hero/hero.tsx'
import { KpiCardIcon } from './atoms/icon/icon.tsx'
import { KpiCardLabel } from './atoms/label/label.tsx'
import { KpiCardLink } from './atoms/link/link.tsx'
import { KpiCardRoot } from './atoms/root/root.tsx'
import { KpiCardValue } from './atoms/value/value.tsx'

export const KpiCard = {
  Root: KpiCardRoot,
  Link: KpiCardLink,
  Frame: KpiCardFrame,
  Label: KpiCardLabel,
  Details: KpiCardDetails,
  Hero: KpiCardHero,
  Value: KpiCardValue,
  Icon: KpiCardIcon,
  Description: KpiCardDescription,
  /** Variação contra o período anterior: seta + texto + contexto, cor pelo tom. */
  Delta: KpiCardDelta,
  /** O indicador completo: link esticado + botão de informação como IRMÃOS, valor que cede lugar à explicação. */
  Card: KpiCardCard,
}

export type { KpiCardCardProps as KpiCardProps } from './atoms/card/card.tsx'
export type { KpiCardDeltaProps, KpiCardDeltaTone, KpiCardDeltaTrend } from './atoms/delta/delta.tsx'
