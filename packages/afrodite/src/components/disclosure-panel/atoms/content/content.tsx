'use client'

import { cva } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useDisclosurePanel } from '../../hooks/context.disclosure-panel.hook.tsx'
import { tags } from '../../props.ts'

// Height has no transform equivalent here, so the rows animate (layout on each frame): short, and closing
// one step faster than opening. The clip below keeps the content from wrapping or spilling mid-way.
const variants = cva('grid transition-[grid-template-rows,opacity] ease-out', {
  variants: {
    expanded: {
      true: 'grid-rows-[1fr] opacity-100 duration-(--duration-base)',
      false: 'grid-rows-[0fr] opacity-0 duration-(--duration-fast)',
    },
  },
  defaultVariants: { expanded: true },
})

const innerVariants = cva('transition-[translate] ease-out', {
  variants: {
    expanded: {
      true: 'translate-y-0 duration-(--duration-base)',
      false: '-translate-y-2 duration-(--duration-fast)',
    },
  },
  defaultVariants: { expanded: true },
})

export type DisclosurePanelContentProps = HTMLAttributes<HTMLDivElement>

/**
 * Região recolhível. A geometria e o fade são controlados por CSS; `inert`
 * impede foco e interação enquanto o conteúdo está visualmente oculto.
 */
export const DisclosurePanelContent: FC<DisclosurePanelContentProps> = ({ children, className, ...rest }) => {
  const { expanded, panelId } = useDisclosurePanel()

  return (
    <div
      {...rest}
      id={panelId}
      data-state={expanded ? 'open' : 'closed'}
      aria-hidden={!expanded}
      inert={!expanded ? true : undefined}
      data-tag={tags.content}
      className={cn(variants({ expanded }), className)}
    >
      <div className="min-h-0 overflow-hidden">
        <div className={innerVariants({ expanded })}>{children}</div>
      </div>
    </div>
  )
}
