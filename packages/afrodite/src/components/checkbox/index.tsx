import { CheckboxContent } from './atoms/content/content.tsx'
import { CheckboxDescription } from './atoms/description/description.tsx'
import { CheckboxIndicator } from './atoms/indicator/indicator.tsx'
import { CheckboxLabel } from './atoms/label/label.tsx'
import { CheckboxRoot } from './atoms/root/root.tsx'

export const Checkbox = {
  Root: CheckboxRoot,
  Indicator: CheckboxIndicator,
  Content: CheckboxContent,
  Label: CheckboxLabel,
  Description: CheckboxDescription,
}

export type { CheckboxContentProps } from './atoms/content/content.tsx'
export type { CheckboxDescriptionProps } from './atoms/description/description.tsx'
export type { CheckboxIndicatorProps } from './atoms/indicator/indicator.tsx'
export type { CheckboxLabelProps } from './atoms/label/label.tsx'
export type { CheckboxRootProps } from './atoms/root/root.tsx'
