import { mar } from 'afrodite/tokens'
import type { Metadata, Viewport } from 'next'
import { Archivo, Federo, Figtree, Gabarito, Inter, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { themeScript } from '@/theme'
import { SiteFooter } from '@/ui/site-footer'
import { SiteHeader } from '@/ui/site-header'
import { Toaster } from '@/ui/toaster'
import './globals.css'

const federo = Federo({ weight: '400', subsets: ['latin'], variable: '--next-federo' })
const inter = Inter({ subsets: ['latin'], variable: '--next-inter' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--next-mono', preload: false })
// The display fonts of the presets: they only appear in the demos.
const figtree = Figtree({ subsets: ['latin'], variable: '--next-figtree', preload: false })
const archivo = Archivo({ subsets: ['latin'], variable: '--next-archivo', preload: false })
const gabarito = Gabarito({ subsets: ['latin'], variable: '--next-gabarito', preload: false })

export const metadata: Metadata = {
  metadataBase: new URL('https://afrodite.socialapp.site'),
  title: { default: 'Afrodite, o design system', template: '%s | Afrodite' },
  description:
    'O design system do Social App e do Trashout. Uma estrutura só, para web e app, e três temas que servem em qualquer produto: Céu, Mar e Hera.',
  icons: '/arquivos/favicon.svg',
  openGraph: { siteName: 'Afrodite', locale: 'pt_BR', type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#032625' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-preset={mar.name}
      className={[federo, inter, mono, figtree, archivo, gabarito].map((font) => font.variable).join(' ')}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own constant, no input reaches it */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-surface text-base text-content antialiased">
        <a
          href="#conteudo"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-surface-overlay px-4 py-3 text-content focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  )
}
