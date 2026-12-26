import { createContext, type FC, type ReactNode, use, useMemo } from 'react'
import { useColorScheme } from 'react-native'
import { toHex } from '../tokens/color.ts'
import { motion, radius, space, target, text, type weight } from '../tokens/foundation.ts'
import type { Preset, Step } from '../tokens/preset.ts'
import { type ColorToken, type Mode, semantic } from '../tokens/semantic.ts'

type Weight = keyof typeof weight

/** Families as loaded by `expo-font`: React Native picks the file by name, not by weight. */
export type Fonts = Record<Weight, string>

const inter: Fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
}

const hex = <Key extends string | number>(colors: Record<Key, Parameters<typeof toHex>[0]>) =>
  Object.fromEntries(Object.entries(colors).map(([key, color]) => [key, toHex(color as never)])) as Record<
    Key,
    string
  >

/** The same tokens of the web, in what React Native reads: hex and dp. */
export const createTheme = (preset: Preset, mode: Mode, fonts: Fonts = inter) => ({
  preset: preset.name,
  mode,
  colors: hex<ColorToken>(semantic(preset, mode)),
  brand: hex<Step>(preset.brand),
  fonts,
  space,
  radius,
  text,
  motion,
  target,
})

export type Theme = ReturnType<typeof createTheme>

/** Ink of the piece around: an icon inside a button takes the color of its label. */
export const InkContext = createContext<ColorToken>('content')

const ThemeContext = createContext<Theme | null>(null)

export type AfroditeProviderProps = {
  preset: Preset
  /** Omit it to follow the system. */
  mode?: Mode
  fonts?: Fonts
  children: ReactNode
}

export const AfroditeProvider: FC<AfroditeProviderProps> = ({ preset, mode, fonts, children }) => {
  const system = useColorScheme()
  const resolved = mode ?? (system === 'dark' ? 'dark' : 'light')
  const theme = useMemo(() => createTheme(preset, resolved, fonts), [preset, resolved, fonts])
  return <ThemeContext value={theme}>{children}</ThemeContext>
}

export const useTheme = (): Theme => {
  const theme = use(ThemeContext)
  if (!theme) throw new Error('[afrodite] useTheme must be inside <AfroditeProvider>.')
  return theme
}
