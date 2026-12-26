/**
 * What no preset changes: the grid, the corners, the type scale, the rhythm of motion. The keys are the same of
 * Tailwind, so `p-4` on the web and `space[4]` in the app are the same 16.
 */

/** 4px grid. In px on the web, dp in the app. */
export const space = {
  0: 0,
  0.5: 2,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const

/** The larger the piece, the larger the corner. */
export const radius = { sm: 4, md: 8, lg: 12, xl: 16, '2xl': 24, full: 9999 } as const

/** `[size, line height]`. */
export const text = {
  '2xs': [10, 10],
  xs: [12, 16],
  sm: [14, 20],
  base: [16, 24],
  lg: [18, 28],
  xl: [20, 28],
  '2xl': [24, 32],
  '3xl': [30, 36],
  '4xl': [36, 40],
  '5xl': [48, 48],
} as const

export const weight = { regular: 400, medium: 500, semibold: 600, bold: 700 } as const

/** Under 300ms, exits one step shorter than entrances, never ease-in. */
export const motion = {
  fast: 150,
  base: 220,
  slow: 280,
  /** Entering and leaving. */
  easeOut: [0.33, 1, 0.68, 1],
  /** Moving on screen. */
  easeInOut: [0.65, 0, 0.35, 1],
} as const

/** Smallest side of anything that takes a tap or a click. */
export const target = { web: 44, app: 48 } as const
