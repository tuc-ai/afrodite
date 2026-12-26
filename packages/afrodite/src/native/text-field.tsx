import { type FC, useState } from 'react'
import { TextInput, type TextInputProps, View } from 'react-native'
import { Text } from './text.tsx'
import { useTheme } from './theme.tsx'

export type TextFieldFieldProps = TextInputProps & {
  label: string
  help?: string
  /** What is wrong and how to fix it. It replaces `help` and is announced when it shows up. */
  error?: string
}

/** Label, input and the line under it, already tied together for the screen reader. */
const TextFieldField: FC<TextFieldFieldProps> = ({ label, help, error, editable = true, style, ...rest }) => {
  const { colors, fonts, radius, space, target, text } = useTheme()
  const [focused, setFocused] = useState(false)
  const note = error ?? help

  return (
    <View style={{ gap: space[2], opacity: editable ? 1 : 0.55 }}>
      <Text weight="medium">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={note}
        placeholderTextColor={colors['content-subtle']}
        {...rest}
        editable={editable}
        onFocus={(event) => {
          setFocused(true)
          rest.onFocus?.(event)
        }}
        onBlur={(event) => {
          setFocused(false)
          rest.onBlur?.(event)
        }}
        style={[
          {
            minHeight: target.app,
            paddingHorizontal: space[4],
            paddingVertical: space[3],
            borderWidth: 1,
            borderRadius: radius.md,
            borderColor: error ? colors.danger : focused ? colors.focus : colors['border-strong'],
            backgroundColor: colors.surface,
            color: colors.content,
            fontFamily: fonts.regular,
            fontSize: text.base[0],
          },
          style,
        ]}
      />
      {note ? (
        <Text
          size="xs"
          tone={error ? 'danger' : 'content-muted'}
          accessibilityLiveRegion={error ? 'assertive' : 'none'}
          role={error ? 'alert' : undefined}
        >
          {note}
        </Text>
      ) : null}
    </View>
  )
}

export const TextField = { Field: TextFieldField }
