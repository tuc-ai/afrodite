import type { FC } from 'react'
import { Switch as NativeSwitch, type SwitchProps, View } from 'react-native'
import { Text } from './text.tsx'
import { useTheme } from './theme.tsx'

export type SwitchRootProps = SwitchProps & { children: string; description?: string }

/** The switch of the system in the colors of the preset: on a phone, native wins. */
const SwitchRoot: FC<SwitchRootProps> = ({ children, description, disabled, ...rest }) => {
  const { colors, space, target } = useTheme()
  const thumb = rest.value ? colors['content-onaccent'] : colors['content-muted']
  return (
    <View
      style={{
        minHeight: target.app,
        flexDirection: 'row',
        alignItems: 'center',
        gap: space[4],
        opacity: disabled ? 0.55 : 1,
      }}
    >
      <View style={{ flex: 1 }}>
        <Text weight="medium">{children}</Text>
        {description ? (
          <Text size="xs" tone="content-muted">
            {description}
          </Text>
        ) : null}
      </View>
      <NativeSwitch
        accessibilityLabel={children}
        accessibilityHint={description}
        trackColor={{ false: colors['surface-strong'], true: colors.accent }}
        thumbColor={thumb}
        ios_backgroundColor={colors['surface-strong']}
        {...{ activeThumbColor: thumb }}
        {...rest}
        disabled={disabled}
      />
    </View>
  )
}

export const Switch = { Root: SwitchRoot }
