import { Stepper } from 'afrodite'
import { Check } from 'afrodite/icons'

const steps = [
  { title: 'Dados', status: 'completed', note: 'Feito' },
  { title: 'Endereço', status: 'current', note: 'Agora' },
  { title: 'Revisão', status: 'upcoming', note: 'Depois' },
] as const

export default function Demo() {
  return (
    <Stepper.Root aria-label="Etapas do cadastro" className="w-full max-w-lg">
      {steps.map(({ title, status, note }, index) => (
        <Stepper.Step key={title} status={status} aria-current={status === 'current' ? 'step' : undefined}>
          {index > 0 ? <Stepper.Connector side="start" done={index < 2} /> : null}
          {index < steps.length - 1 ? <Stepper.Connector side="end" done={index < 1} /> : null}
          <Stepper.Circle status={status}>
            {status === 'completed' ? <Check className="size-4" /> : index + 1}
          </Stepper.Circle>
          <Stepper.Body>
            <Stepper.Title status={status}>{title}</Stepper.Title>
            <Stepper.Status status={status}>{note}</Stepper.Status>
          </Stepper.Body>
        </Stepper.Step>
      ))}
    </Stepper.Root>
  )
}
