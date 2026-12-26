import { Tabs } from 'afrodite'

export default function Demo() {
  return (
    <Tabs.Root defaultValue="info" className="w-full max-w-lg">
      <Tabs.List label="Seções do pedido">
        <Tabs.Tab value="info">Informações</Tabs.Tab>
        <Tabs.Tab value="files">Anexos</Tabs.Tab>
        <Tabs.Tab value="history">Histórico</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="info" className="pt-4 text-sm">
        Aberto por Marina Duarte, na terça, às 14h20.
      </Tabs.Panel>
      <Tabs.Panel value="files" className="pt-4 text-sm">
        Dois documentos: comprovante.pdf e foto.jpg.
      </Tabs.Panel>
      <Tabs.Panel value="history" className="pt-4 text-sm">
        O responsável mudou de Caio para Lia na quarta.
      </Tabs.Panel>
    </Tabs.Root>
  )
}
