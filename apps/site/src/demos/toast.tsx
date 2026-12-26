'use client'

// Uma vez por página: <Toast.Region label="Avisos" closeLabel="Fechar aviso" />
import { Button, toast } from 'afrodite'

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button.Root
        appearance="outline"
        onClick={() =>
          toast({
            tone: 'success',
            message: 'Pedido arquivado',
            action: { label: 'Desfazer', onClick: () => toast({ message: 'Pedido de volta na fila' }) },
          })
        }
      >
        Arquivar pedido
      </Button.Root>
      <Button.Root
        appearance="outline"
        onClick={() =>
          toast({
            tone: 'danger',
            title: 'Não deu para salvar',
            message: 'A conexão caiu. Seus dados continuam aqui.',
          })
        }
      >
        Simular falha
      </Button.Root>
    </div>
  )
}
