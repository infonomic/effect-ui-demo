import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { ToastProvider } from '@effect/ui-kit'
import { assert, describe, it } from '@effect/vitest'

import { ToastButtons, ToastButtonsMessage } from './toast-demo.ts'

describe('ToastButtons story', () => {
  it.effect('posts a toast with a fresh id and the intent as its type', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(ToastButtons, {})
      s.send(ToastButtonsMessage.PressedShowToast({ intent: 'warning' })).sent(ToastProvider, {
        _tag: 'RequestedAdd',
        toast: {
          id: 'toast-1',
          type: 'warning',
          title: 'Almost full',
          description: 'The demo storage is at 90%.',
        },
      })
      s.send(ToastButtonsMessage.PressedShowToast({ intent: 'danger' })).sent(ToastProvider, {
        _tag: 'RequestedAdd',
        toast: {
          id: 'toast-2',
          type: 'danger',
          title: 'Upload failed',
          description: 'The file was larger than 10 MB.',
        },
      })
      assert.strictEqual(s.model.posted, 2)
    })
  )
})
