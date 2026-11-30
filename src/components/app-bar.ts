import type { Html } from '@effect/ui/html'
import { NavigationLinks } from '@effect/ui-kit'

import { type NavId, navLinks } from './links.ts'
import { Button } from './ui/button.ts'
import { MoonIcon, SunIcon } from './ui/theme-icon.ts'
import type { Theme } from '../services/color-theme.ts'

export interface AppBarOptions<M> {
  readonly current: NavId | null
  readonly theme: Theme
  readonly onToggleTheme: M
}

export const AppBar = <M>(h: Html.H<M>, { current, theme, onToggleTheme }: AppBarOptions<M>) =>
  h.header.class('app-bar').children(
    // Branding: the Effect logo, drawn by CSS as a mask so it takes the text
    // colour in both themes, and a superscript "Demo", so the site doesn't
    // read as Effect's own. The link is named for screen readers.
    h.a
      .class('brand')
      .attr('href', '/')
      .attr('aria-label', 'Effect UI demo, home')
      .children(
        h.span.class('brand-logo').attr('aria-hidden', 'true'),
        h.sup.class('brand-tag').attr('aria-hidden', 'true').children('Demo')
      ),
    h.div.class('app-bar-end').children(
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
      }),
      // The icon shows the theme a press switches to; the name says it too.
      Button(h, {
        variant: 'text',
        intent: 'noeffect',
        size: 'sm',
        shape: 'square',
        onPress: onToggleTheme,
      })
        .class('theme-toggle')
        .attr('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
        // Both icons are drawn; CSS shows one from the class on <html>, so the
        // right icon is there from first paint, before the theme is reported.
        .children(
          h.span.class('theme-icon-slot theme-icon-sun').children(SunIcon(h)),
          h.span.class('theme-icon-slot theme-icon-moon').children(MoonIcon(h))
        )
    )
  )
