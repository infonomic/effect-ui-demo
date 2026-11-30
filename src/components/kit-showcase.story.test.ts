import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { KitShowcase, KitShowcaseMessage } from './kit-showcase.ts'

describe('KitShowcase story', () => {
  it.effect('starts on the first tab with every question and the dialog closed', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(KitShowcase, {})
      assert.deepStrictEqual(s.model, { tab: 'behaviour', openQuestions: [], dialogOpen: false })
    })
  )

  it.effect('stores the tab and the open questions the kit components report', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(KitShowcase, {})
      s.send(KitShowcaseMessage.SelectedShowcaseTab({ value: 'layers' }))
      s.send(KitShowcaseMessage.ToggledFaq({ open: ['dark'] }))
      assert.strictEqual(s.model.tab, 'layers')
      assert.deepStrictEqual(s.model.openQuestions, ['dark'])
    })
  )

  it.effect('opens the dialog, and closes it from its button or a dismissal', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(KitShowcase, {})
      s.send(KitShowcaseMessage.PressedOpenDialog())
      assert.isTrue(s.model.dialogOpen)
      s.send(KitShowcaseMessage.PressedCloseDialog())
      assert.isFalse(s.model.dialogOpen)
      s.given({ tab: 'behaviour', openQuestions: [], dialogOpen: true })
      s.send(KitShowcaseMessage.RequestedCloseDialog())
      assert.isFalse(s.model.dialogOpen)
    })
  )
})
