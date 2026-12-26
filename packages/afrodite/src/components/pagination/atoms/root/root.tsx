import type { FC, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { ChevronLeft, ChevronRight, Ellipsis } from '../../../icon/index.tsx'
import { buildPageSequence } from '../../pagination.sequence.ts'
import { tags } from '../../props.ts'

export type PaginationLabels = {
  /** Accessible name of the bar. */
  navigation: string
  previous: string
  next: string
  /** `{page}` becomes the number. */
  page: string
}

export type PaginationRootProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  page: number
  /** Number of pages. */
  total: number
  onPageChange: (page: number) => void
  labels: PaginationLabels
  /** Shown at the left: the row count, for example. */
  children?: ReactNode
}

const step =
  'inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-content-muted transition-colors duration-(--duration-fast) hover:bg-surface-hover hover:text-content disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface disabled:hover:text-content-muted'

/** Controlled: it draws the ruler and reports the page. Who fetches is who uses it. */
export const PaginationRoot: FC<PaginationRootProps> = ({
  children,
  className,
  page,
  total,
  onPageChange,
  labels,
  ...rest
}) => (
  <nav
    {...rest}
    aria-label={labels.navigation}
    data-tag={tags.root}
    className={cn('flex flex-wrap items-center justify-between gap-3 text-content-muted text-sm', className)}
  >
    <div role="status">{children}</div>
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label={labels.previous}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        data-tag={tags.step}
        className={step}
      >
        <ChevronLeft className="size-4.5" />
      </button>
      {buildPageSequence(page, total).map((entry) =>
        entry === 'ellipsis' ? (
          <Ellipsis key={entry} className="mx-1.5 size-4 text-content-subtle" />
        ) : (
          <button
            key={entry}
            type="button"
            aria-label={labels.page.replace('{page}', String(entry))}
            aria-current={entry === page ? 'page' : undefined}
            onClick={() => entry !== page && onPageChange(entry)}
            data-tag={tags.page}
            className="h-9 min-w-9 cursor-pointer rounded-lg px-2 font-medium text-content-muted tabular-nums transition-colors duration-(--duration-fast) hover:bg-surface-hover hover:text-content aria-[current=page]:cursor-default aria-[current=page]:bg-accent-subtle aria-[current=page]:font-semibold aria-[current=page]:text-accent-subtle-content"
          >
            {entry}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label={labels.next}
        disabled={page >= total}
        onClick={() => onPageChange(page + 1)}
        data-tag={tags.step}
        className={step}
      >
        <ChevronRight className="size-4.5" />
      </button>
    </div>
  </nav>
)
