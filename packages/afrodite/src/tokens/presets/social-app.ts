import { definePreset } from '../preset.ts'

export const socialApp = definePreset({
  name: 'social-app',
  label: 'Social App',
  brand: {
    50: 'oklch(0.984 0.014 180.72)',
    100: 'oklch(0.953 0.05 180.8)',
    200: 'oklch(0.91 0.093 180.43)',
    300: 'oklch(0.855 0.125 181.07)',
    400: 'oklch(0.785 0.133 181.91)',
    500: 'oklch(0.704 0.123 182.5)',
    600: 'oklch(0.6 0.104 184.7)',
    700: 'oklch(0.511 0.086 186.39)',
    800: 'oklch(0.437 0.071 188.22)',
    900: 'oklch(0.386 0.059 188.42)',
    950: 'oklch(0.277 0.045 192.52)',
  },
  hue: 200,
  canvas: 'oklch(0.24 0.035 195)',
  accentSubtleDark: 'oklch(0.29 0.05 186)',
  chart: {
    light: [
      'oklch(0.6 0.104 186)',
      'oklch(0.68 0.16 52)',
      'oklch(0.56 0.16 290)',
      'oklch(0.62 0.15 132)',
      'oklch(0.56 0.13 250)',
      'oklch(0.6 0.17 10)',
    ],
    dark: [
      'oklch(0.785 0.133 182)',
      'oklch(0.78 0.14 55)',
      'oklch(0.72 0.13 290)',
      'oklch(0.78 0.15 132)',
      'oklch(0.72 0.12 250)',
      'oklch(0.72 0.15 10)',
    ],
  },
  fonts: {
    sans: 'var(--font-inter, "Inter"), ui-sans-serif, system-ui, sans-serif',
    display: 'var(--font-archivo, "Archivo"), ui-sans-serif, system-ui, sans-serif',
  },
})
