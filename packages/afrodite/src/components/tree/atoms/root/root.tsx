'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import {
  type ComponentProps,
  type FC,
  type KeyboardEvent,
  type ReactNode,
  useId,
  useMemo,
  useState,
} from 'react'
import { cn } from '../../../../cn.ts'
import { useTreeNavigation } from '../../hooks/navigation.tree.hook.ts'
import { type TreeNode, tags } from '../../props.ts'
import { TreeItem } from '../item/item.tsx'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'space-y-0.5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TreeRootProps = Omit<ComponentProps<'ul'>, 'children'> &
  VariantProps<typeof variants> & {
    nodes: readonly TreeNode[]
    label: string
    /** Uncontrolled: branches open on the first render. */
    defaultExpanded?: readonly string[]
    /** Controlled: the open branches. */
    expanded?: readonly string[]
    onExpandedChange?: (ids: string[]) => void
    /** The selected node (`aria-selected`, card row, preferred tab stop). `undefined` = no selection semantics. */
    selected?: string | null
    /** Click, Enter or Space on a row, leaf or branch (a branch also toggles). */
    onActivate?: (node: TreeNode) => void
    /** Row action, usually a `Tree.Action`. Shown on row hover and keyboard focus; Shift+Enter fires it. */
    renderAction?: (node: TreeNode) => ReactNode
  }

type Row = {
  node: TreeNode
  hasChildren: boolean
  expanded: boolean
  parent: string | null
}

const visibleRows = (
  nodes: readonly TreeNode[],
  open: ReadonlySet<string>,
  parent: string | null = null,
): Row[] =>
  nodes.flatMap((node) => {
    const hasChildren = (node.children?.length ?? 0) > 0
    const expanded = hasChildren && open.has(node.id)
    const row = { node, hasChildren, expanded, parent }
    return expanded ? [row, ...visibleRows(node.children ?? [], open, node.id)] : [row]
  })

export const TreeRoot: FC<TreeRootProps> = ({
  className,
  variant,
  nodes,
  label,
  defaultExpanded,
  expanded: expandedProp,
  onExpandedChange,
  selected,
  onActivate,
  renderAction,
  onKeyDown,
  ...rest
}) => {
  const baseId = useId()
  const [inner, setInner] = useState<readonly string[]>(defaultExpanded ?? [])
  const openIds = expandedProp ?? inner
  const open = useMemo(() => new Set(openIds), [openIds])
  const rows = useMemo(() => visibleRows(nodes, open), [nodes, open])

  const setOpen = (id: string, next: boolean) => {
    const ids = openIds.filter((other) => other !== id)
    if (next) ids.push(id)
    if (expandedProp === undefined) setInner(ids)
    onExpandedChange?.(ids)
  }

  const activate = (row: Row) => {
    if (row.hasChildren) setOpen(row.node.id, !row.expanded)
    onActivate?.(row.node)
  }

  const {
    tabStop,
    focus,
    setFocusedId,
    register,
    onKeyDown: navigateByKey,
  } = useTreeNavigation({
    rows,
    preferred: [selected ?? null],
    setOpen,
    onActivate: activate,
  })

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    onKeyDown?.(event)
    const target = event.target as HTMLElement
    if (event.key === 'Enter' && event.shiftKey && target.getAttribute('role') === 'treeitem') {
      const action = target.firstElementChild?.querySelector<HTMLElement>(`[data-tag="${tags.action}"]`)
      if (action) {
        event.preventDefault()
        action.click()
      }
      return
    }
    navigateByKey(event)
  }

  const groupId = (id: string) => `${baseId}-${id}`

  const render = (siblings: readonly TreeNode[], level: number, parent: string | null): ReactNode =>
    siblings.map((node, index) => {
      const hasChildren = (node.children?.length ?? 0) > 0
      const expanded = hasChildren && open.has(node.id)
      return (
        <TreeItem
          key={node.id}
          ref={register(node.id)}
          variant={variant}
          node={node}
          level={level}
          position={index + 1}
          siblings={siblings.length}
          expanded={hasChildren ? expanded : undefined}
          selected={selected === undefined ? undefined : node.id === selected}
          tabStop={node.id === tabStop}
          groupId={hasChildren ? groupId(node.id) : undefined}
          action={renderAction?.(node)}
          onFocus={(event) => {
            if (event.target === event.currentTarget) setFocusedId(node.id)
          }}
          onRowClick={() => {
            focus(node.id)
            activate({ node, hasChildren, expanded, parent })
          }}
        >
          {expanded ? render(node.children ?? [], level + 1, node.id) : null}
        </TreeItem>
      )
    })

  if (nodes.length === 0) return null

  return (
    <ul
      {...rest}
      // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: APG treeview is `ul`/`li` with `tree`/`treeitem`/`group` roles
      role="tree"
      aria-label={label}
      data-tag={tags.root}
      onKeyDown={handleKeyDown}
      className={cn(variants({ variant }), className)}
    >
      {render(nodes, 1, null)}
    </ul>
  )
}
