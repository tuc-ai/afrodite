import { cva, type VariantProps } from 'class-variance-authority'
import {
  type ComponentProps,
  type CSSProperties,
  type FC,
  type MouseEventHandler,
  type ReactNode,
  useId,
} from 'react'
import { cn } from '../../../../cn.ts'
import { ChevronRight } from '../../../icon/index.tsx'
import { type TreeNode, tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'group/tree-row flex min-h-9 items-center gap-1 rounded-lg pr-1 pl-[calc((var(--tree-level)-1)*1rem+0.25rem)] text-sm pointer-coarse:min-h-11',
        '[li:focus-visible>&]:bg-content/5 [li:focus-visible>&]:text-content',
        'motion-safe:transition-[color,background-color,box-shadow] motion-safe:duration-(--duration-fast) motion-safe:ease-out',
      ],
      custom: '',
    },
    selected: { true: '', false: '' },
  },
  compoundVariants: [
    {
      variant: 'standard',
      selected: true,
      class: 'bg-(--surface-card) font-medium text-content shadow-(--shadow-card)',
    },
    {
      variant: 'standard',
      selected: false,
      class: 'text-content-muted hover:bg-content/5 hover:text-content',
    },
  ],
  defaultVariants: { variant: 'standard', selected: false },
})

export type TreeItemProps = Omit<ComponentProps<'li'>, 'title'> &
  VariantProps<typeof variants> & {
    node: TreeNode
    level: number
    position: number
    siblings: number
    /** `undefined` = leaf (no `aria-expanded`). */
    expanded?: boolean
    /** `undefined` = the tree has no selection (no `aria-selected`). */
    selected?: boolean
    tabStop?: boolean
    groupId?: string
    action?: ReactNode
    onRowClick?: MouseEventHandler<HTMLButtonElement>
    /** Classes of the visible row (the `li` also holds the child group). */
    className?: string
  }

/**
 * One `treeitem`. Focus stays on the `li` (roving tabindex of `Tree.Root`); the row button and the action are out
 * of the Tab order. Name = label + count label (`aria-labelledby`), description = context (`aria-describedby`);
 * the action stays out of both.
 */
export const TreeItem: FC<TreeItemProps> = ({
  children,
  className,
  variant,
  node,
  level,
  position,
  siblings,
  expanded,
  selected,
  tabStop = false,
  groupId,
  action,
  onRowClick,
  ...rest
}) => {
  const id = useId()
  const labelId = `${id}-label`
  const countId = `${id}-count`
  const contextId = `${id}-context`
  const hasChildren = expanded !== undefined

  return (
    <li
      {...rest}
      role="treeitem"
      aria-level={level}
      aria-setsize={siblings}
      aria-posinset={position}
      aria-expanded={expanded}
      aria-selected={selected}
      aria-labelledby={node.count ? `${labelId} ${countId}` : labelId}
      aria-describedby={node.context ? contextId : undefined}
      aria-keyshortcuts={action ? 'Shift+Enter' : undefined}
      tabIndex={tabStop ? 0 : -1}
      data-tag={tags.item}
      data-tree-id={node.id}
      className="outline-none"
    >
      <div
        className={cn(variants({ variant, selected: selected === true }), className)}
        style={{ '--tree-level': level } as CSSProperties}
      >
        <button
          type="button"
          tabIndex={-1}
          title={node.title}
          aria-expanded={expanded}
          aria-controls={groupId}
          onClick={onRowClick}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 self-stretch rounded-md text-left outline-none"
        >
          {hasChildren ? (
            <ChevronRight
              aria-hidden="true"
              className={cn(
                'size-3 shrink-0 text-content-muted motion-safe:transition-transform motion-safe:duration-(--duration-fast) motion-safe:ease-out',
                expanded && 'rotate-90',
              )}
            />
          ) : (
            <span aria-hidden="true" className="size-3 shrink-0" />
          )}
          {node.icon ? (
            <span aria-hidden="true" className="flex shrink-0 text-content-muted [&>svg]:size-4">
              {node.icon}
            </span>
          ) : null}
          <span id={labelId} className="min-w-0 truncate">
            {node.label}
          </span>
          {node.context ? (
            <span
              id={contextId}
              data-tag={tags.context}
              className="min-w-0 shrink-2 truncate font-normal text-content-muted text-xs"
            >
              {node.context}
            </span>
          ) : null}
          {node.count ? (
            <span
              data-tag={tags.count}
              className="ml-auto shrink-0 rounded-full bg-content/5 px-1.5 font-medium text-content-muted text-xs/5 tabular-nums"
            >
              <span aria-hidden="true">{node.count.value}</span>
              <span id={countId} className="sr-only">
                {node.count.label}
              </span>
            </span>
          ) : null}
        </button>
        {action ? (
          <span className="flex shrink-0 opacity-0 focus-within:opacity-100 group-hover/tree-row:opacity-100 pointer-coarse:opacity-100 [li:focus-visible>div>&]:opacity-100 motion-safe:transition-opacity motion-safe:duration-(--duration-fast) motion-safe:ease-out">
            {action}
          </span>
        ) : null}
      </div>
      {hasChildren ? (
        // biome-ignore lint/a11y/useSemanticElements: inside a `treeitem` the valid child is `ul role="group"` (APG), not `<fieldset>`
        <ul role="group" id={groupId} hidden={!expanded} data-tag={tags.group} className="mt-0.5 space-y-0.5">
          {children}
        </ul>
      ) : null}
    </li>
  )
}
