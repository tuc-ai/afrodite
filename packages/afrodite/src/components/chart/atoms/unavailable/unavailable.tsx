import type { FC, ReactNode } from 'react'
import { StateNotice, type StateNoticeReason } from '../../../state-notice/index.tsx'

export type ChartUnavailableProps = {
  title: string
  /** Texto de apoio: o que aconteceu ou o que fazer. */
  children: ReactNode
  /** Por que o dado não veio — troca o selo (default: falha de leitura). */
  reason?: StateNoticeReason
  /** A strip on the page, with no chart card around (a KPI row that did not load). */
  framed?: boolean
  className?: string
}

/**
 * Gráfico que não carregou, DENTRO de um card que carregou — a série de um
 * card cuja chamada é separada da do bloco. O mesmo desenho
 * do `Chart.Empty`, no tom de aviso: "não foi possível carregar" e "não há
 * dado no período" são respostas opostas e não podem sair com a mesma cara.
 *
 * Quando é o bloco INTEIRO que não carregou, o lugar é do `SkeletonFallback`.
 */
export const ChartUnavailable: FC<ChartUnavailableProps> = ({
  title,
  children,
  reason = 'error',
  framed,
  className,
}) => (
  <StateNotice.Root tone={reason} scale="compact" framed={framed} className={className}>
    <StateNotice.Illustration tone={reason} />
    <StateNotice.Content>
      <StateNotice.Title>{title}</StateNotice.Title>
      {children ? <StateNotice.Text>{children}</StateNotice.Text> : null}
    </StateNotice.Content>
  </StateNotice.Root>
)
