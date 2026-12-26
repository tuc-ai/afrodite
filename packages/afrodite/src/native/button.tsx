import { createContext, type FC, use } from 'react'
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native'
import type { ColorToken } from '../tokens/semantic.ts'
import { Text, type TextProps } from './text.tsx'
import { InkContext, type Theme, useTheme } from './theme.tsx'

type Palette = 'brand' | 'danger' | 'success' | 'warning' | 'info' | 'neutral'
type Appearance = 'solid' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const ink = (palette: Palette, appearance: Appearance): ColorToken => {
  if (palette === 'neutral') return 'content'
  if (appearance === 'solid') return palette === 'brand' ? 'content-onaccent' : 'content-onintent'
  return palette === 'brand' ? 'content' : palette
}

const box = ({ colors }: Theme, palette: Palette, appearance: Appearance, pressed: boolean): ViewStyle => {
  const fill =
    palette === 'brand' ? colors.accent : palette === 'neutral' ? colors['surface-raised'] : colors[palette]
  const soft =
    palette === 'brand' || palette === 'neutral' ? colors['surface-hover'] : colors[`${palette}-subtle`]
  if (appearance === 'solid') {
    return {
      backgroundColor: pressed && palette === 'brand' ? colors['accent-hover'] : fill,
      borderColor: palette === 'neutral' ? colors.border : fill,
      opacity: pressed && palette !== 'brand' ? 0.9 : 1,
    }
  }
  return {
    backgroundColor: pressed ? soft : 'transparent',
    borderColor:
      appearance === 'ghost'
        ? 'transparent'
        : palette === 'brand' || palette === 'neutral'
          ? colors['border-strong']
          : fill,
  }
}

const height = { sm: 36, md: 48, lg: 56 } as const
const paddingHorizontal = { sm: 12, md: 16, lg: 24 } as const

const SizeContext = createContext<Size>('md')

export type ButtonRootProps = Omit<PressableProps, 'style'> & {
  palette?: Palette
  appearance?: Appearance
  size?: Size
  /** `loading` keeps the label and refuses the tap: who shows the wait is the screen. */
  state?: 'default' | 'loading' | 'disabled'
  fullWidth?: boolean
  style?: StyleProp<ViewStyle>
}

const ButtonRoot: FC<ButtonRootProps> = ({
  palette = 'brand',
  appearance = 'solid',
  size = 'md',
  state = 'default',
  fullWidth = false,
  disabled,
  style,
  ...rest
}) => {
  const theme = useTheme()
  const off = disabled || state !== 'default'

  return (
    <InkContext value={ink(palette, appearance)}>
      <SizeContext value={size}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: Boolean(off), busy: state === 'loading' }}
          // The small one keeps the 48dp of touch around it.
          hitSlop={(theme.target.app - height[size]) / 2}
          {...rest}
          disabled={off}
          style={({ pressed }) => [
            {
              height: height[size],
              paddingHorizontal: paddingHorizontal[size],
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: fullWidth ? 'stretch' : 'flex-start',
              gap: theme.space[2],
              borderWidth: 1,
              borderRadius: theme.radius.md,
            },
            box(theme, palette, appearance, pressed),
            off && { opacity: 0.55 },
            style,
          ]}
        />
      </SizeContext>
    </InkContext>
  )
}

const ButtonText: FC<Omit<TextProps, 'tone' | 'size' | 'weight'>> = (props) => {
  const tone = use(InkContext)
  const size = use(SizeContext)
  return (
    <Text
      numberOfLines={1}
      {...props}
      tone={tone as TextProps['tone']}
      weight="semibold"
      size={size === 'lg' ? 'base' : size === 'sm' ? 'xs' : 'sm'}
    />
  )
}

export const Button = { Root: ButtonRoot, Text: ButtonText }
