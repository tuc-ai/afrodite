/**
 * Marcas (`data-tag`) de cada átomo — o gancho estável para teste e depuração.
 * Classe muda com o design; a marca não.
 */
export const tags = {
  card: {
    root: 'chart:card:root',
    header: 'chart:card:header',
    title: 'chart:card:title',
    meta: 'chart:card:meta',
  },

  empty: 'chart:empty',
  unavailable: 'chart:unavailable',

  legend: 'chart:legend',
  tooltip: 'chart:tooltip',

  donut: 'chart:donut',
  donutTable: 'chart:donut-table',
  progressRing: 'chart:progress-ring',
  line: 'chart:line',
  scatter: 'chart:scatter',
  columns: 'chart:columns',
  bars: 'chart:bars',
  distribution: 'chart:distribution',
  ranking: 'chart:ranking',
  gauge: 'chart:gauge',
  radar: 'chart:radar',
  liquid: 'chart:liquid',
} as const
