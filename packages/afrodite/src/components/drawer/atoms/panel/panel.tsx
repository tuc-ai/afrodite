'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useDrawer } from '../../hooks/context.drawer.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        // `overlay` elevation: in the dark theme the surface rises instead of the shadow.
        // `modal` shadow because the panel sits on the scrim and has to lift off it.
        // `clip`, not `hidden`: the corners cut header and footer, and focus can never scroll the panel itself.
        'absolute inset-0 ml-auto flex flex-col overflow-clip bg-(--surface-overlay) shadow-(--shadow-modal) outline-none',
        'transition-[translate] duration-(--duration-slow) ease-out motion-reduce:transition-none',
        // Phone: the whole screen, with the content off the notch and the home bar.
        'pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]',
        // From `sm` it floats. The gap is on the left too, so no `max-w` can push it past the window.
        '[--drawer-gap:0px] sm:[--drawer-gap:--spacing(4)] lg:[--drawer-gap:--spacing(10)]',
        // A short window (a small laptop) needs the height for the content.
        'lg:[@media(max-height:45rem)]:[--drawer-gap:--spacing(6)]',
        'sm:inset-(--drawer-gap) sm:rounded-2xl sm:border sm:border-border sm:p-0',
        'sm:top-[max(var(--drawer-gap),env(safe-area-inset-top))] sm:right-[max(var(--drawer-gap),env(safe-area-inset-right))]',
        'sm:bottom-[max(var(--drawer-gap),env(safe-area-inset-bottom))]',
        'sm:max-w-120 lg:max-w-180',
      ],
      custom: '',
    },
    open: {
      true: 'translate-x-0',
      false: 'translate-x-full',
    },
  },
  compoundVariants: [
    {
      variant: 'standard',
      open: false,
      // Past the gap, and hidden once it is out, so neither the edge nor the shadow stays on the page. Only the way out
      // animates `visibility`: on the way in the panel must be visible at once to take the focus.
      className:
        'invisible translate-x-[calc(100%+var(--drawer-gap)+--spacing(12))] transition-[translate,visibility]',
    },
  ],
  defaultVariants: { variant: 'standard' },
})

export type DrawerPanelProps = HTMLAttributes<HTMLDivElement> & Omit<VariantProps<typeof variants>, 'open'>

/** O diálogo em si: nomeado pelo `Drawer.Title` (`aria-labelledby`), focado ao abrir. */
export const DrawerPanel: FC<DrawerPanelProps> = ({ children, className, variant, ...rest }) => {
  const { open, titleId, panelRef } = useDrawer()

  return (
    <div
      {...rest}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      data-tag={tags.panel}
      className={cn(variants({ variant, open }), className)}
    >
      {children}
    </div>
  )
}
