import { Switch } from 'afrodite'

export default function Demo() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Switch.Root defaultChecked description="Quem tem o link consegue abrir.">
        Link público
      </Switch.Root>
      <Switch.Root>Aceitar anexos</Switch.Root>
      <Switch.Root disabled description="Só o dono do espaço pode mudar.">
        Exigir dois fatores
      </Switch.Root>
    </div>
  )
}
