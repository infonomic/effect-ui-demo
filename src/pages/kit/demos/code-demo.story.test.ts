import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { CodeDemo, CodeDemoMessage, CopyCode, WaitBeforeResetCopied } from './code-demo.ts'

describe('CodeDemo story', () => {
  it.effect('copies a file, shows "Copied", then clears it after the wait', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(CodeDemo, {})
      s.send(CodeDemoMessage.PressedCopyCode({ file: 'button' })).expectExact(CopyCode)
      const args = s.pending[0]?.command.args as { readonly file: string; readonly text: string }
      assert.strictEqual(args.file, 'button')
      assert.match(args.text, /export const Button/)
      s.resolve(CopyCode, CodeDemoMessage.SucceededCopyCode({ file: 'button' }))
      assert.strictEqual(s.model.copied, 'button')
      s.resolve(
        WaitBeforeResetCopied,
        CodeDemoMessage.CompletedWaitBeforeResetCopied({ file: 'button' })
      )
      assert.isNull(s.model.copied)
    })
  )

  it.effect('keeps the mark of a newer copy when an older wait ends', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(CodeDemo, {})
      s.given({ file: 'button', copied: 'tabs-demo' })
      s.send(CodeDemoMessage.CompletedWaitBeforeResetCopied({ file: 'button' }))
      assert.strictEqual(s.model.copied, 'tabs-demo')
    })
  )

  it.effect('clears the mark when the clipboard refuses', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(CodeDemo, {})
      s.given({ file: 'button', copied: 'button' })
      s.send(CodeDemoMessage.FailedCopyCode({ file: 'button' }))
      assert.isNull(s.model.copied)
    })
  )
})
