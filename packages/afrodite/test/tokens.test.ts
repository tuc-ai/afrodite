import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { compile } from 'tailwindcss'
import { describe, expect, it } from 'vitest'
import { files } from '../scripts/build-css.ts'
import { auditPreset, ceu, contrast, presets, radius, semantic, space, toHex } from '../src/tokens/index.ts'

const root = join(import.meta.dirname, '..')
const read = (path: string) => readFileSync(join(root, path), 'utf8')
const sources = readdirSync(join(root, 'src/components'), { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.tsx?$/.test(file) && !file.includes('.test.'))
  .map((file) => read(join('src/components', file)))
  .join('\n')

describe('color', () => {
  it('converts OKLCH to the hex of the brand books', () => {
    expect(toHex('oklch(1 0 0)')).toBe('#FFFFFF')
    expect(toHex('oklch(0.511 0.086 186.39)')).toBe('#0F766E')
    expect(toHex('oklch(1 0 0 / 0.5)')).toBe('#FFFFFF80')
  })

  it('measures contrast as WCAG does', () => {
    expect(contrast('oklch(1 0 0)', 'oklch(0 0 0)')).toBeCloseTo(21, 1)
  })
})

describe.each(presets)('preset $name', (preset) => {
  it('passes AA in every pair the components draw, in both themes', () => {
    expect(auditPreset(preset).filter((pair) => !pair.ok)).toEqual([])
  })

  it('gives every token a value the app can read', () => {
    for (const mode of ['light', 'dark'] as const) {
      for (const color of Object.values(semantic(preset, mode)))
        expect(toHex(color)).toMatch(/^#[0-9A-F]{6,8}$/)
    }
  })
})

describe('ceu', () => {
  it('keeps the exact colors of the icon and of the page it was drawn from', () => {
    const { 400: light, 600: middle, 700: action, 950: ink } = ceu.brand
    expect([light, middle, action, ink].map(toHex)).toEqual(['#24C7FF', '#1E71FF', '#1D4FF0', '#0A1455'])
  })
})

describe('css', () => {
  it.each(Object.keys(files))('%s is up to date with the tokens (run `pnpm build`)', (file) => {
    expect(read(`css/${file}`).replaceAll('\r\n', '\n')).toBe(files[file])
  })

  it('shares the scale with the app', () => {
    expect(files['afrodite.css']).toContain(`--radius-lg: ${radius.lg / 16}rem;`)
    expect(space[4]).toBe(16)
  })

  it('declares every variable the components read', () => {
    const declared = new Set(
      Object.values(files)
        .join('\n')
        .match(/--[a-z0-9-]+(?=:)/g),
    )
    const local = new Set(sources.match(/--[a-z0-9-]+(?=['"\]]?\]?:)/g))
    const read = new Set(
      [...sources.matchAll(/(?:var\(|[a-z]-\(|--alpha\()(--[a-z0-9-]+)/g)].map((match) => match[1] as string),
    )
    expect([...read].filter((name) => !declared.has(name) && !local.has(name))).toEqual([])
  })

  it('knows every semantic class the components write', async () => {
    const { build } = await compile(
      `@theme { --spacing: 0.25rem; }\n@tailwind utilities;\n${files['afrodite.css']?.replace(/@source .*;/, '')}`,
    )
    const names = 'surface|content|border|accent|success|info|warning|danger|focus|chart|illustration|brand'
    const classes = new Set(
      sources.match(
        new RegExp(
          `(?<![\\w-])(?:bg|text|border|fill|stroke|ring|outline)-(?:${names})(?:-[a-z0-9]+)*(?![\\w-])`,
          'g',
        ),
      ),
    )
    // The words that also exist as plain CSS values or as pieces of a longer name.
    const css = build([...classes])
    const unknown = [...classes].filter((name) => !css.includes(`.${name}`))
    expect(unknown).toEqual([])
  })
})
