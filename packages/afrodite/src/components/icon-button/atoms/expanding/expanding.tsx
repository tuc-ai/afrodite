import type { ElementType, FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { Button, type ButtonProps } from '../../../button/index.tsx'

export type IconButtonExpandingProps = Omit<ButtonProps, 'children' | 'size' | 'asChild'> & {
  /** Nome da ação: nome acessível SEMPRE, texto visível no hover/foco. */
  label: string
  icon: ReactNode
  href?: string
  /** The link of the router (Next, React Router), so that `href` does not reload the page. Default: `a`. */
  linkAs?: ElementType
  download?: boolean
  /**
   * Marcador de estado no canto do botão (contagem, ponto). Fica FORA do rótulo
   * que colapsa: é status, e status precisa ser visível sem hover. Descreva-o
   * em texto para leitor de tela — o marcador em si é decorativo.
   */
  badge?: ReactNode
  stretched?: boolean
}

/**
 * The one reveal motion for toolbar controls that grow a label from their icon. The resting state holds the
 * close timing (no delay, opacity leads); hover holds the open timing (hover intent, slower width, opacity
 * trails). Keyboard focus is instant, reduced motion is off. Each site keeps its own open-state classes.
 */
export const REVEAL_MOTION = {
  /** The `0fr -> 1fr` label span inside a `group` (button, link, segment). */
  label: [
    'transition-[grid-template-columns,padding,opacity] ease-out',
    'duration-[var(--duration-base),var(--duration-base),var(--duration-fast)]',
    'group-hover:duration-[var(--duration-slow),var(--duration-slow),var(--duration-base)]',
    'group-hover:delay-[var(--delay-hover-intent),var(--delay-hover-intent),var(--delay-hover-trail)]',
    'group-focus-visible:transition-none motion-reduce:transition-none',
  ].join(' '),
  /**
   * The search wrapper that grows its width on its own hover. Focus keeps the close timing instead of
   * snapping: a text input matches `:focus-visible` on click too, so "instant" would jump mid-hover.
   */
  width: [
    'transition-[width] duration-(--duration-base) ease-out',
    'hover:duration-(--duration-slow) hover:delay-(--delay-hover-intent) motion-reduce:transition-none',
  ].join(' '),
  /** The search input inside `group/search`: padding and placeholder follow the wrapper width. */
  inset: [
    'transition-[color,background-color,border-color,padding] ease-out',
    'duration-[var(--duration-fast),var(--duration-fast),var(--duration-fast),var(--duration-base)]',
    'group-hover/search:duration-[var(--duration-fast),var(--duration-fast),var(--duration-fast),var(--duration-slow)]',
    'group-hover/search:delay-[0s,0s,0s,var(--delay-hover-intent)] motion-reduce:transition-none',
    'placeholder:transition-opacity placeholder:duration-(--duration-fast) placeholder:ease-out',
    'group-hover/search:placeholder:duration-(--duration-base) group-hover/search:placeholder:delay-(--delay-hover-trail)',
    'motion-reduce:placeholder:transition-none',
  ].join(' '),
}

/**
 * Ação de barra de ferramentas: um ícone que revela o próprio rótulo ao hover e
 * ao foco de teclado, crescendo a partir do círculo (ou do quadrado, com `radius="md"`).
 *
 * O rótulo é o mesmo texto em dois papéis — `aria-label` do botão (para quem
 * não vê o hover) e conteúdo visível (para quem vê). Por isso o texto visível é
 * `aria-hidden`: sem isso o leitor de tela teria duas fontes para o mesmo nome.
 *
 * **Ninguém depende do hover para agir**: o ícone identifica, o clique executa,
 * e em toque o rótulo simplesmente não aparece — comportamento, não regressão.
 */
export const IconButtonExpanding: FC<IconButtonExpandingProps> = ({
  className,
  label,
  icon,
  href,
  linkAs: Anchor = 'a',
  download,
  badge,
  stretched = false,
  appearance = 'outline',
  palette = 'neutral',
  radius = 'full',
  ...rest
}) => {
  const content = (
    <>
      <span className="grid size-4.5 shrink-0 place-items-center" aria-hidden="true">
        {icon}
      </span>

      {/* `0fr → 1fr` interpola até a largura REAL do texto. Com `max-width` seria
          preciso chutar um teto — e o chute erra a curva da animação: ela termina
          antes do fim da duração e o botão parece travar no meio. */}
      <span
        aria-hidden="true"
        className={cn(
          'grid grid-cols-[0fr] opacity-0',
          REVEAL_MOTION.label,
          'group-hover:grid-cols-[1fr] group-hover:pl-2 group-hover:opacity-100',
          'group-focus-visible:grid-cols-[1fr] group-focus-visible:pl-2 group-focus-visible:opacity-100',
        )}
      >
        {/* The cap only holds a label that carries a long name (the track still follows the real width
            below it); the full text stays in `aria-label`. */}
        <span className="max-w-64 truncate">{label}</span>
      </span>

      {badge}
    </>
  )

  /* `gap-0` anula o vão do botão: colapsado ele precisa ser um círculo, e o
     respiro entre ícone e texto pertence ao rótulo, que só existe aberto.
     `px-3`: 12 + 18 (ícone) + 12 + 2 (borda) = 44 px, a mesma medida da altura. */
  const shared = {
    ...rest,
    appearance,
    palette,
    radius,
    /* `font-medium`: mesmo peso dos pills com rótulo da barra (período, filtros).
       O ícone, ao contrário do deles, NÃO é `content-muted` — colapsado ele é o
       único conteúdo do botão, e ícone apagado sozinho não lê como ação. */
    className: cn(
      'group relative gap-0 px-3 font-medium',
      stretched && 'static after:absolute after:inset-0',
      className,
    ),
  }

  if (href) {
    return (
      <Button.Root {...shared} asChild>
        {download ? (
          <a href={href} download aria-label={label}>
            {content}
          </a>
        ) : (
          <Anchor href={href} aria-label={label}>
            {content}
          </Anchor>
        )}
      </Button.Root>
    )
  }

  return (
    <Button.Root {...shared} aria-label={label}>
      {content}
    </Button.Root>
  )
}
