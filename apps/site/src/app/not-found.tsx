import { Button } from 'afrodite'
import Link from 'next/link'
import { AfroditeSymbol } from '@/brand/symbol'

export default function NotFound() {
  return (
    <div className="band grid justify-items-center py-24 text-center">
      <AfroditeSymbol className="size-40 rotate-180 text-accent" />
      <h1 className="title-lg mt-8">Esta concha está vazia</h1>
      <p className="lead mt-4 max-w-md text-content-muted">
        A página não existe ou mudou de lugar. Pelos componentes dá para chegar em quase tudo.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button.Root asChild>
          <Link href="/componentes/">Ver componentes</Link>
        </Button.Root>
        <Button.Root asChild appearance="outline">
          <Link href="/">Ir para o início</Link>
        </Button.Root>
      </div>
    </div>
  )
}
