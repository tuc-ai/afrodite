import type { CSSProperties, FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { CloudOff, type IconComponent, LockKeyhole } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'
import type { StateNoticeReason, StateNoticeTone } from '../root/root.tsx'

const REASON_ICON: Record<StateNoticeReason, IconComponent> = {
  error: CloudOff,
  forbidden: LockKeyhole,
}

const GhostCard: FC<{ className?: string; delay: number; front?: StateNoticeTone }> = ({
  className,
  delay,
  front,
}) => {
  const title = cn('h-2.5 rounded-full', front ? 'bg-border-strong/50' : 'bg-border')
  const Icon = front && front !== 'empty' ? REASON_ICON[front] : null

  return (
    <div
      style={{ '--delay': `${delay}ms` } as CSSProperties}
      className={cn(
        'absolute inset-x-0 bottom-2 mx-auto h-40 w-60 origin-bottom',
        'motion-safe:animate-wiggle motion-safe:[animation-delay:calc(var(--delay)_+_var(--duration-slow))]',
        className,
      )}
    >
      <div
        className={cn(
          'relative flex h-full flex-col gap-2.5 p-4',
          'motion-safe:animate-rise motion-safe:[animation-delay:var(--delay)]',
          front ? 'card' : 'rounded-lg border border-border bg-surface-sunken',
        )}
      >
        <div className="mb-1 flex items-center justify-between">
          {/* The front pill carries the one touch of color: a solid subtle fill. */}
          <span
            className={cn(
              'h-4 w-14 rounded-sm',
              front ? (Icon ? 'bg-warning-subtle' : 'bg-accent-subtle') : 'bg-border',
            )}
          />
          <span className="h-2 w-10 rounded-full bg-border" />
        </div>
        <span className={cn(title, 'w-full')} />
        <span className={cn(title, 'w-3/5')} />
        <span className="mt-auto h-2 w-2/5 rounded-full bg-border" />
        {Icon ? (
          <span className="-top-4 -right-4 absolute flex size-13 items-center justify-center rounded-full bg-warning-subtle text-warning ring-(--surface-card) ring-4">
            <Icon className="size-7" aria-hidden />
          </span>
        ) : null}
      </div>
    </div>
  )
}

export type StateNoticeIllustrationProps = HTMLAttributes<HTMLDivElement> & { tone: StateNoticeTone }

/**
 * Three cards fanned out, the front one in focus: what this place will hold. Decorative. The same
 * drawing in every state; error and forbidden trade the accent pill for a warning one and add a badge
 * (warning, never `danger`: a missing block is absent context, not a failed operation). It is drawn at
 * one size and `zoom` (which also scales its layout box) takes the `--fan` of the `Root`.
 */
export const StateNoticeIllustration: FC<StateNoticeIllustrationProps> = ({ className, tone, ...rest }) => (
  <div
    {...rest}
    aria-hidden
    data-tag={tags.illustration}
    className={cn('relative h-52 w-88 shrink-0 [zoom:var(--fan)]', className)}
  >
    <GhostCard delay={0} className="-translate-x-8 -translate-y-4 -rotate-9 opacity-75" />
    <GhostCard delay={60} className="-translate-y-4 translate-x-8 rotate-7 opacity-90" />
    <GhostCard delay={120} front={tone} />
  </div>
)
