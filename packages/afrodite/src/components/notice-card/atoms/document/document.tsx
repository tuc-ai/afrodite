import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'
import { AMBER, BRAND, GLYPH, INK, MUTED, PAPER, PAPER_SHADE } from '../illustration/drawings.tsx'

export type NoticeCardDocumentProps = HTMLAttributes<HTMLSpanElement> & {
  /** `pending`: selo âmbar com seta (falta reenviar); `done`: selo da marca com check. */
  state: 'pending' | 'done'
}

/**
 * A folha de canto dobrado dos desenhos do `NoticeCard`, em miniatura, com um selo de estado — o ícone
 * de cada linha de uma checklist de documentos. Decorativo: a linha diz o estado em texto.
 */
export const NoticeCardDocument: FC<NoticeCardDocumentProps> = ({ state, className, ...rest }) => (
  <span {...rest} aria-hidden data-tag={tags.document} className={cn('block w-7 shrink-0', className)}>
    <svg
      viewBox="0 0 30 32"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="block h-auto w-full"
    >
      <path
        d="M3 5 a3 3 0 0 1 3 -3 H15 L21 8 V25 a3 3 0 0 1 -3 3 H6 a3 3 0 0 1 -3 -3 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="1.5"
      />
      <path d="M15 2 V6 a2 2 0 0 0 2 2 H21" fill={PAPER_SHADE} stroke={INK} strokeWidth="1.5" />
      <rect x="7" y="12" width="10" height="2" rx="1" fill={MUTED} />
      <rect x="7" y="16.5" width="6" height="2" rx="1" fill={MUTED} />
      <rect x="7" y="21" width="8" height="2" rx="1" fill={MUTED} />
      <circle
        cx="22"
        cy="24"
        r="6.5"
        fill={state === 'done' ? BRAND : AMBER}
        stroke={INK}
        strokeWidth="1.5"
      />
      {state === 'done' ? (
        <path d="M19 24 L21.3 26.3 L25.2 21.9" stroke={GLYPH} strokeWidth="1.8" />
      ) : (
        <path d="M22 27.4 V20.8 M19.2 23.4 L22 20.6 L24.8 23.4" stroke={INK} strokeWidth="1.6" />
      )}
    </svg>
  </span>
)
