import type { FC, SVGProps } from 'react'

/** `react-native-svg` on the web is the `<svg>` of the browser. */
const Svg: FC<SVGProps<SVGSVGElement> & { accessible?: boolean }> = ({
  accessible: _accessible,
  ...rest
}) => <svg aria-hidden="true" {...rest} />

export const Path: FC<SVGProps<SVGPathElement>> = (props) => <path {...props} />

export default Svg
