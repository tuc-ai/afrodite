import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

/**
 * Parte interna do TextField — o `<input>` cru, sem rótulo nem mensagens.
 *
 * Use o `TextField` sempre que o campo tiver rótulo visível (o caso normal);
 * o `Input` só existe separado para composições que fornecem o rótulo por
 * outra via (ex.: busca com `aria-label`).
 */
export const inputVariants = cva(
  [
    'w-full rounded-md border border-border bg-surface text-content',
    'placeholder:text-content-subtle',
    'transition-colors duration-(--duration-fast)',
    'disabled:cursor-not-allowed disabled:opacity-50',
    // Estado inválido nunca é comunicado só por cor — o `aria-invalid` é o que
    // o leitor de tela anuncia, e a mensagem vem do TextField.
    'aria-[invalid=true]:border-danger',
  ],
  {
    variants: {
      density: {
        comfortable: 'h-11 px-3',
        compact: 'h-9 px-2.5',
      },
      // `inline`: o valor de uma linha rótulo | valor. Sem moldura em repouso;
      // o fundo no hover e o anel de foco mostram que é editável. A margem
      // negativa mantém o texto alinhado aos valores somente leitura.
      appearance: {
        boxed: '',
        inline: [
          '-mx-1.5 h-8 w-[calc(100%+--spacing(3))] border-transparent bg-transparent px-1.5 text-sm',
          'not-read-only:hover:bg-surface-sunken disabled:cursor-default disabled:opacity-100',
        ],
      },
    },
    defaultVariants: { density: 'comfortable', appearance: 'boxed' },
  },
)

export type TextFieldInputProps = ComponentProps<'input'> & VariantProps<typeof inputVariants>

export const TextFieldInput: FC<TextFieldInputProps> = ({ className, density, appearance, ...rest }) => (
  <input {...rest} data-tag={tags.input} className={cn(inputVariants({ density, appearance }), className)} />
)
