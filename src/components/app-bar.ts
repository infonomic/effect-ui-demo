import type { Html } from '@effect/ui/html'
import { NavigationLinks } from '@effect/ui-kit'

import { sections } from './links.ts'
import type { Section, SiteMessage } from '../site.ts'

export const AppBar = (h: Html.H<SiteMessage>, current: Section) =>
  h.header.class('app-bar').children(
    h.a.class('brand').attr('href', '#home').children('Effect UI'),
    NavigationLinks(h, {
      key: 'main',
      view: (navigationLinks) =>
        navigationLinks.root(h.nav.attr('aria-label', 'Main')).children(
          navigationLinks.list(h.ul.class('nav-list')).children(
            sections.map((section) =>
              navigationLinks.item(h.li.key(section.id)).children(
                navigationLinks
                  .link({
                    element: h.a.class('nav-link').attr('href', `#${section.id}`),
                    active: section.id === current,
                  })
                  .children(section.label)
              )
            )
          )
        ),
    })
  )
