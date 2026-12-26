'use client'

import type { FC } from 'react'
import { useCombobox } from '../../hooks/context.combobox.hook.tsx'
import { tags } from '../../props.ts'

/** The help line below the field, referenced by the field's `aria-describedby`. */
export const ComboboxHint: FC = () => {
  const { hint, hintId } = useCombobox()
  if (!hint) return null
  return (
    <p id={hintId} data-tag={tags.hint} className="text-content-muted text-xs">
      {hint}
    </p>
  )
}
