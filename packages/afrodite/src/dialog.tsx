'use client'

import {
  type ComponentProps,
  createContext,
  type FC,
  type ReactNode,
  type SyntheticEvent,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { cn } from './cn.ts'
import { FOCUSABLE_SELECTOR } from './components/drawer/drawer.focus.ts'
import { Slot } from './slot.tsx'
import { enterTopLayer, isCovered } from './top-layer.tsx'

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
  dismissible: boolean
  onOpened: () => void
  onClosed: () => void
  returnFocus: () => void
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
  /** `false`: Escape and a click outside do nothing; only a button inside closes it. */
  dismissible?: boolean
  /** The dialog is on screen and took the focus: the moment to move it to another field. */
  onOpened?: () => void
  /** The dialog left and the focus is back on what opened it: the moment to move it when that is gone. */
  onClosed?: () => void
  children?: ReactNode
}

export const Root: FC<DialogRootProps> = ({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  dismissible = true,
  onOpened,
  onClosed,
  children,
}) => {
  const [inner, setInner] = useState(defaultOpen)
  const open = controlled ?? inner
  const [mounted, setMounted] = useState(open)
  const [state, setState] = useState<DialogState>('closed')
  const id = useId()
  // Read while rendering: by the first effect, `autoFocus` has already taken the focus into the dialog.
  const opener = useRef<Element | null>(null)
  if (open && (!mounted || !opener.current) && typeof document !== 'undefined')
    opener.current = document.activeElement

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
      dismissible,
      onOpened: () => onOpened?.(),
      onClosed: () => {
        setMounted(false)
        onClosed?.()
      },
      returnFocus: () => {
        if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true })
      },
      titleId: `${id}title`,
      descriptionId: `${id}description`,
    }),
    [open, mounted, state, controlled, onOpenChange, dismissible, onOpened, onClosed, id],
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
  const {
    open,
    mounted,
    state,
    setState,
    setOpen,
    dismissible,
    onOpened,
    onClosed,
    returnFocus,
    titleId,
    descriptionId,
  } = useDialog()
  const ref = useRef<HTMLDialogElement>(null)
  const latest = useRef({ onOpened, onClosed, returnFocus })
  latest.current = { onOpened, onClosed, returnFocus }
  const leave = useRef<(() => void) | null>(null)

  // A layout effect: what the parent draws together with the closing never shares the page with an open dialog.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!mounted || !dialog) return
    if (open) {
      if (!dialog.open) {
        // `showModal` only honours the `autofocus` attribute, and React focuses without writing it. Naming the element
        // here keeps the field that asked for the focus, with no blur in between; else the first control takes it.
        const active = document.activeElement
        const first = dialog.contains(active) ? active : dialog.querySelector(FOCUSABLE_SELECTOR)
        first?.setAttribute('autofocus', '')
        const page = document.documentElement
        page.toggleAttribute('data-scrollbar', window.innerWidth > page.clientWidth)
        dialog.showModal()
        leave.current = enterTopLayer(dialog)
        latest.current.onOpened()
      }
      // Two frames: the closed styles must be painted once for the entrance to have where to start from.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setState('open'))
      })
      return () => cancelAnimationFrame(frame)
    }
    const close = () => {
      leave.current?.()
      dialog.close()
      latest.current.returnFocus()
      latest.current.onClosed()
    }
    setState('closed')
    if (typeof CSSTransition === 'undefined') {
      close()
      return
    }
    let timer: ReturnType<typeof setTimeout> | undefined
    // Two frames again: only then the browser knows if a part has a transition to leave with. Without one, no wait.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const leaving = dialog.getAnimations({ subtree: true }).some((a) => a instanceof CSSTransition)
        if (leaving) timer = setTimeout(close, CLOSE_MS)
        else close()
      })
    })
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [open, mounted, setState])

  // Unmounted while open (the route changed): closing first gives the focus back, and what lived in it moves out.
  // A layout effect, because its cleanup runs with the element still in the page.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!mounted || !dialog) return
    // The focused button left the page (the last "next" of a list): the browser drops the focus on `<body>`, where the
    // keys of the dialog no longer arrive. It goes back to the box.
    const observer = new MutationObserver((records) => {
      if (document.activeElement !== document.body || isCovered(dialog)) return
      if (!dialog.open || !records.some((record) => record.removedNodes.length > 0)) return
      dialog.querySelector<HTMLElement>('[data-dialog-content]')?.focus({ preventScroll: true })
    })
    observer.observe(dialog, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      leave.current?.()
      if (!dialog.open) return
      dialog.close()
      latest.current.returnFocus()
    }
  }, [mounted])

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
        // `block`: it is only in the page while open or leaving, and a field of a hidden dialog cannot take `autoFocus`.
        'fixed inset-0 m-0 block size-full max-h-none max-w-none overflow-hidden bg-transparent text-content backdrop:bg-transparent',
        className,
      )}
      onCancel={(event: SyntheticEvent) => {
        // The parent decides: a pending action may refuse to close.
        event.preventDefault()
        if (dismissible && event.target === ref.current) setOpen(false)
      }}
      onClose={(event) => {
        // Chrome skips `cancel` on a second Escape in a row and closes by itself. It goes back, and the parent decides.
        const dialog = ref.current
        if (event.target !== dialog || !open || dialog.open) return
        dialog.showModal()
        if (dismissible) setOpen(false)
      }}
    >
      {children}
    </dialog>
  )
}

export const Overlay: FC<ComponentProps<'div'>> = ({ onClick, ...rest }) => {
  const { state, setOpen, dismissible } = useDialog()
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the click is a shortcut; Escape and the close button do the same
    // biome-ignore lint/a11y/useKeyWithClickEvents: same
    <div
      {...rest}
      data-state={state}
      onClick={(event) => {
        onClick?.(event)
        if (dismissible && !event.defaultPrevented) setOpen(false)
      }}
    />
  )
}

export const Content: FC<ComponentProps<'div'>> = (props) => {
  const { state } = useDialog()
  // `tabIndex`: a click on an empty area keeps the focus, and the keyboard, inside the dialog.
  return <div tabIndex={-1} {...props} data-state={state} data-dialog-content="" />
}

export const Title: FC<ComponentProps<'h2'> & AsChild> = ({ asChild, ...rest }) => {
  const Component = asChild ? Slot : 'h2'
  return <Component {...rest} id={useDialog().titleId} />
}

export const Description: FC<ComponentProps<'p'> & AsChild> = ({ asChild, ...rest }) => {
  const Component = asChild ? Slot : 'p'
  return <Component {...rest} id={useDialog().descriptionId} />
}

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
