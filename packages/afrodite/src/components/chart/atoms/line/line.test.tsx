import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ChartLine } from './line.tsx'

const LABELS = ['1 jul.', '8 jul.', '15 jul.']
// Série fracionária (receita, média…): teto 2,5 com passo 0,5 — ticks fracionários no eixo.
const SERIES = [{ key: 'revenue', label: 'Receita', values: [0, 0.8, 2.2] }]

describe('ChartLine', () => {
  it('rótulos do eixo com o locale explícito no SSR — "1,5" em pt-BR, nunca "1.5"', () => {
    const html = renderToString(<ChartLine labels={LABELS} series={SERIES} locale="pt-BR" />)
    expect(html).toContain('>1,5<')
    expect(html).not.toContain('>1.5<')
  })

  it('en-US formata com ponto', () => {
    const html = renderToString(<ChartLine labels={LABELS} series={SERIES} locale="en-US" />)
    expect(html).toContain('>1.5<')
  })
})
