import { cva } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { CircleAlert, CircleCheck, type IconComponent, Info, TriangleAlert } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'
import type { ToastTone } from '../root/root.tsx'

const toastIconVariants = cva('relative size-16 shrink-0 rounded-xl motion-safe:animate-toast-pop', {
  variants: {
    tone: {
      success: 'bg-success-subtle text-success',
      danger: 'bg-danger-subtle text-danger',
      warning: 'bg-warning-subtle text-warning',
      info: 'bg-info-subtle text-info',
    },
  },
  defaultVariants: { tone: 'info' },
})

const BADGE: Record<ToastTone, string> = {
  success: 'bg-success ring-success-subtle',
  danger: 'bg-danger ring-danger-subtle',
  warning: 'bg-warning ring-warning-subtle',
  info: 'bg-info ring-info-subtle',
}

const ICON_BY_TONE: Record<ToastTone, IconComponent> = {
  success: CircleCheck,
  danger: CircleAlert,
  warning: TriangleAlert,
  info: Info,
}

/** 4-point sparkle centered on (x, y) with radius r. */
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`

export type ToastIconProps = HTMLAttributes<HTMLSpanElement> & { tone?: ToastTone }

/**
 * Decorative 64px spot illustration on a tone tile (the sheet is `illustration-sheet`: paper in light, darker than the tile in dark): a document sheet with a wrench and a gear on its
 * corner, two sparkles, and a solid badge with the tone glyph. On enter the tile settles and the badge pulses
 * once; the sparkles stay still and nothing loops. All motion sits behind `motion-safe:`.
 */
export const ToastIcon: FC<ToastIconProps> = ({ className, tone = 'info', ...rest }) => {
  const Icon = ICON_BY_TONE[tone]

  return (
    <span
      {...rest}
      aria-hidden="true"
      data-tag={tags.icon}
      className={cn(toastIconVariants({ tone }), className)}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full" aria-hidden="true">
        <path
          d="M10 7.5h12l5 5V37a1.5 1.5 0 0 1-1.5 1.5h-15.5A1.5 1.5 0 0 1 8.5 37V9A1.5 1.5 0 0 1 10 7.5Z"
          className="fill-illustration-sheet stroke-current"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M22 7.5v5h5"
          className="fill-none stroke-current"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <g className="stroke-current" strokeWidth="1.5" strokeLinecap="round" opacity="0.4">
          <path d="M12.5 17h9" />
          <path d="M12.5 21.5h11" />
          <path d="M12.5 26h6" />
        </g>

        <g className="stroke-current" strokeLinecap="round">
          <path d="M23 41l12.5-12.5" strokeWidth="2.5" />
          <circle cx="37.5" cy="26.5" r="3" className="fill-illustration-sheet" strokeWidth="1.5" />
          <path d="M37.5 26.5l2.5-2.5" className="stroke-illustration-sheet" strokeWidth="2" />
        </g>
        <circle
          cx="30"
          cy="33"
          r="6"
          className="fill-none stroke-current"
          strokeWidth="2.5"
          strokeDasharray="2.36 2.35"
        />
        <circle
          cx="30"
          cy="33"
          r="4.5"
          className="fill-illustration-sheet stroke-current"
          strokeWidth="1.25"
        />
        <circle cx="30" cy="33" r="1.5" className="fill-current" />

        <g className="fill-current">
          <path d={sparkle(4.5, 42, 2.5)} />
          <path d={sparkle(43, 42, 2)} fillOpacity="0.7" />
        </g>
        <circle
          cx="38"
          cy="10"
          r="7"
          opacity="0"
          className="fill-none stroke-current motion-safe:animate-toast-pulse"
          strokeWidth="1.25"
        />
      </svg>

      <span
        className={cn(
          'absolute top-0 right-0 flex size-6 items-center justify-center rounded-full text-content-onintent ring-2',
          BADGE[tone],
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
      </span>
    </span>
  )
}
