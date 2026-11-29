import type { Html } from '@effect/ui/html'

import type { SiteMessage } from '../site.ts'

const features = [
  [
    'Components',
    'Each component is a small Elm Architecture program with its own Model, messages, update and view.',
  ],
  ['Effects as values', 'Commands and Subscriptions run side effects; update stays pure.'],
  [
    'Batteries included',
    'Typed routing, a query cache, server rendering, DevTools and test harnesses.',
  ],
  [
    'Headless kit',
    '@effect/ui-kit handles keyboard, focus and ARIA; you own the markup and styles.',
  ],
] as const

export const About = (h: Html.H<SiteMessage>) =>
  h.section
    .class('about')
    .attr('id', 'about')
    .attr('aria-labelledby', 'about-title')
    .children(
      h.h2.attr('id', 'about-title').children('About Effect UI'),
      h.p.children(
        'Effect UI is a frontend library built on Effect and the Elm Architecture. It is in public preview and still experimental.'
      ),
      h.ul
        .class('features')
        .children(
          features.map(([title, body]) =>
            h.li.key(title).children(h.h3.children(title), h.p.children(body))
          )
        )
    )
