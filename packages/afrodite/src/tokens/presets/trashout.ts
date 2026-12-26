import { definePreset } from '../preset.ts'

export const trashout = definePreset({
  name: 'trashout',
  label: 'Trashout',
  brand: {
    50: 'oklch(0.977 0.017 153.57)',
    100: 'oklch(0.942 0.045 153.34)',
    200: 'oklch(0.882 0.092 151.54)',
    300: 'oklch(0.812 0.144 148.98)',
    400: 'oklch(0.732 0.186 146.07)',
    500: 'oklch(0.644 0.167 149.84)',
    600: 'oklch(0.581 0.144 153.01)',
    700: 'oklch(0.512 0.117 157.53)',
    800: 'oklch(0.417 0.081 167.33)',
    900: 'oklch(0.359 0.067 169.25)',
    950: 'oklch(0.26 0.046 171.28)',
  },
  hue: 165,
  canvas: 'oklch(0.26 0.046 171)',
  accentSubtleDark: 'oklch(0.3 0.05 160)',
  chart: {
    light: [
      'oklch(0.581 0.144 153)',
      'oklch(0.68 0.16 52)',
      'oklch(0.56 0.16 290)',
      'oklch(0.64 0.11 215)',
      'oklch(0.45 0.14 262)',
      'oklch(0.6 0.17 10)',
    ],
    dark: [
      'oklch(0.732 0.186 146)',
      'oklch(0.78 0.14 55)',
      'oklch(0.72 0.13 290)',
      'oklch(0.8 0.11 210)',
      'oklch(0.65 0.15 262)',
      'oklch(0.72 0.15 10)',
    ],
  },
  fonts: {
    sans: 'var(--font-inter, "Inter"), ui-sans-serif, system-ui, sans-serif',
    display: 'var(--font-gabarito, "Gabarito"), ui-sans-serif, system-ui, sans-serif',
  },
})
