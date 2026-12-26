'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type FC, type HTMLAttributes, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { DisclosurePanelProvider } from '../../hooks/context.disclosure-panel.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-col gap-6',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DisclosurePanelRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'id'> &
  VariantProps<typeof variants> & {
    /** `id` da região (`DisclosurePanel.Content`) e `aria-controls` do gatilho. */
    id: string
    /** Estado inicial (padrão: aberto) — a tela que lembra a escolha passa o que leu do cookie. */
    defaultExpanded?: boolean
    persistCookie?: string
  }

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

const persist = (name: string, expanded: boolean) => {
  const secure = window.location.protocol === 'https:' ? '; secure' : ''
  // biome-ignore lint/suspicious/noDocumentCookie: preferência de UI lida no SSR; a Cookie Store API ainda não cobre todos os navegadores do time
  document.cookie = `${encodeURIComponent(name)}=${expanded ? 'open' : 'closed'}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax${secure}`
}

export const DisclosurePanelRoot: FC<DisclosurePanelRootProps> = ({
  children,
  className,
  variant,
  id,
  defaultExpanded = true,
  persistCookie,
  ...rest
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded)

  const toggle = () => {
    const next = !expanded
    setExpanded(next)
    if (persistCookie) persist(persistCookie, next)
  }

  return (
    <DisclosurePanelProvider value={{ expanded, panelId: id, toggle }}>
      <div {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
        {children}
      </div>
    </DisclosurePanelProvider>
  )
}
