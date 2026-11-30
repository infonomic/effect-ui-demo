import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { ToastProvider } from '@effect/ui-kit'
import { assert, describe, it } from '@effect/vitest'

import {
  ReadPostTime,
  ToastButtons,
  ToastButtonsEvents,
  ToastButtonsMessage,
  ToastDemo,
  ToastDemoMessage,
} from './toast-demo.ts'

// A fixed post time, so nothing reads the real clock.
const at = Date.UTC(2026, 10, 30, 9, 41)

describe('ToastButtons story', () => {
  it.effect('reads the time, then posts a toast with a fresh id and reports it', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(ToastButtons, {})
      s.send(ToastButtonsMessage.PressedShowToast({ intent: 'warning' })).expectExact(ReadPostTime)
      s.resolve(ReadPostTime, ToastButtonsMessage.CompletedReadPostTime({ intent: 'warning', at }))
        .sent(ToastProvider, {
          _tag: 'RequestedAdd',
          toast: {
            id: 'toast-1',
            type: 'warning',
            title: 'Almost full',
            description: 'The demo storage is at 90%.',
          },
        })
        .emitted(ToastButtonsEvents.Posted({ id: 'toast-1', at }))
      s.send(ToastButtonsMessage.PressedShowToast({ intent: 'danger' }))
      s.resolve(
        ReadPostTime,
        ToastButtonsMessage.CompletedReadPostTime({ intent: 'danger', at: at + 60_000 })
      )
        .sent(ToastProvider, {
          _tag: 'RequestedAdd',
          toast: {
            id: 'toast-2',
            type: 'danger',
            title: 'Upload failed',
            description: 'The file was larger than 10 MB.',
          },
        })
        .emitted(ToastButtonsEvents.Posted({ id: 'toast-2', at: at + 60_000 }))
      assert.strictEqual(s.model.posted, 2)
    })
  )
})

describe('ToastDemo story', () => {
  it.effect('keeps the post time of each toast, by id', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(ToastDemo, {})
      s.send(ToastDemoMessage.PostedToast({ id: 'toast-1', at }))
      s.send(ToastDemoMessage.PostedToast({ id: 'toast-2', at: at + 60_000 }))
      assert.deepStrictEqual(s.model.postedAt, { 'toast-1': at, 'toast-2': at + 60_000 })
    })
  )
})
