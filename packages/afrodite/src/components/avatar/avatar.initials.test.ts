import { describe, expect, it } from 'vitest'
import { initials } from './avatar.initials.ts'

describe('initials', () => {
  it('usa a primeira e a última palavra quando há dois nomes ou mais', () => {
    expect(initials('Ana Souza')).toBe('AS')
  })

  it('usa as duas primeiras letras de um nome só', () => {
    expect(initials('Ana')).toBe('AN')
  })

  it('devolve vazio sem nome', () => {
    expect(initials(null)).toBe('')
    expect(initials(undefined)).toBe('')
    expect(initials('   ')).toBe('')
  })
})
