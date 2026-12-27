import { ceu } from './ceu.ts'
import { hera } from './hera.ts'
import { mar } from './mar.ts'

export { ceu, hera, mar }

/** Every theme. A new one enters here and its CSS file is born in the next build. */
export const presets = [ceu, mar, hera] as const
