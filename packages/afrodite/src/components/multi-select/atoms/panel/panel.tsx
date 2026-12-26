'use client'

import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { Popover, type PopoverAnchoredProps } from '../../../popover/index.tsx'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'

export type MultiSelectPanelProps = Omit<PopoverAnchoredProps, 'open' | 'anchorRef' | 'onDismiss'>

/**
 * Painel (`role="dialog"` com o `label` do `Root`) na largura do gatilho.
 * A tag é a do popover.
 */
export const MultiSelectPanel: FC<MultiSelectPanelProps> = ({
  children,
  className,
  label,
  style,
  ...rest
}) => {
  const { open, anchorRef, close, label: rootLabel, panelWidth } = useMultiSelect()

  return (
    <Popover.Anchored
      {...rest}
      open={open}
      anchorRef={anchorRef}
      onDismiss={close}
      label={label ?? rootLabel}
      style={{ width: panelWidth, ...style }}
      // The panel does NOT scroll: it is a flex column that shrinks to the free space, and only the
      // list (`min-h-0`) yields. With `overflow-auto` here, the list scrolled inside
      // a panel that also scrolled — two bars.
      className={cn('flex flex-col overflow-hidden rounded-lg border-border-strong p-1', className)}
    >
      {children}
    </Popover.Anchored>
  )
}
