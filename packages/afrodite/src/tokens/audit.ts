import { contrast } from './color.ts'
import type { Preset } from './preset.ts'
import { type ColorToken, type Mode, semantic } from './semantic.ts'

type Pair = readonly [ink: ColorToken, ground: ColorToken, minimum: number]

const intents = ['success', 'info', 'warning', 'danger'] as const
const surfaces = ['surface', 'surface-raised', 'surface-card', 'surface-overlay'] as const

/** Every pair the components draw. 4.5 is WCAG AA for text; 3 is for what is not text, like the focus ring. */
export const pairs: readonly Pair[] = [
  ...surfaces.flatMap((ground): Pair[] => [
    ['content', ground, 4.5],
    ['content-muted', ground, 4.5],
    ['content-subtle', ground, 4.5],
    ['accent', ground, 4.5],
    ['focus', ground, 3],
  ]),
  ['content', 'surface-strong', 4.5],
  ['content-onaccent', 'accent', 4.5],
  ['content-onaccent', 'accent-hover', 4.5],
  ['accent-subtle-content', 'accent-subtle', 4.5],
  ['content-oncanvas', 'surface-canvas', 4.5],
  ...intents.flatMap((intent): Pair[] => [
    [intent, 'surface', 4.5],
    [intent, 'surface-card', 4.5],
    ['content-onintent', intent, 4.5],
    [`${intent}-subtle-content`, `${intent}-subtle`, 4.5],
    [intent, `${intent}-subtle`, 4.5],
  ]),
]

export type AuditResult = {
  mode: Mode
  ink: ColorToken
  ground: ColorToken
  ratio: number
  minimum: number
  ok: boolean
}

/** Measures a preset in both themes. The build of this package fails when one of its presets does not pass. */
export const auditPreset = (preset: Preset): AuditResult[] =>
  (['light', 'dark'] as const).flatMap((mode) => {
    const colors = semantic(preset, mode)
    return pairs.map(([ink, ground, minimum]) => {
      const ratio = contrast(colors[ink], colors[ground])
      return { mode, ink, ground, ratio, minimum, ok: ratio >= minimum }
    })
  })
