import { heart } from '../../../icons/glyphs/heart.ts'
import { Glyph, type IconComponent } from '../atoms/create/create.tsx'

export const Heart: IconComponent = (props) => <Glyph data={heart} {...props} />
