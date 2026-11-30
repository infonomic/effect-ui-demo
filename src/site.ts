import { Schema } from 'effect'
import { Head, Router, UiSchema } from '@effect/ui'
import { Html, HtmlHead } from '@effect/ui/html'

import { AppBar } from './components/app-bar.ts'
import { Footer } from './components/footer.ts'
import { navIdOf } from './components/links.ts'
import { HomePage } from './pages/home-page.ts'
import { KitPage } from './pages/kit/kit-page.ts'
import { AppRoute } from './routes.ts'

export const SiteModel = Schema.Struct({
  route: AppRoute,
  // The location's #hash, for the nav highlight: `/#about` marks About.
  hash: Schema.String,
})
export type SiteModel = typeof SiteModel.Type

export const SiteMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute, hash: Schema.String },
})
export type SiteMessage = typeof SiteMessage.Type

/**
 * The root: it holds the route and picks the page. The first route arrives
 * through props, and each later one (including a `#hash`-only change, such as
 * following the About link) through the Router subscription.
 */
export const Site = Html.component({
  name: 'Site',
  props: Schema.Struct({ route: AppRoute }),
  model: SiteModel,
  message: SiteMessage,
}).make({
  init: ($) => ({ route: $.props.route, hash: '' }),
  update: {
    ChangedRoute: ($, { route, hash }) => $.evolve({ route, hash }),
  },
  subscriptions: ({ model }) => [
    Router.subscription(AppRoute, model.route, (route, location) =>
      SiteMessage.ChangedRoute({ route, hash: location.hash })
    ),
  ],
  head: () => [Head.titleTemplate((title) => `${title} · Effect UI example`), HtmlHead.lang('en')],
  view: (h, model) =>
    h.div.class('page').children(
      AppBar(h, navIdOf(model.route, model.hash)),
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
