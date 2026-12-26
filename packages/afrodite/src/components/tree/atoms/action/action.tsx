import type { ComponentProps, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type TreeActionProps = Omit<ComponentProps<'button'>, 'aria-label' | 'tabIndex'> & {
  label: string
}

/**
 * The row action of a `Tree.Root` item (`renderAction`). Out of the Tab order (`tabIndex=-1`): APG treeitems hold
 * no focusable children, so the one tab stop stays on the treeitem. Keyboard reaches it with Shift+Enter on the
 * focused item (announced via `aria-keyshortcuts`); screen readers reach it in browse mode; pointers on hover.
 */
export const TreeAction: FC<TreeActionProps> = ({ label, className, type = 'button', ...rest }) => (
  <button
    {...rest}
    type={type}
    tabIndex={-1}
    aria-label={label}
    title={label}
    data-tag={tags.action}
    className={cn(
      'inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-content-muted outline-none hover:bg-content/5 hover:text-content pointer-coarse:size-11 [&>svg]:size-4',
      className,
    )}
  />
)
