import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { AccordionDemo, AccordionDemoMessage } from './accordion-demo.ts'

describe('AccordionDemo story', () => {
  it.effect('starts closed and stores the questions the accordion reports open', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(AccordionDemo, {})
      assert.deepStrictEqual(s.model.open, [])
      s.send(AccordionDemoMessage.ToggledQuestions({ open: ['dark'] }))
      assert.deepStrictEqual(s.model.open, ['dark'])
    })
  )
})
