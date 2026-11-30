import { Schema } from 'effect'
import { Head, UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { About } from '../components/about.ts'
import { Hero } from '../components/hero.ts'

export const HomePageModel = Schema.Struct({ installOpen: Schema.Boolean })
export type HomePageModel = typeof HomePageModel.Type

export const HomePageMessage = UiSchema.TaggedEnum({ ToggledInstall: {} })
export type HomePageMessage = typeof HomePageMessage.Type

/** The page at `/`: the hero and the About section. */
export const HomePage = Html.component({
  name: 'HomePage',
  model: HomePageModel,
  message: HomePageMessage,
}).make({
  init: () => ({ installOpen: false }),
  update: {
    ToggledInstall: ($) => $.evolve({ installOpen: (open) => !open }),
  },
  head: () => [Head.title('Home')],
  view: (h, model) =>
    h.div.class('home').children(
      Hero(h, {
        installOpen: model.installOpen,
        onToggleInstall: HomePageMessage.ToggledInstall(),
      }),
      About(h)
    ),
})
