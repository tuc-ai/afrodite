import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ChevronRight, Gauge } from './index.tsx'

const svgOf = (container: HTMLElement) => container.querySelector('svg') as SVGSVGElement

describe('Icon', () => {
  it('desenha o glifo sólido decorativo na cor do texto', () => {
    const { container } = render(<Gauge />)
    const svg = svgOf(container)

    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'currentColor')
    expect(svg).toHaveAttribute('fill-rule', 'evenodd')
    expect(svg).toHaveAttribute('data-icon', 'gauge')
    expect(svg).toHaveAttribute('data-tag', 'icon:root')
    expect(svg).toHaveAttribute('width', '24')
    expect(svg).toHaveAttribute('height', '24')
    expect(svg.querySelectorAll('path')).toHaveLength(1)
    expect(svg.querySelector('path')?.getAttribute('d')).toBeTruthy()
  })

  it('aceita size, color e className; strokeWidth some', () => {
    const { container } = render(
      <ChevronRight size={14} color="red" strokeWidth={2} className="size-3.5 rotate-90" />,
    )
    const svg = svgOf(container)

    expect(svg).toHaveAttribute('data-icon', 'chevron-right')
    expect(svg).toHaveAttribute('width', '14')
    expect(svg).toHaveAttribute('height', '14')
    expect(svg).toHaveAttribute('color', 'red')
    expect(svg).toHaveClass('size-3.5', 'rotate-90')
    expect(svg).not.toHaveAttribute('stroke-width')
  })

  it('o consumidor pode tornar o ícone legível', () => {
    const { container } = render(<Gauge aria-hidden={false} aria-label="Painel" role="img" />)
    const svg = svgOf(container)

    expect(svg).toHaveAttribute('aria-hidden', 'false')
    expect(svg).toHaveAttribute('aria-label', 'Painel')
  })
})
