import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { Button, type ButtonRootProps } from '../../../button/index.tsx'

export type ToastActionProps = Omit<ButtonRootProps, 'asChild' | 'appearance' | 'size' | 'type'>

export const ToastAction: FC<ToastActionProps> = ({ className, palette = 'brand', ...rest }) => (
  <Button.Root
    {...rest}
    appearance="link"
    palette={palette}
    size="sm"
    className={cn('mt-2 self-start font-semibold text-sm', className)}
  />
)
