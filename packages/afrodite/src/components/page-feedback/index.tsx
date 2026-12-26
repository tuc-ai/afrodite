import { PageFeedbackActions } from './atoms/actions/actions.tsx'
import { PageFeedbackBody } from './atoms/body/body.tsx'
import { PageFeedbackContent } from './atoms/content/content.tsx'
import { PageFeedbackDescription } from './atoms/description/description.tsx'
import { PageFeedbackEyebrow } from './atoms/eyebrow/eyebrow.tsx'
import { PageFeedbackFigure } from './atoms/figure/figure.tsx'
import { PageFeedbackHeader } from './atoms/header/header.tsx'
import { PageFeedbackIllustration } from './atoms/illustration/illustration.tsx'
import { PageFeedbackRoot } from './atoms/root/root.tsx'
import { PageFeedbackSection } from './atoms/section/section.tsx'
import { PageFeedbackTitle } from './atoms/title/title.tsx'

export const PageFeedback = {
  Root: PageFeedbackRoot,
  Header: PageFeedbackHeader,
  Body: PageFeedbackBody,
  Figure: PageFeedbackFigure,
  Illustration: PageFeedbackIllustration,
  Content: PageFeedbackContent,
  Eyebrow: PageFeedbackEyebrow,
  Title: PageFeedbackTitle,
  Description: PageFeedbackDescription,
  Actions: PageFeedbackActions,
  Section: PageFeedbackSection,
}

export type { PageFeedbackVariant } from './atoms/eyebrow/eyebrow.tsx'
