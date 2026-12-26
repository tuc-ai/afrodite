'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { Check, Copy } from '../../../icon/index.tsx'
import { Tooltip } from '../../../tooltip/index.tsx'
import { useCopyToClipboard } from '../../hooks/clipboard.copy-button.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-content-subtle',
        'transition-colors duration-(--duration-fast) hover:bg-surface-hover hover:text-content',
      ],
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CopyButtonRootProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'children'> &
  VariantProps<typeof variants> & {
    /** O texto que vai para a área de transferência. */
    value: string
    label: string
    copiedLabel: string
  }

/**
 * Botão de copiar para valores identificadores (AIT, CPF, chassi): ícone
 * discreto ao lado do valor, feedback de sucesso no lugar do ícone por 2s.
 * O feedback também vira texto de `aria-live` — leitor de tela ouve a cópia,
 * não adivinha pelo ícone.
 */
export const CopyButtonRoot: FC<CopyButtonRootProps> = ({
  className,
  variant,
  value,
  label,
  copiedLabel,
  ...rest
}) => {
  const { copied, copy } = useCopyToClipboard(value)

  return (
    <Tooltip.Root content={copied ? copiedLabel : label} side="top">
      <button
        {...rest}
        data-tag={tags.root}
        className={cn(variants({ variant }), className)}
        type="button"
        onClick={copy}
        aria-label={label}
      >
        {copied ? (
          <Check className="size-3.5 text-success" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        <span aria-live="polite" className="sr-only">
          {copied ? copiedLabel : ''}
        </span>
      </button>
    </Tooltip.Root>
  )
}
