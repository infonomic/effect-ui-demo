import './toast-demo.css'

import { Clock, Effect, Schema } from 'effect'
import { Command, UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { ToastProvider } from '@effect/ui-kit'

import { Button } from '../../../components/ui/button.ts'
import { Toaster } from '../../../components/ui/toast.ts'
import { DemoPanel } from '../demo-panel.ts'

export const ToastIntent = Schema.Literals(['success', 'info', 'warning', 'danger'])
export type ToastIntent = typeof ToastIntent.Type

const content: Record<ToastIntent, { readonly title: string; readonly description: string }> = {
  success: { title: 'Saved', description: 'Your changes are safe.' },
  info: { title: 'Heads up', description: 'A new snapshot of Effect UI is out.' },
  warning: { title: 'Almost full', description: 'The demo storage is at 90%.' },
  danger: { title: 'Upload failed', description: 'The file was larger than 10 MB.' },
}

export const ToastButtonsModel = Schema.Struct({ posted: Schema.Number })
export type ToastButtonsModel = typeof ToastButtonsModel.Type

export const ToastButtonsMessage = UiSchema.TaggedEnum({
  PressedShowToast: { intent: ToastIntent },
  CompletedReadPostTime: { intent: ToastIntent, at: Schema.Number },
})
export type ToastButtonsMessage = typeof ToastButtonsMessage.Type

export const ToastButtonsEvents = UiSchema.TaggedEnum({
  Posted: { id: Schema.String, at: Schema.Number },
})
export type ToastButtonsEvents = typeof ToastButtonsEvents.Type

/**
 * Reads the time a toast is posted at, for the time in its header. `update`
 * stays pure, and a test resolves the Command with a fixed time.
 */
export const ReadPostTime = Command.make(
  'ReadPostTime',
  { args: { intent: ToastIntent } },
  ({ intent }) =>
    Clock.currentTimeMillis.pipe(
      Effect.map((at) => ToastButtonsMessage.CompletedReadPostTime({ intent, at }))
    )
)

/**
 * The buttons that post toasts. Any component below a `ToastProvider` can
 * post with `$.send(ToastProvider, ...)`; each toast gets a fresh id so it
 * stacks rather than replacing the last one. The toast data has no field for
 * a time, so `Posted` tells the demo when each toast went up.
 */
export const ToastButtons = Html.component({
  name: 'ToastButtons',
  model: ToastButtonsModel,
  message: ToastButtonsMessage,
  events: ToastButtonsEvents,
}).make({
  init: () => ({ posted: 0 }),
  update: {
    PressedShowToast: ($, { intent }) => $.run(ReadPostTime.make({ intent })),
    CompletedReadPostTime: ($, { intent, at }) => {
      const id = `toast-${$.model.posted + 1}`
      return $.evolve({ posted: (n) => n + 1 })
        .send(ToastProvider, {
          _tag: 'RequestedAdd',
          toast: { id, type: intent, ...content[intent] },
        })
        .emit(ToastButtonsEvents.Posted({ id, at }))
    },
  },
  view: (h) =>
    h.div.class('demo-row').children(
      ToastIntent.literals.map((intent) =>
        Button(h, {
          intent,
          variant: 'outlined',
          size: 'sm',
          onPress: ToastButtonsMessage.PressedShowToast({ intent }),
        })
          .key(intent)
          .children(content[intent].title)
      )
    ),
})

// As the React Toast shows it: "10:42 AM".
const timeFormat = new Intl.DateTimeFormat('default', {
  hour12: true,
  hour: 'numeric',
  minute: 'numeric',
})

export const ToastDemoModel = Schema.Struct({
  // When each toast was posted, by toast id.
  postedAt: Schema.Record(Schema.String, Schema.Number),
})
export type ToastDemoModel = typeof ToastDemoModel.Type

export const ToastDemoMessage = UiSchema.TaggedEnum({
  PostedToast: { id: Schema.String, at: Schema.Number },
})
export type ToastDemoMessage = typeof ToastDemoMessage.Type

/**
 * The Toaster adapter, with the time each toast was posted beside its close
 * button. The provider is inside the demo, so nothing above it needs one.
 */
export const ToastDemo = Html.component({
  name: 'ToastDemo',
  model: ToastDemoModel,
  message: ToastDemoMessage,
}).make({
  init: () => ({ postedAt: {} }),
  update: {
    PostedToast: ($, { id, at }) => $.evolve({ postedAt: (times) => ({ ...times, [id]: at }) }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'toast',
      title: 'Toast',
      description:
        'Each button posts a toast. Hover the stack to pause the timers; Escape closes the focused one.',
      children: [
        Toaster(h, {
          limit: 3,
          meta: (toast) => {
            const at = model.postedAt[toast.id]
            return at === undefined
              ? null
              : h.time
                  .class('toast-time')
                  .attr('datetime', new Date(at).toISOString())
                  .children(timeFormat.format(at))
          },
          children: [
            ToastButtons(h, {
              onEmit: { Posted: ({ id, at }) => ToastDemoMessage.PostedToast({ id, at }) },
            }),
          ],
        }),
      ],
    }),
})
