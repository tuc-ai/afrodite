import type { FC } from 'react'
import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native'
import type { weight as weights } from '../tokens/foundation.ts'
import type { ColorToken } from '../tokens/semantic.ts'
import { type Theme, useTheme } from './theme.tsx'

export type TextProps = NativeTextProps & {
  size?: keyof Theme['text']
  weight?: keyof typeof weights
  tone?: Extract<ColorToken, `content${string}` | 'accent' | 'danger' | 'success' | 'warning' | 'info'>
}

export const Text: FC<TextProps> = ({
  size = 'sm',
  weight = 'regular',
  tone = 'content',
  style,
  ...rest
}) => {
  const theme = useTheme()
  const [fontSize, lineHeight] = theme.text[size]
  return (
    <NativeText
      {...rest}
      style={[{ color: theme.colors[tone], fontFamily: theme.fonts[weight], fontSize, lineHeight }, style]}
    />
  )
}
