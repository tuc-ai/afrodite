'use client'

import {
  type CSSProperties,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

/** Side of the trigger the layer starts on — it may flip if it does not fit. */
export type AnchorSide = 'top' | 'bottom' | 'left' | 'right'
/** Cross-axis alignment: start edges, centers, or end edges. */
export type AnchorAlign = 'start' | 'center' | 'end'

export type AnchoredPositionOptions = {
  open: boolean
  /** Element the layer follows. */
  anchorRef: RefObject<HTMLElement | null>
  side?: AnchorSide
  align?: AnchorAlign
  /** Gap between trigger and layer, in px. */
  gap?: number
}

export type AnchoredPosition = {
  /** Goes on the floating element — it is measured through this. */
  ref: RefObject<HTMLDivElement | null>
  /** Resolved `position: fixed`. Invisible until measured. */
  style: CSSProperties
  /** Free space on the chosen side — the caller decides whether to cap the height. */
  maxHeight: number | undefined
}

/**
 * Minimum gap to the window edge — the same on both sides, so a layer against
 * the right breathes the same as one against the left. 16px because 8 still
 * read as leaking: the panel touched the scrollbar.
 */
const VIEWPORT_MARGIN = 16
/** Below this the side is not worth it — flip. */
const MIN_USABLE_SPACE = 120

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

type Position = { top: number; left: number; maxHeight: number | undefined }

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max))
}

/** Cross-axis offset, given the trigger's start/end and the layer's size. */
function crossAxis(start: number, end: number, size: number, align: AnchorAlign): number {
  if (align === 'start') return start
  if (align === 'end') return end - size
  return start + (end - start) / 2 - size / 2
}

/**
 * A floating layer **cannot live in the document flow**: the app shell is
 * `overflow-hidden` with internal scroll, so an `absolute` child is clipped
 * by the container AND adds scrollable width — that was the page's horizontal
 * scrollbar, from tooltips mounted with `opacity-0` that still occupied space.
 */
export function useAnchoredPosition({
  open,
  anchorRef,
  side = 'bottom',
  align = 'start',
  gap = 8,
}: AnchoredPositionOptions): AnchoredPosition {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<Position | null>(null)

  const measure = useCallback(() => {
    const anchor = anchorRef.current
    const layer = ref.current
    if (!anchor || !layer) return

    const trigger = anchor.getBoundingClientRect()
    const { width, height } = layer.getBoundingClientRect()
    const viewportWidth = document.documentElement.clientWidth
    const viewportHeight = document.documentElement.clientHeight

    const room = {
      top: trigger.top - gap - VIEWPORT_MARGIN,
      bottom: viewportHeight - trigger.bottom - gap - VIEWPORT_MARGIN,
      left: trigger.left - gap - VIEWPORT_MARGIN,
      right: viewportWidth - trigger.right - gap - VIEWPORT_MARGIN,
    }
    const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const

    const size = side === 'top' || side === 'bottom' ? height : width
    // Flip only if the requested side really does not fit AND the opposite is better.
    const flipped = size > room[side] && room[opposite[side]] > room[side]
    const resolved = flipped ? opposite[side] : side
    const available = Math.max(room[resolved], MIN_USABLE_SPACE)

    let top: number
    let left: number

    if (resolved === 'top' || resolved === 'bottom') {
      top =
        resolved === 'bottom'
          ? trigger.bottom + gap
          : Math.max(VIEWPORT_MARGIN, trigger.top - gap - Math.min(height, available))
      left = crossAxis(trigger.left, trigger.right, width, align)
    } else {
      left =
        resolved === 'right' ? trigger.right + gap : Math.max(VIEWPORT_MARGIN, trigger.left - gap - width)
      top = crossAxis(trigger.top, trigger.bottom, height, align)
    }

    const next: Position = {
      top: clamp(top, VIEWPORT_MARGIN, viewportHeight - height - VIEWPORT_MARGIN),
      left: clamp(left, VIEWPORT_MARGIN, viewportWidth - width - VIEWPORT_MARGIN),
      maxHeight: resolved === 'top' || resolved === 'bottom' ? available : undefined,
    }

    setPosition((current) =>
      current &&
      current.top === next.top &&
      current.left === next.left &&
      current.maxHeight === next.maxHeight
        ? current
        : next,
    )
  }, [align, anchorRef, gap, side])

  useIsomorphicLayoutEffect(() => {
    if (!open) {
      setPosition(null)
      return
    }
    // The layer goes to the top layer before it is measured: only there its size is the final one.
    const layer = ref.current
    if (layer?.popover && !layer.matches(':popover-open')) layer.showPopover()
    measure()

    // `capture` because what scrolls is an inner container (`<main>`), not the window.
    window.addEventListener('scroll', measure, true)
    window.addEventListener('resize', measure)
    window.addEventListener('transitionend', measure, true)
    // The layer changes size on its own — changing month shortens or lengthens the calendar.
    const observer = new ResizeObserver(measure)
    if (ref.current) observer.observe(ref.current)

    return () => {
      window.removeEventListener('scroll', measure, true)
      window.removeEventListener('resize', measure)
      window.removeEventListener('transitionend', measure, true)
      observer.disconnect()
    }
  }, [open, measure])

  return {
    ref,
    style: {
      position: 'fixed',
      top: position?.top ?? 0,
      left: position?.left ?? 0,
      // Until measured, the layer exists (so it can be measured) but does not show.
      visibility: position ? 'visible' : 'hidden',
    },
    maxHeight: position?.maxHeight,
  }
}
