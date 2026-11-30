import { Html } from '@effect/ui/html'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { ToastProvider } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { toastClasses } from '@infonomic/uikit/classes/toast'

import { Toasts, toastIntent } from './toast.ts'

const close = HtmlLocator.role('button', { name: 'Close' })
const header = Locator.attr('class', toastClasses.header)

// The provider's Model holds its toasts, each with the kit's transition and
// measured height. Starting from a toast already shown starts no timer.
const showing = (toast: { readonly id: string } & Record<string, string>) => (model: object) => ({
  ...model,
  toasts: [{ ...toast, transition: 'shown', height: 0 }],
})

// The real kit provider, drawn by `Toasts`. `start` leaves the kit's own
// mounts, which track the viewport and each toast's height, unchecked.
describe('Toasts scene', () => {
  it('draws a toast with its title, description and close button, and no meta', () => {
    const s = HtmlScene.start(
      ToastProvider,
      {},
      { elements: Html, view: (toastProvider, h) => Toasts(h, toastProvider) }
    )
    s.given(showing({ id: 't1', type: 'error', title: 'Upload failed', description: 'Too large.' }))
      .expect(Locator.text('Upload failed'))
      .toHaveAttribute('class', /\binfonomic-toast-title\b/)
      .expect(Locator.text('Too large.'))
      .toHaveAttribute('class', /\binfonomic-toast-description\b/)
      .expect(close)
      .toHaveAttribute('class', /\binfonomic-toast-close\b/)
      .expect(close)
      .toHaveAttribute('class', /\binfonomic-button-danger\b/)
      .expect(Locator.tag('time'))
      .toBeAbsent()
  })

  it('puts the meta beside the close button, in the header', () => {
    const s = HtmlScene.start(
      ToastProvider,
      {},
      {
        elements: Html,
        view: (toastProvider, h) =>
          Toasts(h, toastProvider, { meta: (toast) => h.time.children(`posted ${toast.id}`) }),
      }
    )
    s.given(showing({ id: 't1', title: 'Saved' }))
      .expect(Locator.inside(header, Locator.tag('time')))
      .toHaveText('posted t1')
      .expect(Locator.inside(header, close))
      .toHaveAttribute('aria-label', 'Close')
  })
})

describe('toastIntent', () => {
  it('passes the uikit intents through, draws error as danger, and anything else as info', () => {
    const cases = [
      ['success', 'success'],
      ['warning', 'warning'],
      ['error', 'danger'],
      ['loading', 'info'],
      [undefined, 'info'],
    ] as const
    for (const [type, intent] of cases) {
      if (toastIntent(type) !== intent) throw new Error(`${type} drew as ${toastIntent(type)}`)
    }
  })
})
