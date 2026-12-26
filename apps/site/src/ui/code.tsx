import { CopyButton } from 'afrodite'
import { createCssVariablesTheme, createHighlighter } from 'shiki'

const theme = createCssVariablesTheme({ name: 'afrodite', variablePrefix: '--code-' })
const highlighter = createHighlighter({ themes: [theme], langs: ['tsx', 'css', 'bash'] })

type CodeProps = { children: string; lang?: 'tsx' | 'css' | 'bash'; title?: string; className?: string }

/** Highlighted at build time: no highlighter reaches the browser. */
export const Code = async ({ children, lang = 'tsx', title, className = '' }: CodeProps) => {
  const code = children.trim()
  const html = (await highlighter).codeToHtml(code, { lang, theme: 'afrodite' })
  return (
    <figure
      className={`relative min-w-0 overflow-hidden rounded-xl bg-surface-canvas text-content-oncanvas [--focus:var(--nacre)] ${className}`}
    >
      {title ? (
        <figcaption className="border-border-oncanvas border-b px-5 py-3 pr-16 text-content-oncanvas-muted text-sm">
          {title}
        </figcaption>
      ) : null}
      <div className="absolute top-0.5 right-0.5 z-10 flex rounded-lg bg-surface-canvas">
        <CopyButton.Root
          value={code}
          label="Copiar código"
          copiedLabel="Código copiado"
          className="size-11 text-content-oncanvas-muted hover:bg-content-oncanvas/10 hover:text-content-oncanvas"
        />
      </div>
      <div
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a block that scrolls sideways must be reachable by keyboard
        tabIndex={0}
        // A command is copied whole: better to see all of it than to scroll it.
        className={`overflow-x-auto p-5 pr-16 font-mono text-[0.8125rem] leading-6 ${lang === 'bash' ? '[&_pre]:whitespace-pre-wrap [&_pre]:break-all' : ''}`}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: our own code, highlighted at build time
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  )
}
