import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { MOTION } from '../../../../motion.ts'
import { tags } from '../../props.ts'

export const TOAST_EXIT_MS = MOTION.fast

export type ToastTone = 'success' | 'danger' | 'warning' | 'info'

export const toastVariants = cva(
  [
    'group/toast pointer-events-auto relative flex w-full items-start gap-4 overflow-hidden py-4 pr-3 pl-5 text-content text-sm',
    // Same stack as the `overlay` utility, spelled with tokens: zero `dark:` at the call site.
    'rounded-xl border border-border bg-(--surface-overlay) shadow-(--shadow-overlay)',
    'animate-toast-in data-[state=closed]:pointer-events-none data-[state=closed]:animate-toast-out',
    // Tonal edge, clipped by the rounded box. With `duration` it is the dismiss countdown: anchored at the
    // bottom, the top recedes; it freezes with the timer through `data-paused`.
    'before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:origin-bottom',
    'data-[countdown=true]:motion-safe:before:animate-toast-countdown data-[paused=true]:before:[animation-play-state:paused]!',
  ],
  {
    variants: {
      tone: {
        success: 'before:bg-success',
        danger: 'before:bg-danger',
        warning: 'before:bg-warning',
        info: 'before:bg-info',
      },
      density: {
        comfortable: '',
        compact: 'gap-3 py-3 pr-2 pl-4',
      },
    },
    defaultVariants: { density: 'comfortable', tone: 'info' },
  },
)

export type ToastRootProps = HTMLAttributes<HTMLDivElement> &
  Omit<VariantProps<typeof toastVariants>, 'tone'> & {
    /** Paints the accent edge and picks the live-region urgency; `Toast.Icon` carries the illustration. */
    tone?: ToastTone
    /** `closed` plays the exit; the owner removes the node after it. */
    state?: 'open' | 'closed'
    /** Auto-dismiss length in ms: turns the edge into a countdown that drains over it. Omit for a static edge. */
    duration?: number
    /** Freezes the countdown; the owner pauses its own timer with the same flag. */
    paused?: boolean
  }

/**
 * Cada toast é a sua PRÓPRIA região viva: `alert`/`assertive` interrompe a
 * leitura para o que dá errado; `status`/`polite` espera a vez para o resto.
 * Uma região única no viewport anunciaria tudo com a mesma urgência.
 */
export const ToastRoot: FC<ToastRootProps> = ({
  children,
  className,
  tone = 'info',
  density,
  state = 'open',
  duration,
  paused = false,
  style,
  ...rest
}) => {
  const isAssertive = tone === 'danger'

  return (
    <div
      {...rest}
      role={isAssertive ? 'alert' : 'status'}
      aria-live={isAssertive ? 'assertive' : 'polite'}
      aria-atomic="true"
      data-state={state}
      data-countdown={duration !== undefined}
      data-paused={paused}
      data-tag={tags.root}
      style={
        duration === undefined ? style : ({ ...style, '--toast-duration': `${duration}ms` } as CSSProperties)
      }
      className={cn(toastVariants({ density, tone }), className)}
    >
      {children}
    </div>
  )
}
