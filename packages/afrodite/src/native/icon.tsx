import { type FC, use } from 'react'
import Svg, { Path } from 'react-native-svg'
import type { IconData } from '../icons/types.ts'
import { InkContext, useTheme } from './theme.tsx'

export type IconProps = {
  /** From `afrodite/icons/<name>`: only the icons you import go into the app. */
  data: IconData
  size?: number
  /** Default: the ink of the piece around it. */
  color?: string
}

/** Decorative: the text beside it, or the `accessibilityLabel` of the button around it, says what it is. */
export const Icon: FC<IconProps> = ({ data, size = 24, color }) => {
  const { colors } = useTheme()
  const ink = use(InkContext)
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false}>
      <Path d={data.d} fill={color ?? colors[ink]} fillRule="evenodd" />
    </Svg>
  )
}
