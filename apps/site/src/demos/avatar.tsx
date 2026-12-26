import { Avatar } from 'afrodite'

export default function Demo() {
  return (
    <div className="flex items-center gap-3">
      {['Marina Duarte', 'Caio Nunes', 'Lia', undefined].map((name) => (
        <Avatar.Root key={name ?? 'unknown'}>
          <Avatar.Initials name={name} />
        </Avatar.Root>
      ))}
    </div>
  )
}
