import { CopyButton } from 'afrodite'

export default function Demo() {
  return (
    <div className="flex items-center gap-3">
      <code className="text-sm">convite/8f2k-91aa</code>
      <CopyButton.Root value="convite/8f2k-91aa" label="Copiar código" copiedLabel="Código copiado" />
    </div>
  )
}
