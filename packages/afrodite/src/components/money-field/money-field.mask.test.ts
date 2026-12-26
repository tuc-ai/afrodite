import { describe, expect, it } from 'vitest'
import {
  currencyDigits,
  decimalToDigits,
  digitsToDecimal,
  formatMoneyInput,
  moneyDigits,
} from './money-field.mask.ts'

describe('máscara de dinheiro', () => {
  it('dígitos entram pela direita e saem como string decimal', () => {
    expect(digitsToDecimal(moneyDigits('R$ 1.290,0'), 2)).toBe('129.00')
    expect(digitsToDecimal('5', 2)).toBe('0.05')
    expect(digitsToDecimal('12990', 2)).toBe('129.90')
    expect(digitsToDecimal('', 2)).toBe('')
    expect(digitsToDecimal('1500', 0)).toBe('1500')
  })

  it('zeros à esquerda saem; colar texto fica só com os dígitos', () => {
    expect(moneyDigits('000123')).toBe('123')
    expect(moneyDigits('abc')).toBe('')
  })

  it('volta do decimal para os dígitos (valor vindo da API)', () => {
    expect(decimalToDigits('89.9', 2)).toBe('8990')
    expect(decimalToDigits('89.90', 2)).toBe('8990')
    expect(decimalToDigits('7', 2)).toBe('700')
    expect(decimalToDigits('x', 2)).toBe('')
  })

  it('formata na moeda e no locale; casas pela moeda', () => {
    expect(formatMoneyInput('129.90', 'BRL', 'pt-BR').replace(/\s/g, ' ')).toBe('R$ 129,90')
    expect(formatMoneyInput('', 'BRL', 'pt-BR')).toBe('')
    expect(currencyDigits('BRL', 'pt-BR')).toBe(2)
    expect(currencyDigits('JPY', 'pt-BR')).toBe(0)
  })
})
