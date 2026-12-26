import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'
import { DRAWINGS, type NoticeIllustrationName } from './drawings.tsx'

export type NoticeCardIllustrationProps = HTMLAttributes<HTMLSpanElement> & { name: NoticeIllustrationName }

/**
 * O desenho no canto inferior direito, pousado na borda de baixo (o `-mb-5` desfaz o `py-5` do `Root`).
 * Fica fora da árvore de acessibilidade e some quando o cartão é estreito (< 24rem).
 */
export const NoticeCardIllustration: FC<NoticeCardIllustrationProps> = ({ name, className, ...rest }) => {
  const Drawing = DRAWINGS[name]
  return (
    <span
      {...rest}
      aria-hidden
      data-tag={tags.illustration}
      className={cn('-mb-5 pointer-events-none hidden w-28 shrink-0 self-end @sm:block @lg:w-32', className)}
    >
      <svg
        viewBox="0 0 128 100"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className="block h-auto w-full"
      >
        <Drawing />
      </svg>
    </span>
  )
}
