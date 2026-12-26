import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { semantic, socialApp } from '../../../../tokens/index.ts'
import { tags } from '../../props.ts'
import type { ToastTone } from '../root/root.tsx'
import { ToastIcon } from './icon.tsx'

const css = readFileSync(resolve(import.meta.dirname, '../../../../../css/afrodite.css'), 'utf8')

const rootOf = (container: HTMLElement) => container.querySelector(`[data-tag="${tags.icon}"]`) as HTMLElement
const badgeOf = (root: HTMLElement) => root.querySelector(':scope > span') as HTMLElement
const classOf = (el: Element) => el.getAttribute('class') ?? ''
const nodesOf = (root: HTMLElement) => [root, ...root.querySelectorAll('*')]

const GLYPH: Record<ToastTone, string> = {
  success: 'circle-check',
  danger: 'circle-alert',
  warning: 'triangle-alert',
  info: 'info',
}
const TONES = Object.keys(GLYPH) as ToastTone[]

describe('Toast.Icon', () => {
  it.each(TONES)('%s paints a 64px tone tile and a solid tone badge', (tone) => {
    const { container } = render(<ToastIcon tone={tone} />)
    const root = rootOf(container)

    expect(root.className).toMatch(new RegExp(`\\btext-${tone}\\b`))
    expect(root.className).toMatch(new RegExp(`\\bbg-${tone}-subtle\\b`))
    expect(root.className).toMatch(/\bsize-16\b/)
    expect(root.querySelector(':scope > svg')).toHaveAttribute('viewBox', '0 0 48 48')
    expect(badgeOf(root).className).toMatch(new RegExp(`\\bbg-${tone}\\b`))
    expect(badgeOf(root).className).toMatch(/\btext-content-onintent\b/)
  })

  it('gives each tone its own illustration', () => {
    const markup = TONES.map((tone) => rootOf(render(<ToastIcon tone={tone} />).container).outerHTML)

    expect(new Set(markup).size).toBe(TONES.length)
  })

  it.each(TONES)('%s puts its fixed glyph in the badge', (tone) => {
    const { container } = render(<ToastIcon tone={tone} />)
    const glyphs = badgeOf(rootOf(container)).querySelectorAll('svg')

    expect(glyphs).toHaveLength(1)
    expect(glyphs[0]).toHaveAttribute('data-icon', GLYPH[tone])
  })

  it('defaults to info', () => {
    const { container } = render(<ToastIcon />)
    const root = rootOf(container)

    expect(root.className).toMatch(/\btext-info\b/)
    expect(badgeOf(root).querySelector(`svg[data-icon="${GLYPH.info}"]`)).not.toBeNull()
  })

  it('hides the art from assistive tech', () => {
    const { container } = render(<ToastIcon aria-hidden={false} />)
    const root = rootOf(container)

    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(root).not.toHaveAttribute('aria-label')
    expect(root).not.toHaveAttribute('role')
  })

  it.each(TONES)('%s paints only with tokens or currentColor', (tone) => {
    const { container } = render(<ToastIcon tone={tone} />)
    const raw = /#[0-9a-f]{3,8}\b|\b(rgb|rgba|hsl|hsla|oklch)\(/i

    for (const node of nodesOf(rootOf(container))) {
      expect(classOf(node)).not.toMatch(/\bdark:/)
      expect(classOf(node)).not.toMatch(raw)
      for (const attr of ['fill', 'stroke', 'style', 'color']) {
        const value = node.getAttribute(attr)
        if (value && !['none', 'currentColor'].includes(value)) expect(value).not.toMatch(raw)
      }
    }
  })

  it.each(TONES)(
    '%s paints the sheet with the themed illustration sheet, never paper or a surface token',
    (tone) => {
      const nodes = nodesOf(rootOf(render(<ToastIcon tone={tone} />).container))

      for (const node of nodes)
        expect(classOf(node)).not.toMatch(/\b(fill|stroke)-(surface-|illustration-paper)/)
      expect(nodes.some((node) => /\bfill-illustration-sheet\b/.test(classOf(node)))).toBe(true)
    },
  )

  it('keeps the light sheet on paper and sinks the dark sheet below every dark tone tile', () => {
    const lightness = (color: string) => Number(/^oklch\(([\d.]+)/.exec(color)?.[1])
    const light = semantic(socialApp, 'light')
    const dark = semantic(socialApp, 'dark')

    expect(light['illustration-sheet']).toBe(light['illustration-paper'])
    for (const tone of TONES) {
      expect(lightness(dark['illustration-sheet'])).toBeLessThan(lightness(dark[`${tone}-subtle`]))
    }
    expect(lightness(dark['illustration-sheet'])).toBeLessThan(lightness(dark['surface-overlay']))
  })

  it('moves only the tile pop and pulse ring, behind motion-safe, with finite utilities from afrodite.css', () => {
    const root = rootOf(render(<ToastIcon />).container)

    expect(root.querySelector('animate, animateTransform, animateMotion, set')).toBeNull()

    const used = nodesOf(root).flatMap(
      (node) => classOf(node).match(/(?:^|\s)([\w:-]*animate-[\w-]+)/g) ?? [],
    )
    const names = used.map((cls) => cls.trim())
    expect(names.length).toBeGreaterThan(0)
    for (const cls of names) expect(cls).toMatch(/^motion-safe:animate-toast-(pop|pulse)$/)
    expect(new Set(names)).toEqual(
      new Set(['motion-safe:animate-toast-pop', 'motion-safe:animate-toast-pulse']),
    )

    for (const name of ['toast-pop', 'toast-pulse']) {
      const utility = new RegExp(`@utility animate-${name}\\s*\\{([^}]*)\\}`).exec(css)?.[1] ?? ''
      expect(utility).toMatch(new RegExp(`animation: ${name} `))
      expect(utility).not.toMatch(/infinite/)
    }
  })

  it('keeps data-tag and className on the root', () => {
    const { container } = render(<ToastIcon className="extra" />)
    const root = rootOf(container)

    expect(root).not.toBeNull()
    expect(root).toHaveClass('extra')
    expect(container.firstElementChild).toBe(root)
  })
})
