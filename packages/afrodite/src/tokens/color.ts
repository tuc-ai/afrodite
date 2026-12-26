/**
 * The colors are written in OKLCH, which keeps contrast predictable along a ramp. Browsers read it as is; React
 * Native does not, and the contrast check needs luminance: both come from the conversion below.
 */
export type Color = `oklch(${string})`

type Parsed = { rgb: [number, number, number]; alpha: number }

const parse = (color: Color): Parsed => {
  const match = color.match(/^oklch\(([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)$/)
  if (!match) throw new Error(`[afrodite] Not an "oklch(L C H)" or "oklch(L C H / A)" color: ${color}`)
  const [L, C, H] = match.slice(1, 4).map(Number) as [number, number, number]
  const a = C * Math.cos((H * Math.PI) / 180)
  const b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  // ponytail: out-of-gamut channels are clipped, not chroma-reduced; the palettes stay inside sRGB.
  const rgb = linear.map((v) => Math.min(1, Math.max(0, v))) as [number, number, number]
  return { rgb, alpha: match[4] === undefined ? 1 : Number(match[4]) }
}

const encode = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
const byte = (v: number) =>
  Math.round(v * 255)
    .toString(16)
    .padStart(2, '0')

/** `#RRGGBB`, or `#RRGGBBAA` when the color is translucent. */
export const toHex = (color: Color): string => {
  const { rgb, alpha } = parse(color)
  return `#${rgb.map((v) => byte(encode(v))).join('')}${alpha < 1 ? byte(alpha) : ''}`.toUpperCase()
}

const luminance = (color: Color) => {
  const { rgb, alpha } = parse(color)
  if (alpha < 1) throw new Error(`[afrodite] Contrast needs opaque colors: ${color}`)
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
}

/** WCAG contrast ratio, from 1 to 21. */
export const contrast = (a: Color, b: Color): number => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (light + 0.05) / (dark + 0.05)
}
