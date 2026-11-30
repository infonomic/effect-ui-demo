import './toast-demo.css'

import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { ToastProvider } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { toastClasses } from '@infonomic/uikit/classes/toast'

import { Button } from '../../../components/ui/button.ts'
import { CloseIcon, IntentIcon } from '../../../components/ui/intent-icon.ts'
import { DemoPanel } from '../demo-panel.ts'

export const ToastIntent = Schema.Literals(['success', 'info', 'warning', 'danger'])
export type ToastIntent = typeof ToastIntent.Type
const isToastIntent = Schema.is(ToastIntent)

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
})
export type ToastButtonsMessage = typeof ToastButtonsMessage.Type

/**
 * The buttons that post toasts. Any component below a `ToastProvider` can
 * post with `$.send(ToastProvider, ...)`; each toast gets a fresh id so it
 * stacks rather than replacing the last one.
 */
export const ToastButtons = Html.component({
  name: 'ToastButtons',
  model: ToastButtonsModel,
  message: ToastButtonsMessage,
}).make({
  init: () => ({ posted: 0 }),
  update: {
    PressedShowToast: ($, { intent }) =>
      $.evolve({ posted: (n) => n + 1 }).send(ToastProvider, {
        _tag: 'RequestedAdd',
        toast: { id: `toast-${$.model.posted + 1}`, type: intent, ...content[intent] },
      }),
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

/**
 * The Effect kit ToastProvider with the uikit Toast anatomy, in the bottom
 * right corner. The provider is inside the demo, so nothing above it needs
 * one.
 */
export const ToastDemo = Html.component({
  name: 'ToastDemo',
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    DemoPanel(h, {
      id: 'toast',
      title: 'Toast',
      description:
        'Each button posts a toast. Hover the stack to pause the timers; Escape closes the focused one.',
      children: [
        ToastProvider(h, {
          props: { limit: 3 },
          view: (toastProvider) =>
            h.div.children(
              ToastButtons(h, {}),
              toastProvider
                .viewport(
                  h.div.class(
                    `${toastClasses.viewport({ position: 'bottom-right' })} toast-viewport`
                  )
                )
                .children(
                  toastProvider.toasts.map((toast) => {
                    const intent = isToastIntent(toast.type) ? toast.type : 'success'
                    return toastProvider
                      .root({ element: h.div.class(toastClasses.root), toast })
                      .children(
                        toastProvider
                          .content({ element: h.div.class(toastClasses.content), toast })
                          .children(
                            // The title shares the header row with the close
                            // button. The React Toast shows the time there; with
                            // no time, a row of its own would push the title down.
                            h.div.class(toastClasses.header).children(
                              toastProvider
                                .title({ element: h.div.class(toastClasses.title), toast })
                                .children(IntentIcon(h, intent), toast.title ?? ''),
                              toastProvider
                                .close({
                                  element: h.button.class(
                                    `${buttonClasses({ intent, variant: 'filled', size: 'sm' })} ${toastClasses.close}`
                                  ),
                                  toast,
                                })
                                .attr('aria-label', 'Close')
                                .children(CloseIcon(h))
                            ),
                            toastProvider
                              .description({
                                element: h.div.class(toastClasses.description),
                                toast,
                              })
                              .children(toast.description ?? '')
                          )
                      )
                  })
                )
            ),
        }),
      ],
    }),
})
