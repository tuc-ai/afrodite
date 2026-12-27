import type { ElementType, FC, ReactNode } from 'react'
import { KpiCardDescription } from '../description/description.tsx'
import { KpiCardDetails } from '../details/details.tsx'
import { KpiCardFrame } from '../frame/frame.tsx'
import { KpiCardHero } from '../hero/hero.tsx'
import { KpiCardIcon } from '../icon/icon.tsx'
import { KpiCardLabel } from '../label/label.tsx'
import { KpiCardLink } from '../link/link.tsx'
import { KpiCardRoot } from '../root/root.tsx'
import { KpiCardValue } from '../value/value.tsx'

export type KpiCardCardProps = {
  /** Rótulo do indicador (ex.: nome do status). */
  label: string
  /** Valor em destaque (número herói). */
  value: ReactNode
  /** Ícone do indicador (ex.: <Icon className="size-5" />). */
  icon?: ReactNode
  /** Explicação que substitui o valor ao passar o mouse ou focar a linha de informação. */
  description?: ReactNode
  /** Nome acessível do botão de informação. */
  descriptionLabel?: string
  /** Destino do card inteiro (ex.: a lista já recortada por este indicador). */
  href?: string
  /** Nome acessível do link — diz o que o clique faz, não repete o rótulo. Obrigatório com `href`. */
  hrefLabel?: string
  /** The link of the router (Next, React Router), so that `href` does not reload the page. Default: `a`. */
  linkAs?: ElementType
  /** O recorte que o card aplica já está ativo: borda de destaque. */
  active?: boolean
  /** Linha sob o número (ex.: `<KpiCard.Delta>`); continua visível quando a explicação entra. */
  delta?: ReactNode
  className?: string
}

// Com `delta`, o miolo cresce 20px (`min-h-24`) e a faixa do herói/explicação sobe junto
// (`bottom-12`): o número segue com 48px e a linha nova fica fora da troca, sem pulo de altura.

/**
 * Card de indicador (KPI) com troca contextual dentro da própria superfície:
 * hover/foco no rótulo faz valor e ícone cederem lugar à explicação, sem
 * tooltip, flip 3D ou alteração de altura.
 *
 * Peça pré-composta: a ordem dos irmãos (`Details` antes de `Hero` e
 * `Description`, para o `peer/details`) e o link esticado IRMÃO do botão,
 * nunca aninhado, ficam garantidos aqui.
 */
export const KpiCardCard: FC<KpiCardCardProps> = ({
  label,
  value,
  icon,
  description,
  descriptionLabel,
  href,
  hrefLabel,
  linkAs,
  active = false,
  delta,
  className,
}) => {
  const band = delta ? 'bottom-12' : undefined

  return (
    <KpiCardRoot interactive={Boolean(href)} active={active} className={className}>
      {href ? <KpiCardLink href={href} linkAs={linkAs} label={hrefLabel ?? label} active={active} /> : null}

      <KpiCardFrame className={delta ? 'min-h-24' : undefined}>
        {description ? (
          <KpiCardDetails label={descriptionLabel ?? label}>{label}</KpiCardDetails>
        ) : (
          <KpiCardLabel>{label}</KpiCardLabel>
        )}

        <KpiCardHero withDetails={Boolean(description)} className={band}>
          <KpiCardValue value={value} />
          {icon ? <KpiCardIcon>{icon}</KpiCardIcon> : null}
        </KpiCardHero>

        {description ? <KpiCardDescription className={band}>{description}</KpiCardDescription> : null}

        {delta ? <div className="absolute inset-x-0 bottom-7 flex h-5 items-center">{delta}</div> : null}
      </KpiCardFrame>
    </KpiCardRoot>
  )
}
