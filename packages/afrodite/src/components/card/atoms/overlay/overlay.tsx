import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

/**
 * Véu sobre mídia (mapa, foto) para o conteúdo por cima manter contraste.
 * O gradiente vive em `afrodite.css` (`--overlay-vignette`): valor de cor é
 * decisão da camada de tokens, não do componente.
 */
const variants = cva('pointer-events-none absolute inset-0', {
  variants: {
    preset: {
      vignette: 'bg-(image:--overlay-vignette)',
      none: '',
    },
  },
  defaultVariants: { preset: 'vignette' },
})

export type CardOverlayProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const CardOverlay: FC<CardOverlayProps> = ({ className, preset, ...rest }) => (
  <div {...rest} data-tag={tags.overlay} className={cn(variants({ preset }), className)} />
)
