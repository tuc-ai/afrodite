import { cva } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { CloudOff, FileQuestion, type IconComponent, KeyRound, ShieldX } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'
import type { PageFeedbackVariant } from '../eyebrow/eyebrow.tsx'

const variants = cva('relative mx-auto w-full max-w-xl', {
  variants: {
    variant: {
      'not-found': 'text-accent',
      forbidden: 'text-warning',
      unauthorized: 'text-info',
      unavailable: 'text-warning',
      custom: '',
    },
  },
})

const iconByVariant: Record<PageFeedbackVariant, IconComponent> = {
  'not-found': FileQuestion,
  forbidden: ShieldX,
  unauthorized: KeyRound,
  unavailable: CloudOff,
}

export type PageFeedbackIllustrationProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** O código HTTP no selo (`404`, `403`, `401`). Sem `code`, sem selo numérico. */
  code?: string
  /** Tipo de falha: escolhe o tom, o ícone e o formato do selo. */
  variant: PageFeedbackVariant
  /** `false` drops the outer card so the drawing sits on the page surface (centered 404). */
  framed?: boolean
}

/** Desenho decorativo (`aria-hidden`) da falha, com selo flutuante do ícone e do código. */
export const PageFeedbackIllustration: FC<PageFeedbackIllustrationProps> = ({
  className,
  variant,
  code,
  framed = true,
  ...rest
}) => {
  const Icon = iconByVariant[variant]
  const isNotFound = variant === 'not-found'

  return (
    <div
      {...rest}
      aria-hidden="true"
      data-tag={tags.illustration}
      className={cn(variants({ variant }), className)}
    >
      <svg viewBox="0 0 520 360" className="h-auto w-full" aria-hidden="true">
        {framed ? (
          <rect x="1" y="1" width="518" height="358" rx="27" className="fill-surface-raised stroke-border" />
        ) : null}
        <path
          d="M76 286c28-67 66-118 132-147 73-32 157-24 220 19 34 23 29 73-8 91-35 17-77 3-110 24-37 24-56 64-108 58-62-7-151 17-126-45Z"
          className="animate-feedback-drift fill-current"
          opacity="0.1"
        />
        <g className="animate-feedback-drift [animation-delay:-3.4s]">
          <rect x="78" y="132" width="24" height="24" rx="7" className="fill-accent" opacity="0.18" />
          <rect x="420" y="236" width="20" height="20" rx="6" className="fill-success" opacity="0.2" />
          <rect x="397" y="54" width="16" height="16" rx="5" className="fill-warning" opacity="0.22" />
        </g>
        <rect x="110" y="70" width="300" height="220" rx="20" className="fill-surface stroke-border" />
        <path d="M110 118h300" className="stroke-border" />
        <circle cx="140" cy="94" r="7" className="animate-feedback-dot fill-danger" opacity="0.7" />
        <circle
          cx="164"
          cy="94"
          r="7"
          className="animate-feedback-dot fill-warning [animation-delay:-0.9s]"
          opacity="0.7"
        />
        <circle
          cx="188"
          cy="94"
          r="7"
          className="animate-feedback-dot fill-success [animation-delay:-1.8s]"
          opacity="0.7"
        />
        <path
          d="M154 254h62l22-24h48l22 24h58"
          className="stroke-border-strong"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="8"
        />
        <path
          d="M145 144h96"
          className="animate-feedback-shimmer stroke-content-muted"
          strokeLinecap="round"
          strokeWidth="10"
        />
        <path
          d="M145 168h62"
          className="animate-feedback-shimmer stroke-content-muted [animation-delay:-1s]"
          strokeLinecap="round"
          strokeWidth="10"
        />
        <path
          d="M313 144h52"
          className="animate-feedback-shimmer stroke-content-muted [animation-delay:-2s]"
          strokeLinecap="round"
          strokeWidth="10"
        />
        <circle
          cx="270"
          cy="198"
          r="60"
          className="animate-feedback-pulse fill-current [animation-delay:-1.2s]"
          opacity="0.12"
        />
        <circle
          cx="270"
          cy="198"
          r="52"
          className="animate-feedback-ring fill-none stroke-current"
          opacity="0.35"
          strokeWidth="2"
        />
        <path
          d="M94 318h332"
          className="animate-feedback-shimmer stroke-border [animation-delay:-0.7s]"
          strokeLinecap="round"
          strokeWidth="12"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pt-9">
        <span
          className={cn(
            'relative animate-feedback-float flex items-center justify-center border border-current bg-surface shadow-(--shadow-card)',
            isNotFound ? 'h-28 w-24 rounded-lg' : 'size-24 rounded-full',
          )}
        >
          <Icon className={isNotFound ? 'size-12' : 'size-11'} strokeWidth={1.7} />
          {isNotFound && code ? (
            <span className="absolute -top-3 -right-3 rounded-full border border-accent bg-surface px-2.5 py-1 font-semibold text-accent text-xs tabular-nums shadow-(--shadow-card)">
              {code}
            </span>
          ) : null}
        </span>
      </div>

      {!isNotFound && code ? (
        <span className="absolute top-[22%] right-[19%] animate-feedback-float font-semibold text-content-subtle text-sm tabular-nums [animation-delay:-1.6s]">
          {code}
        </span>
      ) : null}
    </div>
  )
}
