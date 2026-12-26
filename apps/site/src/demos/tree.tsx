import { Tree } from 'afrodite'

export default function Demo() {
  return (
    <div className="w-full max-w-xs">
      <Tree.Root
        label="Quadros"
        defaultExpanded={['operation']}
        nodes={[
          {
            id: 'operation',
            label: 'Operação',
            count: { value: 2, label: '2 quadros' },
            children: [
              { id: 'visits', label: 'Visitas' },
              { id: 'requests', label: 'Pedidos' },
            ],
          },
          { id: 'finance', label: 'Financeiro', children: [{ id: 'payments', label: 'Pagamentos' }] },
        ]}
      />
    </div>
  )
}
