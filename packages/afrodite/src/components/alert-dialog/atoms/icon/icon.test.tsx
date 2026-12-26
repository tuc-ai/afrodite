import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Trash2 } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'
import { AlertDialogIcon, type AlertDialogTone } from './icon.tsx'

const css = readFileSync(resolve(import.meta.dirname, '../../../../../css/afrodite.css'), 'utf8')

const rootOf = (container: HTMLElement) => container.querySelector(`[data-tag="${tags.icon}"]`) as HTMLElement
const sealOf = (root: HTMLElement) => root.querySelector(':scope > span') as HTMLElement
const classOf = (el: Element) => el.getAttribute('class') ?? ''

const TONES: AlertDialogTone[] = ['danger', 'success']

describe('AlertDialog.Icon', () => {
  it.each(TONES)('%s paints the scene and the seal with its tone tokens', (tone) => {
    const { container } = render(<AlertDialogIcon tone={tone} />)
    const root = rootOf(container)

    expect(root.className).toMatch(new RegExp(`\\btext-${tone}\\b`))
    expect(root.querySelector('svg')).toHaveAttribute('viewBox', '0 0 96 80')
    expect(sealOf(root).className).toMatch(new RegExp(`\\bbg-${tone}-subtle\\b`))
  })

  it('defaults to danger', () => {
    const { container } = render(<AlertDialogIcon />)
    expect(rootOf(container).className).toMatch(/\btext-danger\b/)
  })

  it('puts ShieldAlert in the seal when there is no child', () => {
    const { container } = render(<AlertDialogIcon />)
    expect(sealOf(rootOf(container)).querySelector('svg[data-icon="shield-alert"]')).not.toBeNull()
  })

  it('puts the caller glyph in the seal and sizes any svg it holds', () => {
    const { container } = render(
      <AlertDialogIcon>
        <span className="[&>svg]:size-7">
          <Trash2 className="size-7" aria-hidden />
        </span>
      </AlertDialogIcon>,
    )
    const seal = sealOf(rootOf(container))

    expect(seal.querySelector('svg[data-icon="trash-2"]')).not.toBeNull()
    expect(seal.querySelector('svg[data-icon="shield-alert"]')).toBeNull()
    expect(seal.className).toMatch(/\[&_svg\]:size-\d+!/)
  })

  it('hides the art from assistive tech', () => {
    const { container } = render(<AlertDialogIcon aria-hidden={false} />)
    const root = rootOf(container)

    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(root).not.toHaveAttribute('aria-label')
    expect(root).not.toHaveAttribute('role')
  })

  it.each(TONES)('%s paints only with tokens or currentColor', (tone) => {
    const { container } = render(<AlertDialogIcon tone={tone} />)
    const nodes = [rootOf(container), ...rootOf(container).querySelectorAll('*')]
    const raw = /#[0-9a-f]{3,8}\b|\b(rgb|rgba|hsl|hsla|oklch)\(/i

    for (const node of nodes) {
      expect(classOf(node)).not.toMatch(/\bdark:/)
      expect(classOf(node)).not.toMatch(raw)
      for (const attr of ['fill', 'stroke', 'style', 'color']) {
        const value = node.getAttribute(attr)
        if (value && !['none', 'currentColor'].includes(value)) expect(value).not.toMatch(raw)
      }
    }
  })

  it('animates only with feedback utilities defined in afrodite.css', () => {
    const { container } = render(<AlertDialogIcon />)
    const root = rootOf(container)

    expect(root.querySelector('animate, animateTransform, animateMotion, set')).toBeNull()

    const used = new Set(
      [root, ...root.querySelectorAll('*')].flatMap((node) => classOf(node).match(/\banimate-[\w-]+/g) ?? []),
    )
    expect(used.size).toBeGreaterThan(0)
    for (const name of used) {
      expect(name).toMatch(/^animate-feedback-/)
      expect(css).toMatch(new RegExp(`@utility ${name}\\s*\\{`))
    }
  })

  it('keeps data-tag and className on the root', () => {
    const { container } = render(<AlertDialogIcon className="extra" />)
    const root = rootOf(container)

    expect(root).not.toBeNull()
    expect(root).toHaveClass('extra')
    expect(container.firstElementChild).toBe(root)
  })
})
