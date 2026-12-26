import { barcode } from '../../../icons/glyphs/barcode.ts'
import { Glyph, type IconComponent } from '../atoms/create/create.tsx'

export const Barcode: IconComponent = (props) => <Glyph data={barcode} {...props} />
