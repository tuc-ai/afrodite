'use client'

import {
  type ComponentProps,
  createContext,
  type FC,
  type ReactNode,
  type SyntheticEvent,
  use,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { cn } from './cn.ts'
import { Slot } from './slot.tsx'

/**
 * Modal primitive over the native `<dialog>`: the browser owns the top layer, the focus trap, the inert page
 * and Escape. `Portal` is the `<dialog>` itself, transparent and full screen; `Overlay` and `Content` are plain
 * boxes inside it, styled by `data-state`. It stays in the DOM until the closing transition ends.
 */
type DialogState = 'open' | 'closed'

type DialogContextValue = {
  open: boolean
  state: DialogState
  mounted: boolean
  setOpen: (open: boolean) => void
  onClosed: () => void
  setState: (state: DialogState) => void
  titleId: string
  descriptionId: string
}

const DialogContext = createContext<DialogContextValue | null>(null)

const useDialog = () => {
  const context = use(DialogContext)
  if (!context) throw new Error('[Dialog] The dialog parts must be inside <Dialog.Root>.')
  return context
}

export type DialogRootProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: ReactNode
}

export const Root: FC<DialogRootProps> = ({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  children,
}) => {
  const [inner, setInner] = useState(defaultOpen)
  const open = controlled ?? inner
  const [mounted, setMounted] = useState(open)
  const [state, setState] = useState<DialogState>('closed')
  const id = useId()

  if (open && !mounted) setMounted(true)

  const value = useMemo<DialogContextValue>(
    () => ({
      open,
      mounted,
      state,
      setState,
      setOpen: (next) => {
        if (controlled === undefined) setInner(next)
        onOpenChange?.(next)
      },
      onClosed: () => setMounted(false),
      titleId: `${id}title`,
      descriptionId: `${id}description`,
    }),
    [open, mounted, state, controlled, onOpenChange, id],
  )

  return <DialogContext value={value}>{children}</DialogContext>
}

type AsChild = { asChild?: boolean }

export const Trigger: FC<ComponentProps<'button'> & AsChild> = ({ asChild, onClick, ...rest }) => {
  const { open, setOpen } = useDialog()
  const Component = asChild ? Slot : 'button'
  return (
    <Component
      {...rest}
      type={asChild ? undefined : 'button'}
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event)
        if (!event.defaultPrevented) setOpen(true)
      }}
    />
  )
}

/** The longest closing transition of the system, plus one frame. */
const CLOSE_MS = 300

export const Portal: FC<ComponentProps<'dialog'>> = ({ children, className, ...rest }) => {
  const { open, mounted, state, setState, setOpen, onClosed, titleId, descriptionId } = useDialog()
  const ref = useRef<HTMLDialogElement>(null)
  const closed = useRef(onClosed)
  closed.current = onClosed

  useEffect(() => {
    const dialog = ref.current
    if (!mounted || !dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
      // Two frames: the closed styles must be painted once for the entrance to have where to start from.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setState('open'))
      })
      return () => cancelAnimationFrame(frame)
    }
    setState('closed')
    const timer = setTimeout(() => {
      dialog.close()
      closed.current()
    }, CLOSE_MS)
    return () => clearTimeout(timer)
  }, [open, mounted, setState])

  if (!mounted) return null

  return (
    <dialog
      {...rest}
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      data-state={state}
      data-afrodite-modal=""
      className={cn(
        'fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-content backdrop:bg-transparent',
        className,
      )}
      onCancel={(event: SyntheticEvent) => {
        // The parent decides: a pending action may refuse to close.
        event.preventDefault()
        if (event.target === ref.current) setOpen(false)
      }}
    >
      {children}
    </dialog>
  )
}

export const Overlay: FC<ComponentProps<'div'>> = ({ onClick, ...rest }) => {
  const { state, setOpen } = useDialog()
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the click is a shortcut; Escape and the close button do the same
    // biome-ignore lint/a11y/useKeyWithClickEvents: same
    <div
      {...rest}
      data-state={state}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) setOpen(false)
      }}
    />
  )
}

export const Content: FC<ComponentProps<'div'>> = (props) => {
  const { state } = useDialog()
  return <div {...props} data-state={state} />
}

export const Title: FC<ComponentProps<'h2'>> = ({ children, ...rest }) => (
  <h2 {...rest} id={useDialog().titleId}>
    {children}
  </h2>
)

export const Description: FC<ComponentProps<'p'>> = (props) => <p {...props} id={useDialog().descriptionId} />

export const Close: FC<ComponentProps<'button'> & AsChild> = ({ asChild, onClick, ...rest }) => {
  const { setOpen } = useDialog()
  const Component = asChild ? Slot : 'button'
  return (
    <Component
      {...rest}
      type={asChild ? undefined : 'button'}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event)
        if (!event.defaultPrevented) setOpen(false)
      }}
    />
  )
}
