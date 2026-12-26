import { ChartBars } from './atoms/bars/bars.tsx'
import { ChartCardHeader } from './atoms/card/header.tsx'
import { ChartCardMeta } from './atoms/card/meta.tsx'
import { ChartCardRoot } from './atoms/card/root.tsx'
import { ChartCardTitle } from './atoms/card/title.tsx'
import { ChartColumns } from './atoms/columns/columns.tsx'
import { ChartDistribution } from './atoms/distribution/distribution.tsx'
import { ChartDonut } from './atoms/donut/donut.tsx'
import { ChartDonutTable } from './atoms/donut-table/donut-table.tsx'
import { ChartEmpty } from './atoms/empty/empty.tsx'
import { ChartGauge } from './atoms/gauge/gauge.tsx'
import { ChartLegend } from './atoms/legend/legend.tsx'
import { ChartLine } from './atoms/line/line.tsx'
import { ChartLiquid } from './atoms/liquid/liquid.tsx'
import { ChartProgressRing } from './atoms/progress-ring/progress-ring.tsx'
import { ChartRadar } from './atoms/radar/radar.tsx'
import { ChartRanking } from './atoms/ranking/ranking.tsx'
import { ChartScatter } from './atoms/scatter/scatter.tsx'
import { ChartTooltip } from './atoms/tooltip/tooltip.tsx'
import { ChartUnavailable } from './atoms/unavailable/unavailable.tsx'

export const Chart = {
  /** Card padrão para envolver qualquer gráfico (título + meta + superfície da marca). */
  Card: {
    Root: ChartCardRoot,
    Header: ChartCardHeader,
    Title: ChartCardTitle,
    Meta: ChartCardMeta,
  },
  /** Estado vazio padrão (sem dados no período). */
  Empty: ChartEmpty,
  /**
   * Gráfico que não carregou dentro de um card que carregou — o mesmo desenho do
   * vazio, no tom de aviso. Bloco inteiro fora do ar é `SkeletonFallback`.
   */
  Unavailable: ChartUnavailable,
  /** Caixa de tooltip dos gráficos (o posicionamento é de quem a usa). */
  Tooltip: ChartTooltip,
  /** Anel de progresso de valor único (%). */
  ProgressRing: ChartProgressRing,
  /** Ranking (1º, 2º…) com trilho fino e destaque do topo. */
  Ranking: ChartRanking,
  /** Medidor de arco 240° com gradiente, ticks e ponteiro opcional. */
  Gauge: ChartGauge,
  /** Nível d'água (círculo com ondas) para percentuais. */
  Liquid: ChartLiquid,
  /** Barras deitadas, uma por item. */
  Bars: ChartBars,
  /** Colunas por período: empilhadas, lado a lado ou em 100%. */
  Columns: ChartColumns,
  /** Uma barra só, repartida. */
  Distribution: ChartDistribution,
  /** Rosca ou pizza com legenda. */
  Donut: ChartDonut,
  /** Rosca com a tabela das fatias ao lado. */
  DonutTable: ChartDonutTable,
  /** Legenda solta, para gráficos montados à mão. */
  Legend: ChartLegend,
  /** Linhas no tempo, com área opcional. */
  Line: ChartLine,
  /** Comparação em vários eixos. */
  Radar: ChartRadar,
  /** Pontos em dois eixos. */
  Scatter: ChartScatter,
}

export type { BarDatum } from './atoms/bars/bars.tsx'
export type { ColumnSeries } from './atoms/columns/columns.tsx'
export type { DistributionSlice } from './atoms/distribution/distribution.tsx'
export type { SliceDatum } from './atoms/donut/donut.tsx'
export type { DonutTableSlice } from './atoms/donut-table/donut-table.tsx'
export type { ChartLegendItem } from './atoms/legend/legend.tsx'
export type { LineSeries } from './atoms/line/line.tsx'
export type { RadarSeries } from './atoms/radar/radar.tsx'
export type { RankingDatum } from './atoms/ranking/ranking.tsx'
export type { ScatterDatum } from './atoms/scatter/scatter.tsx'
export type { ChartTooltipRow } from './atoms/tooltip/tooltip.tsx'
export type { ChartUnavailableProps } from './atoms/unavailable/unavailable.tsx'
export { CHART_COLORS, chartColor } from './chart.palette.ts'
