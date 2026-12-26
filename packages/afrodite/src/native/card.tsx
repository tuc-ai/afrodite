import type { FC } from 'react'
import { View, type ViewProps } from 'react-native'
import { Text, type TextProps } from './text.tsx'
import { useTheme } from './theme.tsx'

/** `card` rests on the page; `floating` is the one piece the screen is about. Never a list of floating ones. */
export type CardRootProps = ViewProps & { elevation?: 'card' | 'floating' }

const CardRoot: FC<CardRootProps> = ({ elevation = 'card', style, ...rest }) => {
  const { colors, radius, space, mode } = useTheme()
  // In the dark theme a shadow does not show: the lighter surface is the elevation.
  const shadow =
    mode === 'dark'
      ? undefined
      : elevation === 'floating'
        ? '0px 8px 16px rgba(0, 0, 0, 0.08), 0px 24px 48px rgba(0, 0, 0, 0.1)'
        : '0px 1px 2px rgba(0, 0, 0, 0.05), 0px 1px 3px rgba(0, 0, 0, 0.08)'
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: colors['surface-card'],
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: elevation === 'floating' ? radius.xl : radius.lg,
          padding: space[4],
          gap: space[2],
          boxShadow: shadow,
        },
        style,
      ]}
    />
  )
}

const CardTitle: FC<TextProps> = (props) => (
  <Text accessibilityRole="header" weight="semibold" size="base" {...props} />
)
const CardText: FC<TextProps> = (props) => <Text tone="content-muted" {...props} />

export const Card = { Root: CardRoot, Title: CardTitle, Text: CardText }
