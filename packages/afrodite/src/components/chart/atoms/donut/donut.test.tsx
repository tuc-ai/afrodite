import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ChartDonut } from './donut.tsx'

describe('ChartDonut', () => {
  it('desenha o anel inteiro quando há uma fatia só — 360° exatos seriam um arco degenerado', () => {
    const { container } = render(
      <ChartDonut data={[{ key: 'LW', label: 'LW', value: 33_972 }]} legend={false} />,
    )

    const path = container.querySelector('path')?.getAttribute('d') ?? ''
    // Arc start and end must differ, or the SVG draws nothing.
    const [, start, end] = path.match(/L ([\d.\- ]+) A [^ ]+ [^ ]+ 0 1 1 ([\d.\- ]+) Z/) ?? []
    expect(start).toBeDefined()
    expect(end).toBeDefined()
    expect(start).not.toBe(end)
  })

  it('separa duas fatias com o vão e mantém os dois caminhos', () => {
    const { container } = render(
      <ChartDonut
        data={[
          { key: 'a', label: 'A', value: 3 },
          { key: 'b', label: 'B', value: 1 },
        ]}
        legend={false}
      />,
    )

    expect(container.querySelectorAll('path')).toHaveLength(2)
  })

  it('deixa no furo só o total, sem legenda nem nome de fatia, e o total chega ao leitor de tela', () => {
    const { container } = render(
      <ChartDonut
        data={[
          { key: 'GLOBAL', label: 'Plataforma', value: 1_234 },
          { key: 'WHITELABEL', label: 'Label', value: 5_678 },
        ]}
        formatValue={(value) => `#${value}`}
        legend={false}
      />,
    )

    const hole = container.querySelector('[data-slot="donut-hole"]')
    expect(hole?.textContent).toBe('#6912')
    expect(hole?.closest('[aria-hidden="true"]')).toBeNull()
  })

  it('escreve coordenadas com no máximo 3 casas — o último bit de Math.cos difere entre Node e Chrome', () => {
    const { container } = render(
      <ChartDonut
        data={[
          { key: 'SAO_PAULO', label: 'São Paulo', value: 4_817 },
          { key: 'RIO', label: 'Rio de Janeiro', value: 1_203 },
          { key: 'BH', label: 'Belo Horizonte', value: 377 },
          { key: 'CURITIBA', label: 'Curitiba', value: 211 },
          { key: 'RECIFE', label: 'Recife', value: 58 },
        ]}
        legend={false}
      />,
    )

    const numbers = Array.from(container.querySelectorAll('path')).flatMap(
      (path) => path.getAttribute('d')?.match(/-?\d+(\.\d+)?/g) ?? [],
    )
    expect(numbers.length).toBeGreaterThan(0)
    for (const value of numbers) expect(value).toMatch(/^-?\d+(\.\d{1,3})?$/)
  })
})
