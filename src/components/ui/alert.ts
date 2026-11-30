import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { alertClasses } from '@infonomic/uikit/classes/alert'

import { type IconIntent, IntentIcon } from './intent-icon.ts'

export interface AlertOptions<M> {
  readonly key?: string
  /** The intent: its colours and status icon. */
  readonly intent: IconIntent
  /** A title above the body, beside the icon. Without one, the icon sits beside the body. */
  readonly title?: string
  readonly body: View.Input<M>
  /**
   * `alert` or `status`, for an alert that appears while the page is open, so
   * assistive technology announces it. Left out, an alert that was on the page
   * from the start carries no live-region role.
   */
  readonly role?: 'alert' | 'status'
}

/**
 * An @infonomic/uikit alert, laid out as the uikit's React Alert lays it out:
 * the intent's status icon, an optional title, and the body.
 */
export const Alert = <M>(h: Html.H<M>, options: AlertOptions<M>) => {
  const root = h.div.class(alertClasses.root({ intent: options.intent })).attr('role', options.role)
  const keyed = options.key === undefined ? root : root.key(options.key)
  return keyed.children(
    options.title === undefined
      ? [
          IntentIcon(h, options.intent, alertClasses.icon),
          h.div.class(alertClasses.content).children(options.body),
        ]
      : [
          h.div
            .class(alertClasses.withTitle)
            .children(
              h.div
                .class(alertClasses.header)
                .children(
                  IntentIcon(h, options.intent, alertClasses.icon),
                  h.div.class(alertClasses.title).children(h.span.children(options.title))
                ),
              h.div.class(alertClasses.content).children(options.body)
            ),
        ]
  )
}
