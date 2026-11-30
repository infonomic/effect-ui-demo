import type { Html } from '@effect/ui/html'
import { NavigationLinks, Separator } from '@effect/ui-kit'

// Effect's own sites, labelled as theirs.
const links = [
  { href: 'https://ui.effect.website', label: 'Effect UI' },
  { href: 'https://github.com/Effect-TS/ui', label: 'Effect UI on GitHub' },
  { href: 'https://effect.website', label: 'Effect' },
]

const INFONOMIC = 'https://infonomic.io'
const REPOSITORY = 'https://github.com/infonomic/effect-ui-demo'

export const Footer = <M>(h: Html.H<M>) =>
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
      .class('made-by')
      .children(
        'Made with ❤️ by ',
        h.a.attr('href', INFONOMIC).children('Infonomic'),
        '. The source is on ',
        h.a.attr('href', REPOSITORY).children('GitHub'),
        '.'
      ),
    // Who this is, and who it is not: the demo is ours, the library is theirs.
    h.p
      .class('fine-print')
      .children(
        'An independent demo, not affiliated with or endorsed by Effect. Effect UI, the Effect name and the Effect logo belong to the Effect team, and the credit for the library is theirs.'
      )
  )
