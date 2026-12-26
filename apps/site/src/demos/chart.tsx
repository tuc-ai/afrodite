'use client'

import { Chart } from 'afrodite'

const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']

export default function Demo() {
  return (
    <div className="grid w-full gap-4 lg:grid-cols-[1.6fr_1fr]">
      <Chart.Card.Root>
        <Chart.Card.Header>
          <Chart.Card.Title>Atendimentos por mês</Chart.Card.Title>
          <Chart.Card.Meta>2026</Chart.Card.Meta>
        </Chart.Card.Header>
        <Chart.Line
          labels={months}
          locale="pt-BR"
          area
          series={[
            { key: 'app', label: 'App', values: [320, 410, 380, 520, 610, 742] },
            { key: 'web', label: 'Site', values: [210, 230, 260, 240, 310, 295] },
          ]}
        />
      </Chart.Card.Root>
      <Chart.Card.Root>
        <Chart.Card.Header>
          <Chart.Card.Title>Por canal</Chart.Card.Title>
        </Chart.Card.Header>
        <Chart.Donut
          formatValue={(value) => value.toLocaleString('pt-BR')}
          data={[
            { key: 'app', label: 'App', value: 742 },
            { key: 'web', label: 'Site', value: 295 },
            { key: 'phone', label: 'Telefone', value: 118 },
          ]}
        />
      </Chart.Card.Root>
    </div>
  )
}
