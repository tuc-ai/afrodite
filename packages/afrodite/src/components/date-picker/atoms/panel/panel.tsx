'use client'

import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { Popover, type PopoverAnchoredProps } from '../../../popover/index.tsx'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'

export type DatePickerPanelProps = Omit<PopoverAnchoredProps, 'open' | 'anchorRef' | 'onDismiss'>

/** Painel flutuante ancorado ao `Root`; abre/fecha pelo contexto. A tag é a do popover. */
export const DatePickerPanel: FC<DatePickerPanelProps> = ({ children, className, ...rest }) => {
  const { open, anchorRef, close } = useDatePicker()

  return (
    <Popover.Anchored
      {...rest}
      open={open}
      anchorRef={anchorRef}
      onDismiss={close}
      className={cn('p-4', className)}
    >
      {children}
    </Popover.Anchored>
  )
}
