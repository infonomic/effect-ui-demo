import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { describe, it } from '@effect/vitest'

import { KitPage } from './kit-page.ts'
import { LayOutMasonry } from './lay-out-masonry.ts'

describe('KitPage scene', () => {
  it.effect('titles the page and draws the static demos in panels', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(KitPage, {})
      // The masonry mount measures in the browser; a scene only sees it issued.
      s.expectMount(LayOutMasonry())
        .expect(HtmlLocator.role('heading', { name: 'Effect UI kit, Infonomic styles', level: 1 }))
        .toHaveText(/Infonomic/)
        .expect(HtmlLocator.role('article', { name: 'Button' }))
        .toHaveAttribute('class', /\binfonomic-card\b/)
        .expect(HtmlLocator.role('group', { name: 'Variants' }))
        .toHaveText(/filled.*gradient/)
    })
  )
})
