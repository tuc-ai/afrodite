import type { Ref } from 'react'

/**
 * react-hook-form's `register` writes `ref.value` straight on the element —
 * in `setValue`, `reset`, and when registering the default — with no event.
 * So the trigger can follow, the native gets one shared intermediate prototype
 * whose `value` setter notifies the owning component.
 *
 * A prototype, not `defineProperty` on the instance: the `<select>` has an
 * indexed getter (`select[0]`), and jsdom implements it as a Proxy that
 * refuses assignment to an own accessor — it would work in the browser and break in the test.
 */
const valueListeners = new WeakMap<HTMLSelectElement, (value: string) => void>()
let observedPrototype: HTMLSelectElement | undefined

export function watchValue(element: HTMLSelectElement, listener: (value: string) => void): void {
  valueListeners.set(element, listener)

  if (!observedPrototype) {
    const { get, set } = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value') ?? {}
    if (!get || !set) return
    observedPrototype = Object.create(HTMLSelectElement.prototype, {
      value: {
        configurable: true,
        enumerable: true,
        get(this: HTMLSelectElement) {
          return get.call(this)
        },
        set(this: HTMLSelectElement, next: string) {
          set.call(this, next)
          valueListeners.get(this)?.(get.call(this))
        },
      },
    }) as HTMLSelectElement
  }

  if (Object.getPrototypeOf(element) !== observedPrototype) Object.setPrototypeOf(element, observedPrototype)
}

export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === 'function') ref(value)
  else if (ref) ref.current = value
}
