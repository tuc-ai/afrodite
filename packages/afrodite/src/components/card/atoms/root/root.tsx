import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export const cardVariants = cva(
  [
    'group relative isolate flex h-full min-w-0 flex-col overflow-hidden border transition-colors duration-(--duration-fast)',
    // O atraso vem da prop `delay`, em runtime, pela custom property.
    '[animation-delay:var(--card-delay)]',
  ],
  {
    variants: {
      mode: {
        glass: 'bg-surface/80 backdrop-blur-md',
        metric: 'bg-surface-raised shadow-lg min-h-70',
      },
      radius: {
        md: 'rounded-md',
        lg: 'rounded-lg',
      },
      padding: {
        sm: 'px-4 py-3',
        md: 'px-6 py-4',
      },
      interactive: {
        true: 'cursor-pointer hover:border-border-strong hover:bg-surface-hover hover:shadow-xl',
        false: '',
      },
    },
    compoundVariants: [
      {
        mode: 'glass',
        className: 'border-border',
      },
      {
        mode: 'metric',
        className: 'border-border-strong',
      },
    ],
    defaultVariants: {
      mode: 'glass',
      radius: 'lg',
      padding: 'md',
      interactive: false,
    },
  },
)

// `HTMLElement` e não `HTMLDivElement`: o cartão clicável é um `<button>`, e o
// tipo precisa servir aos dois elementos.
export type CardRootProps = HTMLAttributes<HTMLElement> &
  VariantProps<typeof cardVariants> & {
    children?: ReactNode
    /** Atraso da animação de entrada, em ms. */
    delay?: number
  }

export const CardRoot: FC<CardRootProps> = ({
  children,
  className,
  mode,
  radius,
  padding,
  interactive,
  delay = 0,
  onClick,
  style,
  ...rest
}) => {
  const isInteractive = interactive ?? typeof onClick === 'function'

  const composedStyle = {
    '--card-delay': `${delay}ms`,
    ...style,
  } as CSSProperties

  const classes = cardVariants({ mode, radius, padding, interactive: isInteractive })

  // Duas árvores em vez de atributos condicionais: cartão clicável é um
  // `<button>` de verdade — foco, Enter/Espaço e anúncio de papel saem de graça
  // do elemento, sem `role` nem handler de teclado escritos à mão. Cartão
  // não-clicável continua um `div` puro.
  if (isInteractive) {
    return (
      <button
        type="button"
        onClick={onClick}
        style={composedStyle}
        {...rest}
        data-tag={tags.root}
        className={cn(classes, 'text-left', className)}
      >
        {children}
      </button>
    )
  }

  return (
    <div style={composedStyle} {...rest} data-tag={tags.root} className={cn(classes, className)}>
      {children}
    </div>
  )
}
