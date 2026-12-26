import type { FC, ReactNode } from 'react'
import { PageFeedbackActions } from '../actions/actions.tsx'
import { PageFeedbackBody } from '../body/body.tsx'
import { PageFeedbackContent } from '../content/content.tsx'
import { PageFeedbackDescription } from '../description/description.tsx'
import { PageFeedbackEyebrow, type PageFeedbackVariant } from '../eyebrow/eyebrow.tsx'
import { PageFeedbackFigure } from '../figure/figure.tsx'
import { PageFeedbackIllustration } from '../illustration/illustration.tsx'
import { PageFeedbackTitle } from '../title/title.tsx'

export type PageFeedbackSectionProps = {
  variant: PageFeedbackVariant
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  /** Código no selo da ilustração; sem ele, sem selo numérico. */
  code?: string
  className?: string
}

export const PageFeedbackSection: FC<PageFeedbackSectionProps> = ({
  variant,
  eyebrow,
  title,
  description,
  action,
  code,
  className,
}) => (
  <PageFeedbackBody
    variant="section"
    role={variant === 'unavailable' ? 'alert' : undefined}
    className={className}
  >
    <PageFeedbackFigure>
      <PageFeedbackIllustration variant={variant} code={code} className="max-w-sm" />
    </PageFeedbackFigure>
    <PageFeedbackContent>
      {eyebrow ? <PageFeedbackEyebrow variant={variant}>{eyebrow}</PageFeedbackEyebrow> : null}
      <PageFeedbackTitle as="h2" className="mt-3 text-2xl first:mt-0 sm:text-3xl">
        {title}
      </PageFeedbackTitle>
      {description ? <PageFeedbackDescription className="mt-3">{description}</PageFeedbackDescription> : null}
      {action ? <PageFeedbackActions className="mt-6">{action}</PageFeedbackActions> : null}
    </PageFeedbackContent>
  </PageFeedbackBody>
)
