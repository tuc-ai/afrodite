import type { FC } from 'react'
import { Image, type ImageSourcePropType, View, type ViewProps } from 'react-native'
import { initials } from '../components/avatar/avatar.initials.ts'
import { Text } from './text.tsx'
import { useTheme } from './theme.tsx'

const sizes = { sm: 32, md: 40, lg: 56, xl: 80 } as const

export type AvatarRootProps = ViewProps & {
  /** Read by the screen reader and turned into initials while there is no photo. */
  name: string
  source?: ImageSourcePropType
  size?: keyof typeof sizes
}

const AvatarRoot: FC<AvatarRootProps> = ({ name, source, size = 'md', style, ...rest }) => {
  const { colors, radius, fonts } = useTheme()
  const side = sizes[size]
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={name}
      {...rest}
      style={[
        {
          width: side,
          height: side,
          borderRadius: radius.full,
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors['accent-subtle'],
        },
        style,
      ]}
    >
      {source ? (
        <Image source={source} style={{ width: side, height: side }} />
      ) : (
        <Text
          style={{
            color: colors['accent-subtle-content'],
            fontFamily: fonts.semibold,
            fontSize: side * 0.36,
            lineHeight: side * 0.5,
          }}
        >
          {initials(name)}
        </Text>
      )}
    </View>
  )
}

export const Avatar = { Root: AvatarRoot }
