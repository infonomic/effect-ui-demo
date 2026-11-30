import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { describe, it } from '@effect/vitest'

import { ModalDemo } from './modal-demo.ts'

const openModal = HtmlLocator.role('button', { name: 'Open a modal' })
const modalTitle = HtmlLocator.role('heading', { name: 'Styled by @infonomic/uikit' })
const close = HtmlLocator.role('button', { name: 'Close' })

describe('ModalDemo scene', () => {
  it.effect('opens the modal from its button and closes it from its own', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(ModalDemo, {})
      s.expect(modalTitle)
        .toBeAbsent()
        .click(openModal)
        .expect(modalTitle)
        .toHaveText(/uikit/)
        .click(close)
        .expect(modalTitle)
        .toBeAbsent()
    })
  )
})
