import type { ComponentPropsWithoutRef, FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type SwitchRootProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'role' | 'children'> & {
  /** What the switch turns on. */
  children: ReactNode
  /** One supporting line under the label. */
  description?: ReactNode
}

/** A setting that applies right away. The control is a native checkbox with `role="switch"`. */
export const SwitchRoot: FC<SwitchRootProps> = ({ children, className, description, disabled, ...rest }) => (
  <label
    data-tag={tags.root}
    className={cn(
      'group inline-flex cursor-pointer items-start gap-3 text-content text-sm',
      disabled && 'cursor-not-allowed opacity-55',
      className,
    )}
  >
    <span className="relative inline-flex h-6 w-11 shrink-0">
      <input
        {...rest}
        type="checkbox"
        // biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox already reports its state as `aria-checked`
        role="switch"
        disabled={disabled}
        data-tag={tags.input}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-border-strong bg-surface-strong transition-colors duration-(--duration-fast) peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-focus peer-focus-visible:outline-offset-2"
      />
      <span
        aria-hidden="true"
        className="absolute top-1 left-1 size-4 rounded-full bg-content-muted transition-[translate,background-color] duration-(--duration-base) ease-out peer-checked:translate-x-5 peer-checked:bg-content-onaccent"
      />
    </span>
    <span className="min-w-0 pt-0.5">
      <span className="block font-medium leading-5">{children}</span>
      {description ? (
        <span className="mt-0.5 block text-content-muted text-xs leading-5">{description}</span>
      ) : null}
    </span>
  </label>
)
