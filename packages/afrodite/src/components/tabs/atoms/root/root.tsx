'use client'

import { type FC, type HTMLAttributes, useId, useMemo, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { type TabsAppearance, TabsContext } from '../../hooks/context.tabs.hook.tsx'
import { tags } from '../../props.ts'

export type TabsRootProps = HTMLAttributes<HTMLDivElement> & {
  /** Selected tab. Omit it and pass `defaultValue` to let the component keep the state. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** `underline` is the main bar of a page; `pill` is the lighter bar inside it. */
  appearance?: TabsAppearance
}

export const TabsRoot: FC<TabsRootProps> = ({
  children,
  className,
  value,
  defaultValue = '',
  onValueChange,
  appearance = 'underline',
  ...rest
}) => {
  const [inner, setInner] = useState(defaultValue)
  const id = useId()
  const current = value ?? inner

  const context = useMemo(
    () => ({
      id,
      value: current,
      appearance,
      onValueChange: (next: string) => {
        if (value === undefined) setInner(next)
        onValueChange?.(next)
      },
    }),
    [id, current, appearance, value, onValueChange],
  )

  return (
    <TabsContext value={context}>
      <div {...rest} data-tag={tags.root} className={cn('min-w-0', className)}>
        {children}
      </div>
    </TabsContext>
  )
}
