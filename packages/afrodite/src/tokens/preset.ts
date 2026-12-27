import type { Color } from './color.ts'

export const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const
export type Step = (typeof steps)[number]
export type Ramp = Record<Step, Color>
type Series = readonly [Color, Color, Color, Color, Color, Color]

/**
 * Everything a theme may change. If something is not here (spacing, corners, type scale, motion, the names of the
 * tokens, the parts of a component), it is the same in every theme, on purpose.
 */
export type Preset = {
  /**
   * The name of a theme, never of a product: any product may wear any of them. Kebab case and no accents, because it is
   * the value of `data-preset` and the name of the CSS file.
   */
  name: string
  /** The same name as people read it. */
  label: string
  /** The scale follows lightness: 700 carries the action in the light theme, 400 in the dark one. */
  brand: Ramp
  /** Hue of the dark surfaces and of the illustrations. Near-black with a trace of the brand, never dead black. */
  hue: number
  /** Always-dark brand surface: sign-in, hero, cover. */
  canvas: Color
  /** Soft fill of what is selected, in the dark theme (the light one uses brand 50). */
  accentSubtleDark: Color
  /** Six series at most; the first is the brand. */
  chart: { light: Series; dark: Series }
  /** CSS family stacks. `display` is for titles of marketing pages; the product interface uses `sans`. */
  fonts: { sans: string; display: string }
}

/** Identity function: it only brings the types and the autocomplete. `auditPreset` checks the contrast. */
export const definePreset = <const T extends Preset>(preset: T): T => preset
