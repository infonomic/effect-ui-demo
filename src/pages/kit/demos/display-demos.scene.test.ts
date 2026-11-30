import { Effect, Schema } from 'effect'
import { Html } from '@effect/ui/html'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { AlertDemo } from './alert-demo.ts'
import { AvatarDemo } from './avatar-demo.ts'
import { BadgeDemo } from './badge-demo.ts'
import { LoadersDemo } from './loaders-demo.ts'
import { ScrollAreaDemo } from './scroll-area-demo.ts'
import { TableDemo } from './table-demo.ts'

// The display demos are view functions, so a small component places them.
const DisplayDemos = Html.component({
  name: 'DisplayDemos',
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    h.div.children(
      BadgeDemo(h),
      AvatarDemo(h),
      AlertDemo(h),
      LoadersDemo(h),
      ScrollAreaDemo(h),
      TableDemo(h)
    ),
})

const panel = (name: string) => HtmlLocator.role('article', { name })
const inPanel = (name: string, locator: Locator.Locator) => Locator.inside(panel(name), locator)

describe('Display demos scene', () => {
  it.effect('draws each demo in a uikit card panel', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(DisplayDemos, {})
      for (const name of ['Badge', 'Avatar', 'Alert', 'Loaders', 'Scroll area', 'Table']) {
        s.expect(panel(name)).toHaveAttribute('class', /\binfonomic-card\b/)
      }
    })
  )

  it.effect('puts the uikit classes on each part', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(DisplayDemos, {})
      s.expect(inPanel('Badge', Locator.text('danger')))
        .toHaveAttribute('class', /\binfonomic-badge-danger\b/)
        .expect(inPanel('Avatar', HtmlLocator.role('img', { name: 'Grace Hopper' })))
        .toHaveAttribute('class', /\binfonomic-avatar-fallback\b/)
        .expect(inPanel('Loaders', HtmlLocator.role('status', { name: 'Loading (ring)' })))
        .toHaveAttribute('style', /--loader-ring-size:32px/)
        .expect(inPanel('Table', HtmlLocator.role('table')))
        .toHaveAttribute('class', /\binfonomic-table\b/)
        .expect(inPanel('Table', HtmlLocator.role('columnheader', { name: 'Component' })))
        .toHaveAttribute('class', /\binfonomic-table-heading-cell\b/)
    })
  )

  it.effect('lays out an alert with a title as header and content', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(DisplayDemos, {})
      s.expect(inPanel('Alert', Locator.text('Build failed'))).toHaveText('Build failed')
    })
  )
})
