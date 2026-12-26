/** Notas vão de 0 a 5 estrelas. */
export const RATING_MAX = 5

/**
 * Quanto de cada estrela pinta (0–1) para uma nota: 4,6 → `[1, 1, 1, 1, 0.6]`.
 * Fora da faixa ou inválida vira 0–5. Puro, testado ao lado.
 */
export function ratingFills(value: number | null | undefined, max = RATING_MAX): number[] {
  const clamped = Number.isFinite(value) ? Math.min(Math.max(value as number, 0), max) : 0
  return Array.from(
    { length: max },
    (_, index) => Math.round(Math.min(Math.max(clamped - index, 0), 1) * 100) / 100,
  )
}
