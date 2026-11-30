import { Schema, Stream } from 'effect'
import { Head, Subscription, UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { About } from './components/about.ts'
import { AppBar } from './components/app-bar.ts'
import { Footer } from './components/footer.ts'
import { Hero } from './components/hero.ts'
import { KitShowcase } from './components/kit-showcase.ts'
import { LocationHash } from './services/location-hash.ts'

export const Section = Schema.Literals(['home', 'about', 'kit'])
export type Section = typeof Section.Type

export const SiteModel = Schema.Struct({
  section: Section,
  installOpen: Schema.Boolean,
})

export const SiteMessage = UiSchema.TaggedEnum({
  SelectedSection: { section: Section },
  ToggledInstall: {},
})
export type SiteMessage = typeof SiteMessage.Type

const isSection = Schema.is(Section)
const toSection = (hash: string): Section => {
  const id = hash.slice(1)
  return isSection(id) ? id : 'home'
}

// Follows the URL hash: nav clicks, the Back button and links all change it.
const hashSection = Subscription.make(
  'hash',
  Stream.unwrap(LocationHash.useSync(({ changes }) => changes)).pipe(
    Stream.map((hash) => SiteMessage.SelectedSection({ section: toSection(hash) }))
  )
)

export const Site = Html.component({
  name: 'Site',
  model: SiteModel,
  message: SiteMessage,
}).make({
  init: () => ({ section: 'home', installOpen: false }),
  update: {
    SelectedSection: ($, { section }) => $.evolve({ section }),
    ToggledInstall: ($) => $.evolve({ installOpen: (open) => !open }),
  },
  subscriptions: () => [hashSection],
  head: () => [Head.title('Effect UI example')],
  view: (h, model) =>
    h.div
      .class('page')
      .children(
        AppBar(h, model.section),
        h.main.children(Hero(h, model.installOpen), About(h), KitShowcase(h, {})),
        Footer(h)
      ),
})
