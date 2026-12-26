'use client'

import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { Eye, EyeOff } from '../../../icon/index.tsx'
import { IconButton } from '../../../icon-button/index.tsx'
import { useDisclosurePanel } from '../../hooks/context.disclosure-panel.hook.tsx'

export type DisclosurePanelToggleProps = { showLabel: string; hideLabel: string }

export const DisclosurePanelToggle: FC<DisclosurePanelToggleProps> = ({ showLabel, hideLabel }) => {
  const { expanded, panelId, toggle } = useDisclosurePanel()
  const label = expanded ? hideLabel : showLabel

  return (
    <IconButton.Expanding
      label={label}
      aria-controls={panelId}
      aria-expanded={expanded}
      onClick={toggle}
      className={cn(
        !expanded && 'border-accent bg-accent-subtle text-accent-subtle-content hover:bg-accent-subtle',
      )}
      icon={
        <span className="relative size-4.5">
          <EyeOff
            className={cn(
              'absolute inset-0 size-4.5 transition-[opacity,scale,rotate] duration-(--duration-base) ease-out',
              expanded ? 'scale-100 rotate-0 opacity-100' : 'scale-75 -rotate-90 opacity-0',
            )}
          />
          <Eye
            className={cn(
              'absolute inset-0 size-4.5 transition-[opacity,scale,rotate] duration-(--duration-base) ease-out',
              expanded ? 'scale-75 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100',
            )}
          />
        </span>
      }
    />
  )
}
