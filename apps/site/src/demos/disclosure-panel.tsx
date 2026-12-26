import { DisclosurePanel } from 'afrodite'

export default function Demo() {
  return (
    <DisclosurePanel.Root id="resumo" className="w-full max-w-lg">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Resumo de março</h3>
        <DisclosurePanel.Toggle showLabel="Mostrar resumo" hideLabel="Esconder resumo" />
      </div>
      <DisclosurePanel.Content>
        <p className="pt-3 text-content-muted text-sm">
          Entraram 318 pedidos. 290 foram resolvidos no mesmo dia.
        </p>
      </DisclosurePanel.Content>
    </DisclosurePanel.Root>
  )
}
