import { Effect, Schema, Stream } from 'effect'
import { Command, Component, Head, Router, Subscription, UiSchema } from '@effect/ui'
import { Html, HtmlHead } from '@effect/ui/html'

import { AppBar } from './components/app-bar.ts'
import { Footer } from './components/footer.ts'
import { navIdOf } from './components/links.ts'
import { HomePage } from './pages/home-page.ts'
import { KitPage } from './pages/kit/kit-page.ts'
import { AppRoute } from './routes.ts'
import { ColorTheme, Theme } from './services/color-theme.ts'

export const SiteModel = Schema.Struct({
  route: AppRoute,
  // The location's #hash, for the nav highlight: `/#about` marks About.
  hash: Schema.String,
  // Mirrors the ColorTheme service, for the toggle's icon and name.
  theme: Theme,
})
export type SiteModel = typeof SiteModel.Type

export const SiteMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute, hash: Schema.String },
  ChangedTheme: { theme: Theme },
  PressedThemeToggle: {},
})
export type SiteMessage = typeof SiteMessage.Type

/** Applies and remembers a theme. Silent: the new theme comes back through `themeChanges`. */
export class ChooseTheme extends Command.Service<ChooseTheme>()('site/ChooseTheme', {
  args: { theme: Theme },
}) {
  static readonly layer = this.toLayer(
    Effect.gen(function* () {
      const colorTheme = yield* ColorTheme
      return ({ theme }) => colorTheme.choose(theme)
    })
  )
}

// The current theme, then each change: the reader's choice, or the OS setting's.
const themeChanges = Subscription.make(
  'theme',
  Stream.unwrap(ColorTheme.useSync(({ changes }) => changes)).pipe(
    Stream.map((theme) => SiteMessage.ChangedTheme({ theme }))
  )
)

/**
 * The root: it holds the route and picks the page. The first route arrives
 * through props, and each later one (including a `#hash`-only change, such as
 * following the About link) through the Router subscription. It also mirrors
 * the colour theme for the app bar's toggle.
 */
export const SiteNoDeps = Html.component({
  name: 'Site',
  props: Schema.Struct({ route: AppRoute }),
  model: SiteModel,
  message: SiteMessage,
}).make({
  // Light until the theme subscription reports the real theme, which it does at once.
  init: ($) => ({ route: $.props.route, hash: '', theme: 'light' }),
  update: {
    ChangedRoute: ($, { route, hash }) => $.evolve({ route, hash }),
    ChangedTheme: ($, { theme }) => $.evolve({ theme }),
    PressedThemeToggle: ($) =>
      $.run(ChooseTheme.make({ theme: $.model.theme === 'dark' ? 'light' : 'dark' })),
  },
  subscriptions: ({ model }) => [
    Router.subscription(AppRoute, model.route, (route, location) =>
      SiteMessage.ChangedRoute({ route, hash: location.hash })
    ),
    themeChanges,
  ],
  head: () => [Head.titleTemplate((title) => `${title} · Effect UI example`), HtmlHead.lang('en')],
  view: (h, model) =>
    h.div.class('page').children(
      AppBar(h, {
        current: navIdOf(model.route, model.hash),
        theme: model.theme,
        onToggleTheme: SiteMessage.PressedThemeToggle(),
      }),
      h.main.children(
        AppRoute.match(model.route, {
          Home: (route) => HomePage(h, { key: AppRoute.printPath(route) }),
          Kit: (route) => KitPage(h, { key: AppRoute.printPath(route) }),
          NotFound: () =>
            h.section
              .class('not-found')
              .children(
                h.h1.children('Page not found'),
                h.p.children(h.a.attr('href', '/').children('Back to the home page'))
              ),
        })
      ),
      Footer(h)
    ),
})

/** The root with the Command it runs. `ColorTheme` comes from the entry module. */
export const Site = SiteNoDeps.pipe(Component.provide(ChooseTheme.layer))
