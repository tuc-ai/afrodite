import { IconButton } from 'afrodite'
import { Download, Pencil, Trash2 } from 'afrodite/icons'

export default function Demo() {
  return (
    <div className="flex items-center gap-3">
      <IconButton.Root label="Editar" appearance="outline" palette="neutral">
        <Pencil className="size-5" />
      </IconButton.Root>
      <IconButton.Root label="Excluir" appearance="ghost" palette="danger">
        <Trash2 className="size-5" />
      </IconButton.Root>
      <IconButton.Expanding label="Baixar planilha" icon={<Download className="size-5" />} />
    </div>
  )
}
