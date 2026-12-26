import type { FC, ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { Text } from './text.tsx'
import { useTheme } from './theme.tsx'

export type ChipRootProps = ViewProps & {
  variant?: 'success' | 'info' | 'warning' | 'danger' | 'neutral'
  children: ReactNode
}

/** Status in words; the color only reinforces it. Two different states never share a label. */
const ChipRoot: FC<ChipRootProps> = ({ variant = 'neutral', style, children, ...rest }) => {
  const { colors, radius, space } = useTheme()
  const color = variant === 'neutral' ? colors['content-muted'] : colors[`${variant}-subtle-content`]
  return (
    <View
      {...rest}
      style={[
        {
          alignSelf: 'flex-start',
          paddingHorizontal: space[3],
          paddingVertical: space[1],
          borderWidth: 1,
          borderStyle: 'dotted',
          borderColor: `${color}80`,
          borderRadius: radius.sm,
          backgroundColor: variant === 'neutral' ? colors['surface-sunken'] : colors[`${variant}-subtle`],
        },
        style,
      ]}
    >
      <Text size="xs" weight="bold" style={{ color }}>
        {children}
      </Text>
    </View>
  )
}

export const Chip = { Root: ChipRoot }
