import { describe, expect, it } from 'vitest'
import { buildPageSequence } from './pagination.sequence.ts'

describe('buildPageSequence', () => {
  it.each([
    [1, [1, 2, 3, 'ellipsis', 66, 67]],
    [2, [1, 2, 3, 'ellipsis', 66, 67]],
    [3, [2, 3, 4, 'ellipsis', 66, 67]],
    [10, [9, 10, 11, 'ellipsis', 66, 67]],
    [62, [61, 62, 63, 'ellipsis', 66, 67]],
    [63, [62, 63, 64, 65, 66, 67]],
    [64, [63, 64, 65, 66, 67]],
    [66, [63, 64, 65, 66, 67]],
    [67, [63, 64, 65, 66, 67]],
  ] as const)('página %i de 67', (current, expected) => {
    expect(buildPageSequence(current, 67)).toEqual(expected)
  })

  it('mostra todas quando cabem na régua', () => {
    expect(buildPageSequence(1, 1)).toEqual([1])
    expect(buildPageSequence(2, 5)).toEqual([1, 2, 3, 4, 5])
    expect(buildPageSequence(4, 6)).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('começa a cortar a partir de 7 páginas', () => {
    expect(buildPageSequence(1, 7)).toEqual([1, 2, 3, 'ellipsis', 6, 7])
    expect(buildPageSequence(3, 7)).toEqual([2, 3, 4, 5, 6, 7])
  })

  it('aceita janela e cauda diferentes', () => {
    expect(buildPageSequence(10, 20, { window: 5, tail: 1 })).toEqual([8, 9, 10, 11, 12, 'ellipsis', 20])
  })

  it('tolera recorte inválido vindo da URL', () => {
    expect(buildPageSequence(0, 0)).toEqual([1])
    expect(buildPageSequence(99, 67)).toEqual([63, 64, 65, 66, 67])
    expect(buildPageSequence(Number.NaN, 67)).toEqual([1, 2, 3, 'ellipsis', 66, 67])
  })
})
