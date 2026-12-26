/** Uma posição da régua: um número de página ou a elipse (só existe uma). */
export type PageSequenceEntry = number | 'ellipsis'

export type PageSequenceOptions = {
  /** Páginas consecutivas em volta da corrente. Padrão: 3 (anterior, corrente, próxima). */
  window?: number
  /** Últimas páginas sempre visíveis depois da elipse. Padrão: 2. */
  tail?: number
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index)

/**
 * Régua deslizante — `‹ 2 3 4 … 66 67 ›`.
 *
 * Uma janela de `window` páginas acompanha a corrente (anterior, corrente,
 * próxima) e as `tail` últimas ficam fixas depois da elipse:
 *
 * - página 1 e 2 → `1 2 3 … 66 67` (a janela encosta no começo);
 * - página 3     → `2 3 4 … 66 67`;
 * - perto do fim, quando a janela alcança a cauda, a régua vira um trecho
 *   contínuo das últimas páginas (`63 64 65 66 67`) — sem elipse sobrando.
 *
 * Lacuna de uma página só mostra a página: a elipse ocuparia o mesmo espaço e
 * esconderia o número. Pura e sem React — testável sem montar a tabela.
 */
export const buildPageSequence = (
  current: number,
  total: number,
  { window = 3, tail = 2 }: PageSequenceOptions = {},
): PageSequenceEntry[] => {
  const last = Math.max(1, Math.floor(total) || 1)
  const size = Math.max(1, Math.floor(window))
  const fixed = Math.max(0, Math.floor(tail))

  // Tudo cabe no espaço da régua cheia (janela + elipse + cauda): mostra todas.
  if (last <= size + fixed + 1) return range(1, last)

  const page = clamp(Math.floor(current) || 1, 1, last)
  const start = clamp(page - Math.floor((size - 1) / 2), 1, last - size + 1)
  const end = start + size - 1
  const tailStart = last - fixed + 1

  // Janela a no máximo uma página da cauda: trecho contínuo até o fim, com o
  // mesmo comprimento da régua cheia sempre que der.
  if (tailStart - end - 1 <= 1) return range(Math.min(start, last - size - fixed + 1), last)

  return [...range(start, end), 'ellipsis', ...range(tailStart, last)]
}
