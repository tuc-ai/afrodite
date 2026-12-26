import '@testing-library/jest-dom/vitest'
import { expect } from 'vitest'
import * as matchers from 'vitest-axe/matchers'

expect.extend(matchers)

// jsdom has no top layer. This is what the tests read of it: open, focus in, Escape, focus back. The real one is tried
// in the browser.
const dialog = HTMLDialogElement.prototype
const openers = new WeakMap<HTMLDialogElement, Element | null>()
dialog.showModal = function () {
  openers.set(this, document.activeElement)
  this.open = true
  this.tabIndex = -1
  const first = this.querySelector<HTMLElement>('button, input, select, textarea, a[href], [tabindex="0"]')
  ;(first ?? this).focus()
}
dialog.close = function () {
  this.open = false
  const opener = openers.get(this)
  if (opener instanceof HTMLElement) opener.focus()
}
document.addEventListener('keydown', (event) => {
  const open = [...document.querySelectorAll('dialog[open]')].at(-1)
  if (event.key === 'Escape' && !event.defaultPrevented)
    open?.dispatchEvent(new Event('cancel', { cancelable: true }))
})
HTMLElement.prototype.showPopover ??= () => {}
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
})) as unknown as typeof matchMedia

// jsdom hides every `[popover]` and never matches `:popover-open`: here an open layer is one that is in the document.
const style = document.createElement('style')
style.textContent = '[popover] { display: block !important; }'
document.head.append(style)
