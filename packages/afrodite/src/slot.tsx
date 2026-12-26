import { cloneElement, type FC, isValidElement, type ReactElement, type ReactNode } from 'react'
import { cn } from './cn.ts'

export const Slot: FC<{ children?: ReactNode; className?: string } & Record<string, unknown>> = ({
  children,
  className,
  ...props
}) => {
  if (!isValidElement(children)) return null

  const child = children as ReactElement<{ className?: string }>

  return cloneElement(child, {
    ...props,
    ...child.props,
    className: cn(className, child.props.className),
  })
}
