import type { FC, ReactNode } from 'react'
import { Info } from '../../../icon/index.tsx'
import { Tooltip } from '../../../tooltip/index.tsx'
import { tags } from '../../props.ts'

export type TextFieldHelpProps = {
  /** The hint's id: the field's `aria-describedby` keeps pointing at it. */
  id: string
  label: string
  children: ReactNode
}

/**
 * The hint as an info button in the label row instead of text under the control (the
 * compact `horizontal` rows). The tooltip shows it on hover or focus; a visually hidden
 * copy keeps the `id`, so the control is still described by it without opening anything.
 */
export const TextFieldHelp: FC<TextFieldHelpProps> = ({ id, label, children }) => (
  <>
    <Tooltip.Root content={children}>
      <button
        type="button"
        aria-label={label}
        data-tag={tags.help}
        className="inline-flex size-5 shrink-0 cursor-help items-center justify-center self-center rounded-sm text-content-muted transition-colors duration-(--duration-fast) hover:text-content"
      >
        <Info className="size-3.5" aria-hidden="true" />
      </button>
    </Tooltip.Root>
    <span id={id} className="sr-only">
      {children}
    </span>
  </>
)
