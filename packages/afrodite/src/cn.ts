import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Todo componente que aceita `className` **precisa** mesclar com `cn()`.
 *
 * Sem `tailwind-merge`, o `px-4` do componente e o `px-2` do consumidor
 * coexistem no HTML e quem vence é a ordem de declaração no CSS — não a
 * intenção de quem chamou.
 */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
