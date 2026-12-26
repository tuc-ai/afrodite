import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { ShieldAlert } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const alertIconVariants = cva('relative h-20 w-24 shrink-0', {
  variants: {
    tone: {
      danger: 'text-danger',
      success: 'text-success',
    },
  },
  defaultVariants: { tone: 'danger' },
})

export type AlertDialogTone = NonNullable<VariantProps<typeof alertIconVariants>['tone']>

const SEAL: Record<AlertDialogTone, string> = {
  danger: 'border-danger/30 bg-danger-subtle',
  success: 'border-success/30 bg-success-subtle',
}

export type AlertDialogIconProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertIconVariants>

/**
 * Decorative tone scene (PageFeedback family): surface tile, tone blob, floating squares and a ring
 * around the seal. The seal holds the caller glyph (default `ShieldAlert`) and sizes any svg inside it.
 */
export const AlertDialogIcon: FC<AlertDialogIconProps> = ({ children, className, tone, ...rest }) => (
  <div
    {...rest}
    aria-hidden="true"
    data-tag={tags.icon}
    className={cn(alertIconVariants({ tone }), className)}
  >
    <svg viewBox="0 0 96 80" className="absolute inset-0 size-full" aria-hidden="true">
      <rect x="0.5" y="0.5" width="95" height="79" rx="15.5" className="fill-surface-raised stroke-border" />
      <path
        d="M12 56C16 40 28 26 46 22c16-4 34 2 38 16s-10 20-22 20-18 10-32 10-21-4-18-12Z"
        className="animate-feedback-drift fill-current"
        opacity="0.1"
      />
      <g className="animate-feedback-drift fill-current [animation-delay:-3.4s]">
        <rect x="11" y="13" width="7" height="7" rx="2" opacity="0.2" />
        <rect x="78" y="57" width="6" height="6" rx="2" opacity="0.18" />
        <rect x="77" y="12" width="4" height="4" rx="1.5" opacity="0.24" />
      </g>
      <circle
        cx="48"
        cy="40"
        r="24"
        className="animate-feedback-ring fill-none stroke-current"
        opacity="0.35"
        strokeWidth="1.5"
      />
    </svg>

    <span
      className={cn(
        'absolute inset-0 m-auto flex size-10 animate-feedback-float items-center justify-center rounded-full border shadow-(--shadow-card) ring-2 ring-surface-raised [&_svg]:size-5!',
        SEAL[tone ?? 'danger'],
      )}
    >
      {children ?? <ShieldAlert />}
    </span>
  </div>
)
