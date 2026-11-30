import type { Html } from '@effect/ui/html'
import { NavigationLinks } from '@effect/ui-kit'

import { type NavId, navLinks } from './links.ts'

export const AppBar = <M>(h: Html.H<M>, current: NavId | null) =>
  h.header.class('app-bar').children(
    // Branding: the Effect logo, drawn by CSS as a mask so it takes the text
    // colour in both themes. The link is named for screen readers.
    h.a
      .class('brand')
      .attr('href', '/')
      .attr('aria-label', 'Effect UI home')
      .children(h.span.class('brand-logo').attr('aria-hidden', 'true')),
    NavigationLinks(h, {
      key: 'main',
      view: (navigationLinks) =>
        navigationLinks.root(h.nav.attr('aria-label', 'Main')).children(
          navigationLinks.list(h.ul.class('nav-list')).children(
            navLinks.map((link) =>
              navigationLinks.item(h.li.key(link.id)).children(
                navigationLinks
                  .link({
                    element: h.a.class('nav-link').attr('href', link.href),
                    active: link.id === current,
                  })
                  .children(link.label)
              )
            )
          )
        ),
    })
  )
