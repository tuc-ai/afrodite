import { definePreset } from '../preset.ts'

/**
 * Drawn from an icon and its page. 400 and 600 are the light and the middle of the gradient (`#24C7FF`, `#1E71FF`), 700
 * is the blue of the buttons (`#1D4FF0`) and 950 the ink (`#0A1455`). The gradient goes from cyan to indigo, so the hue
 * turns along the scale.
 */
export const ceu = definePreset({
  name: 'ceu',
  label: 'Céu',
  brand: {
    50: 'oklch(0.978 0.01 260.7)',
    100: 'oklch(0.935 0.031 254.5)',
    200: 'oklch(0.87 0.072 238.7)',
    300: 'oklch(0.825 0.106 231.5)',
    400: 'oklch(0.777 0.145 227.9)',
    500: 'oklch(0.68 0.174 246)',
    600: 'oklch(0.588 0.225 260.8)',
    700: 'oklch(0.513 0.245 264.8)',
    800: 'oklch(0.432 0.205 267)',
    900: 'oklch(0.352 0.16 268)',
    950: 'oklch(0.24 0.116 268)',
  },
  hue: 265,
  canvas: 'oklch(0.24 0.116 268)',
  accentSubtleDark: 'oklch(0.3 0.085 262)',
  chart: {
    light: [
      'oklch(0.588 0.225 260.8)',
      'oklch(0.68 0.16 52)',
      'oklch(0.6 0.104 186)',
      'oklch(0.5 0.19 300)',
      'oklch(0.645 0.155 132)',
      'oklch(0.58 0.19 5)',
    ],
    dark: [
      'oklch(0.777 0.145 227.9)',
      'oklch(0.78 0.14 55)',
      'oklch(0.81 0.155 166)',
      'oklch(0.7 0.15 300)',
      'oklch(0.82 0.165 122)',
      'oklch(0.7 0.17 5)',
    ],
  },
  fonts: {
    sans: 'var(--font-inter, "Inter"), ui-sans-serif, system-ui, sans-serif',
    display: 'var(--font-figtree, "Figtree"), ui-sans-serif, system-ui, sans-serif',
  },
})
