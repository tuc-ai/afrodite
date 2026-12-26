import { describe, expect, it } from 'vitest'
import { ratingFills } from './rating.fill.ts'

describe('ratingFills', () => {
  it('pinta inteiras e a fração da última', () => {
    expect(ratingFills(4.6)).toEqual([1, 1, 1, 1, 0.6])
    expect(ratingFills(3)).toEqual([1, 1, 1, 0, 0])
  })

  it('fora da faixa ou ausente fica em 0–5', () => {
    expect(ratingFills(7)).toEqual([1, 1, 1, 1, 1])
    expect(ratingFills(-1)).toEqual([0, 0, 0, 0, 0])
    expect(ratingFills(null)).toEqual([0, 0, 0, 0, 0])
  })
})
