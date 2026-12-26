/** Writes `css/` from `src/tokens`: `afrodite.css` (what never changes) and one file per preset (what does). */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Mode, Preset } from '../src/tokens/index.ts'
import { motion, presets, radius, semantic, steps, text } from '../src/tokens/index.ts'

const root = join(import.meta.dirname, '..')
const rem = (px: number) => (px === 9999 ? '9999px' : `${px / 16}rem`)
const bezier = (points: readonly number[]) => `cubic-bezier(${points.join(', ')})`
const lines = (entries: [string, string | number][], indent = '  ') =>
  entries.map(([name, value]) => `${indent}--${name}: ${value};`).join('\n')

const tokens = Object.keys(semantic(presets[0], 'light'))

const theme = `@theme {
${lines([
  ...Object.entries(radius).map(([key, px]): [string, string] => [`radius-${key}`, rem(px)]),
  ...Object.entries(text).flatMap(([key, [size, line]]): [string, string | number][] => [
    [`text-${key}`, rem(size)],
    [`text-${key}--line-height`, rem(line)],
  ]),
  ['duration-fast', `${motion.fast}ms`],
  ['duration-base', `${motion.base}ms`],
  ['duration-slow', `${motion.slow}ms`],
  ['ease-out', bezier(motion.easeOut)],
  ['ease-in-out', bezier(motion.easeInOut)],
  ['delay-hover-intent', '80ms'],
  ['delay-hover-trail', '140ms'],
])}
}

@theme inline {
${lines([
  ...tokens.map((token): [string, string] => [`color-${token}`, `var(--${token})`]),
  ...steps.map((step): [string, string] => [`color-brand-${step}`, `var(--brand-${step})`]),
  ['font-sans', 'var(--afrodite-font-sans)'],
  ['font-display', 'var(--afrodite-font-display)'],
  ['font-mono', 'var(--font-jetbrains-mono, "JetBrains Mono"), ui-monospace, monospace'],
])}
}`

/** Elevation is a shadow in the light theme and a lighter surface in the dark one. The same in every preset. */
const shadows = (mode: Mode): [string, string][] =>
  mode === 'light'
    ? [
        ['shadow-card', '0 1px 2px 0 oklch(0 0 0 / 0.05), 0 1px 3px 0 oklch(0 0 0 / 0.08)'],
        ['shadow-overlay', '0 10px 15px -3px oklch(0 0 0 / 0.1), 0 4px 6px -4px oklch(0 0 0 / 0.1)'],
        [
          'shadow-floating',
          '0 1px 2px 0 oklch(0 0 0 / 0.04), 0 8px 16px -6px oklch(0 0 0 / 0.08), 0 24px 48px -12px oklch(0 0 0 / 0.1)',
        ],
        [
          'shadow-modal',
          '0 8px 24px -6px oklch(0 0 0 / 0.34), 0 32px 64px -16px oklch(0 0 0 / 0.44), 0 64px 120px -40px oklch(0 0 0 / 0.5)',
        ],
      ]
    : [
        ['shadow-card', '0 0 0 0 transparent'],
        ['shadow-overlay', '0 0 0 0 transparent'],
        [
          'shadow-floating',
          'inset 0 1px 0 0 oklch(1 0 0 / 0.08), 0 2px 6px -2px oklch(0 0 0 / 0.5), 0 28px 56px -16px oklch(0 0 0 / 0.72)',
        ],
        [
          'shadow-modal',
          'inset 0 1px 0 0 oklch(1 0 0 / 0.1), 0 12px 32px -8px oklch(0 0 0 / 0.62), 0 52px 100px -28px oklch(0 0 0 / 0.85)',
        ],
      ]

const block = (preset: Preset, mode: Mode) =>
  `  color-scheme: ${mode};
${lines([...Object.entries(semantic(preset, mode)), ...shadows(mode)])}`

const presetCss = (preset: Preset) => {
  const name = `[data-preset='${preset.name}']`
  return `/* Afrodite, preset ${preset.label}. Generated from src/tokens/presets/${preset.name}.ts: do not edit. */

/* The page, or any element with ${name}: two presets can live on one page. */
:where(:root),
${name} {
${lines([
  ...steps.map((step): [string, string] => [`brand-${step}`, preset.brand[step]]),
  ['afrodite-font-sans', preset.fonts.sans],
  ['afrodite-font-display', preset.fonts.display],
])}
${block(preset, 'light')}
}

.dark:where(:root),
.dark${name},
.dark ${name}:not(.light) {
${block(preset, 'dark')}
}
`
}

const base = readFileSync(join(root, 'src/base.css'), 'utf8')

export const files: Record<string, string> = {
  'afrodite.css': `/* Afrodite. Generated from src/tokens and src/base.css: do not edit. */

/* The dark theme is a class on <html>, set before the first paint. Never a media query at the call site. */
@custom-variant dark (&:where(.dark, .dark *));

/* The classes the components use. Relative to this file, so the app declares nothing. */
@source "../dist";

${theme}

${base}`,
  ...Object.fromEntries(presets.map((preset) => [`presets/${preset.name}.css`, presetCss(preset)])),
}

if (import.meta.main) {
  mkdirSync(join(root, 'css/presets'), { recursive: true })
  for (const [file, content] of Object.entries(files)) writeFileSync(join(root, 'css', file), content)
}
