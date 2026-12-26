'use client'

import { Menu, Moon, Sun } from 'afrodite/icons'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AfroditeSymbol } from '@/brand/symbol'
import { pages } from '@/site'
import { type PresetName, setPreset, toggleDark, useDark, usePreset } from '@/theme'

const products: readonly (readonly [PresetName, string, string])[] = [
  ['social-app', 'Social App', 'oklch(0.785 0.133 181.91)'],
  ['trashout', 'Trashout', 'oklch(0.732 0.186 146.07)'],
]

export const PresetSwitch = ({ className = '' }: { className?: string }) => {
  const preset = usePreset()
  return (
    <fieldset className={`flex rounded-full border border-border-oncanvas p-1 ${className}`}>
      <legend className="sr-only">Preset do site</legend>
      {products.map(([name, label, color]) => (
        <button
          key={name}
          type="button"
          aria-pressed={preset === name}
          onClick={(event) => setPreset(name, event)}
          className="flex h-9 items-center gap-2 rounded-full px-3 text-content-oncanvas-muted text-sm transition-colors hover:text-content-oncanvas aria-pressed:bg-content-oncanvas/15 aria-pressed:text-content-oncanvas"
        >
          <span aria-hidden className="size-2.5 rounded-full" style={{ background: color }} />
          {label}
        </button>
      ))}
    </fieldset>
  )
}

const iconButton =
  'grid size-11 place-items-center rounded-full text-content-oncanvas-muted transition-colors hover:bg-content-oncanvas/10 hover:text-content-oncanvas'

export const SiteHeader = () => {
  const path = usePathname()
  const dark = useDark()
  return (
    <header className="sticky top-0 z-30 border-border-oncanvas border-b bg-surface-canvas text-content-oncanvas [--focus:var(--nacre)]">
      <div className="band flex h-16 items-center gap-2">
        <Link href="/" className="mr-auto flex items-center gap-2.5 rounded-md py-1 pr-2 lg:mr-6">
          <AfroditeSymbol tone="nacre" className="size-10" />
          <span className="font-brand text-2xl leading-none">Afrodite</span>
        </Link>
        {/* One nav: a native popover on the phone, plain links on the desktop. */}
        <nav
          id="menu"
          popover="auto"
          aria-label="Páginas"
          className="inset-x-0 top-16 m-0 w-full max-w-none border-border-oncanvas border-b bg-surface-canvas p-3 text-content-oncanvas lg:static lg:mr-auto lg:flex lg:w-auto lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0"
        >
          {pages.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => document.getElementById('menu')?.hidePopover()}
              aria-current={path.startsWith(href) ? 'page' : undefined}
              className="flex min-h-11 items-center rounded-md px-3 text-base text-content-oncanvas-muted transition-colors hover:text-content-oncanvas aria-[current]:text-content-oncanvas aria-[current]:underline aria-[current]:decoration-2 aria-[current]:decoration-coral aria-[current]:underline-offset-8 lg:text-sm"
            >
              {label}
            </Link>
          ))}
        </nav>
        <PresetSwitch className="max-sm:hidden" />
        <button
          type="button"
          aria-label={dark ? 'Usar tema claro' : 'Usar tema escuro'}
          onClick={toggleDark}
          className={iconButton}
        >
          {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </button>
        <button
          type="button"
          popoverTarget="menu"
          aria-label="Abrir menu"
          className={`${iconButton} lg:hidden`}
        >
          <Menu className="size-5" />
        </button>
      </div>
    </header>
  )
}
