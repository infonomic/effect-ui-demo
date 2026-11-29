import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { Site, SiteMessage } from './site.ts'

// A Story drives `update` alone: no DOM, no services, no running streams.
describe('Site story', () => {
  it.effect('starts on home with the install command hidden', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, {})
      assert.deepStrictEqual(s.model, { section: 'home', installOpen: false })
      // Nothing runs in a story, so the subscription is asserted by its key.
      assert.deepStrictEqual(s.subscriptions, ['hash'])
    })
  )

  it.effect('toggles the install command', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, {})
      s.send(SiteMessage.ToggledInstall())
      assert.isTrue(s.model.installOpen)
      s.send(SiteMessage.ToggledInstall())
      assert.isFalse(s.model.installOpen)
    })
  )

  it.effect('follows the hash subscription', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, {})
      // Delivers what the "hash" stream would emit when the URL becomes #about.
      s.subscription('hash', SiteMessage.SelectedSection({ section: 'about' }))
      assert.strictEqual(s.model.section, 'about')
      s.subscription('hash', SiteMessage.SelectedSection({ section: 'home' }))
      assert.strictEqual(s.model.section, 'home')
    })
  )

  it.effect('keeps the install command open across section changes', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, {})
      s.given({ section: 'home', installOpen: true })
      s.subscription('hash', SiteMessage.SelectedSection({ section: 'about' }))
      assert.deepStrictEqual(s.model, { section: 'about', installOpen: true })
    })
  )
})
