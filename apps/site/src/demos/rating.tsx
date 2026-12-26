import { Rating } from 'afrodite'

export default function Demo() {
  return (
    <Rating.Root value={4.5} label="Nota 4,5 de 5">
      <Rating.Count>4,5 (212 avaliações)</Rating.Count>
    </Rating.Root>
  )
}
