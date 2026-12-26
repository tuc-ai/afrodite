import { KpiCard } from 'afrodite'
import { Clock, Users } from 'afrodite/icons'

export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <KpiCard.Card
        label="Pessoas ativas"
        value="1.284"
        icon={<Users className="size-5" />}
        delta={
          <KpiCard.Delta trend="up" tone="positive" label="Subiu 12% contra o mês passado">
            12%
          </KpiCard.Delta>
        }
      />
      <KpiCard.Card
        label="Espera média"
        value="3m 40s"
        icon={<Clock className="size-5" />}
        delta={
          <KpiCard.Delta trend="up" tone="negative" label="Subiu 8% contra o mês passado">
            8%
          </KpiCard.Delta>
        }
      />
    </div>
  )
}
