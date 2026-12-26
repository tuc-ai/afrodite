import { Skeleton } from 'afrodite'

export default function Demo() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4" aria-hidden>
      <Skeleton.Root className="size-12 rounded-full" />
      <div className="grid flex-1 gap-2">
        <Skeleton.Root className="h-4 w-3/5" />
        <Skeleton.Root className="h-3 w-4/5" />
      </div>
    </div>
  )
}
