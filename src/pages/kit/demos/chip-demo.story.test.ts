import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { ChipDemo, ChipDemoMessage } from './chip-demo.ts'

describe('ChipDemo story', () => {
  it.effect('adds and removes filters as the toggles report', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(ChipDemo, {})
      assert.deepStrictEqual(s.model.selected, ['headless'])
      s.send(ChipDemoMessage.ToggledFilter({ id: 'typed', pressed: true }))
      assert.deepStrictEqual(s.model.selected, ['headless', 'typed'])
      s.send(ChipDemoMessage.ToggledFilter({ id: 'typed', pressed: true }))
      assert.deepStrictEqual(s.model.selected, ['headless', 'typed'])
      s.send(ChipDemoMessage.ToggledFilter({ id: 'headless', pressed: false }))
      assert.deepStrictEqual(s.model.selected, ['typed'])
    })
  )
})
