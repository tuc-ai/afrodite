import { Avatar, Button, Chart, Chip, KpiCard, SectionCard, TextField } from 'afrodite'
import { Clock, Users } from 'afrodite/icons'

const people = [
  ['Marina Duarte', 'Recife', 'success', 'Em campo'],
  ['Caio Nunes', 'Curitiba', 'warning', 'Atrasado'],
  ['Lia Prado', 'São Paulo', 'neutral', 'De folga'],
] as const

/** One screen, written once. Nothing in here knows which product it is. */
export const ProductScreen = () => (
  <div className="grid h-full content-start gap-5 bg-surface p-6 text-content md:p-9">
    <div className="flex items-end justify-between gap-6">
      <div>
        <p className="font-bold font-display text-3xl">Bom dia, Marina</p>
        <p className="mt-1 text-content-muted text-sm">Três visitas hoje, a primeira às 9h</p>
      </div>
      <Button.Root>Nova visita</Button.Root>
    </div>
    <div className="grid grid-cols-3 gap-5">
      <KpiCard.Card
        label="Visitas no mês"
        value="284"
        icon={<Users className="size-5" />}
        delta={
          <KpiCard.Delta trend="up" tone="positive" label="Subiu 12%">
            12%
          </KpiCard.Delta>
        }
      />
      <KpiCard.Card
        label="Espera média"
        value="3m 40s"
        icon={<Clock className="size-5" />}
        delta={
          <KpiCard.Delta trend="down" tone="positive" label="Caiu 8%">
            8%
          </KpiCard.Delta>
        }
      />
      <div className="card flex flex-col justify-center gap-3 p-5">
        <TextField.Field label="Buscar pessoa" placeholder="Nome ou cidade" />
      </div>
    </div>
    <div className="grid grid-cols-[1.45fr_1fr] gap-5">
      <Chart.Card.Root>
        <Chart.Card.Header>
          <Chart.Card.Title>Visitas por semana</Chart.Card.Title>
          <Chart.Card.Meta>Março</Chart.Card.Meta>
        </Chart.Card.Header>
        <Chart.Line
          labels={['S1', 'S2', 'S3', 'S4', 'S5', 'S6']}
          locale="pt-BR"
          area
          height={190}
          series={[
            { key: 'done', label: 'Feitas', values: [32, 41, 38, 52, 61, 74] },
            { key: 'moved', label: 'Remarcadas', values: [12, 9, 14, 11, 8, 10] },
          ]}
        />
      </Chart.Card.Root>
      <SectionCard.Root>
        <SectionCard.Header>
          <SectionCard.Heading>
            <SectionCard.Title>Equipe</SectionCard.Title>
          </SectionCard.Heading>
        </SectionCard.Header>
        <ul className="grid gap-4">
          {people.map(([name, city, variant, status]) => (
            <li key={name} className="flex items-center gap-3 text-sm">
              <Avatar.Root>
                <Avatar.Initials name={name} />
              </Avatar.Root>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{name}</span>
                <span className="block text-content-muted text-xs">{city}</span>
              </span>
              <Chip.Root variant={variant}>{status}</Chip.Root>
            </li>
          ))}
        </ul>
      </SectionCard.Root>
    </div>
  </div>
)
