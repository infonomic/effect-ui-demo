import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { CopyInstall, HomePage, HomePageMessage } from './home-page.ts'

describe('HomePage story', () => {
  it.effect('numbers each message and keeps the latest four, newest first', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(HomePage, {})
      for (let i = 0; i < 6; i++) s.send(HomePageMessage.ToggledInstall())
      assert.strictEqual(s.model.handled, 6)
      assert.deepStrictEqual(
        s.model.log.map((entry) => entry.n),
        [6, 5, 4, 3]
      )
      assert.deepInclude(s.model.log[0], {
        n: 6,
        message: 'ToggledInstall',
        note: 'installOpen: false',
        sender: 'a press',
        changed: 'installOpen',
        installOpen: false,
        copied: false,
      })
    })
  )

  it.effect('logs a copy as the press, then the Command result', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(HomePage, {})
      s.send(HomePageMessage.PressedCopyInstall()).expectExact(CopyInstall)
      s.resolve(CopyInstall, HomePageMessage.FailedCopyInstall())
      assert.deepStrictEqual(
        s.model.log.map((entry) => entry.message),
        ['FailedCopyInstall', 'PressedCopyInstall']
      )
      assert.isFalse(s.model.copied)
    })
  )
})
