import { Checkbox } from 'afrodite'

export default function Demo() {
  return (
    <div className="grid gap-4">
      <Checkbox.Root>
        <Checkbox.Indicator defaultChecked />
        <Checkbox.Content>
          <Checkbox.Label>Avisar por e-mail</Checkbox.Label>
          <Checkbox.Description>Um resumo por dia, às 8h.</Checkbox.Description>
        </Checkbox.Content>
      </Checkbox.Root>
      <Checkbox.Root>
        <Checkbox.Indicator />
        <Checkbox.Content>
          <Checkbox.Label>Avisar por SMS</Checkbox.Label>
        </Checkbox.Content>
      </Checkbox.Root>
    </div>
  )
}
