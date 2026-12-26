import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva(
  '@container relative flex gap-4 overflow-hidden rounded-xl border-2 border-dotted py-5 pr-4 pl-6',
  {
    variants: {
      tone: {
        warning: 'border-warning/45 bg-warning-subtle/45 [--notice-title:var(--warning-subtle-content)]',
        danger: 'border-danger/40 bg-danger-subtle/45 [--notice-title:var(--danger-subtle-content)]',
        info: 'border-info/40 bg-info-subtle/45 [--notice-title:var(--info-subtle-content)]',
        success: 'border-success/40 bg-success-subtle/45 [--notice-title:var(--success-subtle-content)]',
        neutral: 'border-border-strong bg-surface-sunken/60 [--notice-title:var(--content)]',
      },
    },
    defaultVariants: { tone: 'warning' },
  },
)

export type NoticeCardTone = NonNullable<VariantProps<typeof variants>['tone']>

export type NoticeCardRootProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * Aviso com desenho: orientação (o que fazer agora), bloqueio, desfecho ou falha de leitura. Sem papel
 * ARIA próprio — quem anuncia uma mudança ao vivo passa `role="status"`/`"alert"`.
 */
export const NoticeCardRoot: FC<NoticeCardRootProps> = ({ children, className, tone, ...rest }) => (
  <div
    {...rest}
    data-tag={tags.root}
    data-tone={tone ?? 'warning'}
    className={cn(variants({ tone }), className)}
  >
    {children}
  </div>
)
