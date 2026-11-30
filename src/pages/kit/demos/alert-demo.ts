import type { Html } from '@effect/ui/html'

import { Alert } from '../../../components/ui/alert.ts'
import { DemoPanel } from '../demo-panel.ts'

const alerts = [
  { intent: 'info', body: 'A new snapshot of Effect UI is available.' },
  { intent: 'success', title: 'Saved', body: 'Your changes were saved.' },
  { intent: 'warning', body: 'Effect UI is experimental: its API can change.' },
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
      h.div
        .class('demo-alerts')
        .children(alerts.map((alert) => Alert(h, { key: alert.intent, ...alert }))),
    ],
  })
