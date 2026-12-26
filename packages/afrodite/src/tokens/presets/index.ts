import { socialApp } from './social-app.ts'
import { trashout } from './trashout.ts'

export { socialApp, trashout }

/** Every product. A new one enters here and its CSS file is born in the next build. */
export const presets = [socialApp, trashout] as const
