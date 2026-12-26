/**
 * Paleta categórica dos gráficos — derivada dos tokens `--chart-1..6` do
 * `tokens/presets` (chart-1 é a marca; matizes separáveis também sob CVD). Como o
 * valor é um `var()`, a cor troca sozinha com o tema — nenhum hex vive aqui.
 * Ordem FIXA: a cor segue a posição da série, nunca é reciclada por rank.
 * Acima de 6 séries, agrupe em "Outros" — não gere novas cores.
 */
export const CHART_COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  'var(--chart-6)',
] as const

/** Cor da série `index` (ou a custom, quando o consumidor fixa a cor da entidade). */
export function chartColor(index: number, custom?: string): string {
  return custom ?? CHART_COLORS[index % CHART_COLORS.length] ?? CHART_COLORS[0]
}

/** Trilho/estrutura recessiva (tracks) — o "vazio" da superfície. */
export const CHART_TRACK = 'var(--surface-sunken)'
/** Gridlines recessivas — mesma voz da borda padrão, nos dois temas. */
export const CHART_GRID = 'var(--border)'

export function formatChartValue(value: number, locale?: string): string {
  return value.toLocaleString(locale, { maximumFractionDigits: 1 })
}

/** Teto "bonito" para escalas (1/2/2,5/5 × 10^n) — evita máximos quebrados no eixo. */
export function niceCeil(value: number): number {
  if (value <= 0) return 1
  const exponent = Math.floor(Math.log10(value))
  const base = 10 ** exponent
  const fraction = value / base
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 2.5 ? 2.5 : fraction <= 5 ? 5 : 10
  return nice * base
}

/**
 * Escala "bonita" do eixo de valor: passo 1/2/2,5/5 × 10^n com no máximo
 * `intervals` divisões, e teto = múltiplo do passo logo acima do maior valor.
 * Os `ticks` incluem o zero e o teto — é deles que saem as gridlines E os
 * rótulos, então grade e número nunca divergem.
 *
 * `integer` evita passo fracionário quando a série é contagem (labels,
 * membros): "2,5 membros" não é rótulo de eixo.
 */
export function niceScale(
  value: number,
  options?: { intervals?: number; integer?: boolean },
): {
  max: number
  ticks: number[]
} {
  const intervals = options?.intervals ?? 5
  let step = niceCeil(Math.max(value, 0) / intervals)
  if (options?.integer && !Number.isInteger(step)) step = Math.max(1, Math.ceil(step))
  const count = Math.max(1, Math.ceil(value / step))
  // `index * step` direto (sem acumular) — soma repetida de 0,2 deriva em ponto flutuante.
  const ticks = Array.from({ length: count + 1 }, (_, index) => index * step)
  return { max: count * step, ticks }
}
