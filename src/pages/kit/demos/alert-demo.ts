import type { Html } from '@effect/ui/html'

import { alertClasses } from '@infonomic/uikit/classes/alert'

import { IntentIcon } from '../../../components/ui/intent-icon.ts'
import { DemoPanel } from '../demo-panel.ts'

const alerts = [
  { intent: 'info', title: null, body: 'A new snapshot of Effect UI is available.' },
  { intent: 'success', title: 'Saved', body: 'Your changes were saved.' },
  { intent: 'warning', title: null, body: 'Effect UI is experimental: its API can change.' },
  { intent: 'danger', title: 'Build failed', body: 'Two type errors in src/site.ts.' },
] as const

/**
 * One alert per intent, with and without a title. Static markup: these are
 * on the page from the start, so they carry no live-region role.
 */
export const AlertDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'alert',
    span: 'wide',
    title: 'Alert',
    description: 'Intents from alertClasses, laid out as the React Alert lays them out.',
    children: [
      h.div.class('demo-alerts').children(
        alerts.map((alert) =>
          h.div
            .key(alert.intent)
            .class(alertClasses.root({ intent: alert.intent }))
            .children(
              alert.title === null
                ? [
                    IntentIcon(h, alert.intent, alertClasses.icon),
                    h.div.class(alertClasses.content).children(alert.body),
                  ]
                : [
                    h.div
                      .class(alertClasses.withTitle)
                      .children(
                        h.div
                          .class(alertClasses.header)
                          .children(
                            IntentIcon(h, alert.intent, alertClasses.icon),
                            h.div.class(alertClasses.title).children(h.span.children(alert.title))
                          ),
                        h.div.class(alertClasses.content).children(alert.body)
                      ),
                  ]
            )
        )
      ),
    ],
  })
