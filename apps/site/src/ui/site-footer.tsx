import Link from 'next/link'
import { AfroditeSymbol } from '@/brand/symbol'
import { pages, REPOSITORY, VERSION } from '@/site'
import { Wave } from './sea'

export const SiteFooter = () => (
  <footer className="relative mt-32 [--focus:var(--nacre)]">
    <div className="relative h-24 overflow-hidden">
      <Wave height={90} lift={70} fill="var(--brand-300)" period={38} className="opacity-40" />
      <Wave height={110} lift={60} fill="var(--surface-canvas)" period={26} reverse />
    </div>
    <div className="-mt-px bg-surface-canvas text-content-oncanvas">
      <div className="band flex flex-col gap-12 pt-10 pb-12 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-5">
          <AfroditeSymbol tone="nacre" className="size-28 shrink-0" />
          <div>
            <p className="font-brand text-5xl leading-none">Afrodite</p>
            <p className="mt-3 max-w-xs text-content-oncanvas-muted text-sm">
              O design system do Social App e do Trashout. Versão {VERSION}.
            </p>
          </div>
        </div>
        <nav aria-label="Rodapé" className="flex max-w-sm flex-wrap gap-x-6 text-sm">
          {[...pages, [REPOSITORY, 'GitHub'] as const].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-11 items-center text-content-oncanvas-muted underline-offset-4 hover:text-content-oncanvas hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  </footer>
)
