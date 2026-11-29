import type { Html } from '@effect/ui/html'
import { NavigationLinks, Separator } from '@effect/ui-kit'

import type { SiteMessage } from '../site.ts'

const links = [
  { href: 'https://ui.effect.website', label: 'Website' },
  { href: 'https://github.com/Effect-TS/ui', label: 'GitHub' },
  { href: 'https://effect.website', label: 'Effect' },
]

export const Footer = (h: Html.H<SiteMessage>) =>
  h.footer.class('site-footer').children(
    Separator(h, {}),
    NavigationLinks(h, {
      key: 'footer',
      view: (navigationLinks) =>
        navigationLinks
          .root(h.nav.attr('aria-label', 'Footer'))
          .children(
            navigationLinks
              .list(h.ul.class('footer-links'))
              .children(
                links.map((link) =>
                  navigationLinks
                    .item(h.li.key(link.href))
                    .children(
                      navigationLinks
                        .link({ element: h.a.attr('href', link.href) })
                        .children(link.label)
                    )
                )
              )
          ),
    }),
    h.p
      .class('fine-print')
      .children(`© ${new Date().getFullYear()} Example site built with Effect UI`)
  )
