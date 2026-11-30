import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { TooltipDemo, TooltipDemoMessage } from './tooltip-demo.ts'

describe('TooltipDemo story', () => {
  it.effect('opens the tooltip a trigger asks for, and closes only that one', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(TooltipDemo, {})
      assert.isNull(s.model.open)
      s.send(TooltipDemoMessage.RequestedOpenTooltip({ id: 'bold' }))
      assert.strictEqual(s.model.open, 'bold')
      // The group moved on to Italic: Bold's late close leaves Italic open.
      s.send(TooltipDemoMessage.RequestedOpenTooltip({ id: 'italic' }))
      s.send(TooltipDemoMessage.RequestedCloseTooltip({ id: 'bold' }))
      assert.strictEqual(s.model.open, 'italic')
      s.send(TooltipDemoMessage.RequestedCloseTooltip({ id: 'italic' }))
      assert.isNull(s.model.open)
    })
  )
})
