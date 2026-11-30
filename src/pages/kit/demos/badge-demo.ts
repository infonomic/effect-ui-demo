import type { Html } from '@effect/ui/html'

import { badgeClasses } from '@infonomic/uikit/classes/badge'

import { DemoPanel } from '../demo-panel.ts'

const intents = [
  'primary',
  'secondary',
  'noeffect',
  'success',
  'info',
  'warning',
  'danger',
] as const

/** A badge per intent. Static markup: a badge has no behaviour. */
export const BadgeDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'badge',
    title: 'Badge',
    description: 'A short label or count, one per intent, from badgeClasses.',
    children: [
      h.div
        .class('demo-row')
        .children(
          intents.map((intent) =>
            h.span.key(intent).class(badgeClasses({ intent })).children(intent)
          )
        ),
      h.p.children(
        'Inbox ',
        h.span
          .class(badgeClasses({ intent: 'danger' }))
          .attr('aria-label', '12 unread')
          .children('12')
      ),
    ],
  })
