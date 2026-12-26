'use client'

import { type FC, useEffect, useSyncExternalStore } from 'react'

/**
 * Botão clicado não desenha espera própria: cada `<Busy />` montado (o `Button.Root`
 * em `loading` monta um) acende o overlay global, que lê `useBusy()`. Desmontou, apagou —
 * não há `setBusy(false)` para esquecer.
 */
let count = 0
const listeners = new Set<() => void>()

const emit = () => {
  for (const listener of listeners) listener()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useBusy = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => count > 0,
    () => false,
  )

export const Busy: FC = () => {
  useEffect(() => {
    count += 1
    emit()
    return () => {
      count -= 1
      emit()
    }
  }, [])

  return null
}
