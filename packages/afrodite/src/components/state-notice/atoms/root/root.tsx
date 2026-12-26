import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type StateNoticeTone = 'empty' | 'error' | 'forbidden'

/** Os dois motivos de um bloco degradado — o subconjunto de `StateNoticeTone` que não é "vazio". */
export type StateNoticeReason = Exclude<StateNoticeTone, 'empty'>

/** `w-full`: a size container has no intrinsic width, so a shrink-to-fit parent must give it one. */
const root = cva('group/state-notice @container flex w-full min-w-0 flex-col justify-center', {
  variants: {
    /** The solid `card` box, on the page background. Off inside anything that is already a box. */
    framed: {
      true: 'card',
      false: '',
    },
  },
})

/**
 * The row is reversed, so the drawing comes first in the DOM (above the text in a narrow container) and
 * sits at the right in a wide one. `--fan` is the zoom of the drawing.
 */
const layout = cva('flex flex-col', {
  variants: {
    /**
     * `standard`: the state of a whole listing (page, table, list of cards), with its own padding.
     * `compact`: a chart card, section, drawer or low bar; padded only when `framed`.
     */
    scale: {
      standard:
        'gap-8 p-8 [--fan:0.8] @xl:p-10 @xl:[--fan:1] @2xl:min-h-80 @2xl:flex-row-reverse @2xl:items-center @4xl:gap-12 @4xl:px-14',
      compact: 'gap-4 [--fan:0.45] @md:flex-row-reverse @md:items-center @md:gap-6',
    },
    framed: { true: '', false: '' },
  },
  compoundVariants: [{ scale: 'compact', framed: true, className: 'px-5 py-3' }],
})

export type StateNoticeRootProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof root> & {
    /** Empty, error or no permission; repeat it on `Illustration`. */
    tone: StateNoticeTone
    scale?: VariantProps<typeof layout>['scale']
  }

/**
 * The one piece for empty, error and no permission: the fan of cards at the right, title and text at the
 * left. "Nothing here yet" and "could not load" share the structure on every screen and differ by tone,
 * never by component. The layout follows the container, not the viewport.
 */
export const StateNoticeRoot: FC<StateNoticeRootProps> = ({
  children,
  className,
  scale = 'standard',
  framed = false,
  tone,
  ...rest
}) => (
  <div
    {...rest}
    data-tone={tone}
    data-scale={scale}
    data-tag={tags.root}
    className={cn(root({ framed }), className)}
  >
    <div className={layout({ scale, framed })}>{children}</div>
  </div>
)
