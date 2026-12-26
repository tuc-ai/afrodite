import type { Color } from './color.ts'
import type { Preset } from './preset.ts'

export type Mode = 'light' | 'dark'

const white: Color = 'oklch(1 0 0)'
/** Pure gray: in the light theme the brand is the only color. */
const gray = (lightness: number): Color => `oklch(${lightness} 0 0)`

/**
 * What a color MEANS. It is the only layer a component reads: never a step of the ramp, never a raw color, never a
 * `dark:` at the call site. The dark theme is not the light one inverted: elevation comes from lightness, not shadow.
 */
export const semantic = (preset: Preset, mode: Mode) => {
  const { brand, hue } = preset
  const tint = (lightness: number, chroma: number): Color => `oklch(${lightness} ${chroma} ${hue})`
  const chart = preset.chart[mode]
  const dark = mode === 'dark'

  return {
    surface: dark ? tint(0.205, 0.008) : white,
    'surface-raised': dark ? tint(0.265, 0.008) : gray(0.98),
    'surface-sunken': dark ? tint(0.165, 0.007) : gray(0.96),
    'surface-hover': dark ? tint(0.245, 0.008) : gray(0.96),
    /** Structural band, like the header of a table: one step away from `hover` in both themes. */
    'surface-strong': dark ? tint(0.29, 0.009) : gray(0.93),
    'surface-card': dark ? tint(0.275, 0.009) : white,
    'surface-overlay': dark ? tint(0.3, 0.009) : white,
    /** Brand surface. Dark in both themes: it presents the product, not data. */
    'surface-canvas': preset.canvas,

    content: dark ? gray(0.96) : gray(0.28),
    'content-muted': dark ? gray(0.77) : gray(0.47),
    'content-subtle': dark ? gray(0.69) : gray(0.54),
    'content-onaccent': dark ? brand[950] : white,
    /** Text and icons over a solid `success`, `warning`, `danger` or `info`. */
    'content-onintent': dark ? tint(0.165, 0.007) : white,
    'content-oncanvas': gray(0.98),
    'content-oncanvas-muted': 'oklch(0.98 0 0 / 0.72)' as Color,

    border: dark ? tint(0.345, 0.006) : gray(0.9),
    'border-strong': dark ? tint(0.46, 0.006) : gray(0.72),
    'border-oncanvas': 'oklch(1 0 0 / 0.14)' as Color,

    accent: dark ? brand[400] : brand[700],
    'accent-hover': dark ? brand[300] : brand[800],
    'accent-subtle': dark ? preset.accentSubtleDark : brand[50],
    'accent-subtle-content': dark ? brand[300] : brand[800],
    focus: dark ? brand[400] : brand[700],

    success: dark ? 'oklch(0.72 0.14 150)' : 'oklch(0.52 0.135 150)',
    'success-subtle': dark ? 'oklch(0.28 0.04 150)' : 'oklch(0.96 0.03 150)',
    'success-subtle-content': dark ? 'oklch(0.72 0.14 150)' : 'oklch(0.47 0.135 150)',
    info: dark ? 'oklch(0.7 0.13 255)' : 'oklch(0.535 0.17 255)',
    'info-subtle': dark ? 'oklch(0.28 0.04 255)' : 'oklch(0.96 0.03 255)',
    'info-subtle-content': dark ? 'oklch(0.7 0.13 255)' : 'oklch(0.47 0.17 255)',
    warning: dark ? 'oklch(0.8 0.135 72)' : 'oklch(0.545 0.135 72)',
    'warning-subtle': dark ? 'oklch(0.28 0.04 72)' : 'oklch(0.97 0.035 72)',
    'warning-subtle-content': dark ? 'oklch(0.8 0.135 72)' : 'oklch(0.47 0.135 72)',
    danger: dark ? 'oklch(0.7 0.18 29)' : 'oklch(0.545 0.196 29)',
    'danger-subtle': dark ? 'oklch(0.28 0.05 29)' : 'oklch(0.96 0.02 29)',
    'danger-subtle-content': dark ? 'oklch(0.7 0.18 29)' : 'oklch(0.47 0.196 29)',

    'chart-1': chart[0],
    'chart-2': chart[1],
    'chart-3': chart[2],
    'chart-4': chart[3],
    'chart-5': chart[4],
    'chart-6': chart[5],

    /** Inline drawings: stickers with a paper sheet and an ink outline. */
    'illustration-ink': dark ? tint(0.17, 0.01) : tint(0.27, 0.02),
    'illustration-ground': dark ? gray(0.72) : tint(0.27, 0.02),
    'illustration-paper': dark ? tint(0.38, 0.01) : white,
    'illustration-paper-shade': dark ? tint(0.33, 0.01) : 'oklch(0.96 0.012 95)',
    'illustration-sheet': dark ? tint(0.21, 0.01) : white,
    'illustration-muted': dark ? tint(0.55, 0.012) : tint(0.8, 0.012),
    'illustration-glyph': white,
    'illustration-brand': brand[500],
    'illustration-brand-strong': brand[700],
    'illustration-brand-soft': dark ? brand[900] : brand[100],
    'illustration-amber': 'oklch(0.84 0.14 85)',
    'illustration-red': 'oklch(0.64 0.21 25)',
    'illustration-zinc': 'oklch(0.72 0.012 286)',
  } as const satisfies Record<string, Color>
}

export type ColorToken = keyof ReturnType<typeof semantic>
export type Colors = Record<ColorToken, Color>
