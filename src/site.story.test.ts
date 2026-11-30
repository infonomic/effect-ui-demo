import { Effect } from 'effect'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { AppRoute } from './routes.ts'
import { Site, SiteMessage } from './site.ts'

// A Story drives `update` alone: no DOM, no Router, no running streams.
describe('Site story', () => {
  it.effect('starts on the route it was mounted with', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, { route: AppRoute.Kit() })
      assert.deepStrictEqual(s.model, { route: AppRoute.Kit(), hash: '' })
    })
  )

  it.effect('follows the route and the #hash from the Router', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, { route: AppRoute.Home() })
      const [key] = s.subscriptions
      assert.isDefined(key)
      s.subscription(key!, SiteMessage.ChangedRoute({ route: AppRoute.Home(), hash: '#about' }))
      assert.deepStrictEqual(s.model, { route: AppRoute.Home(), hash: '#about' })
      s.subscription(key!, SiteMessage.ChangedRoute({ route: AppRoute.Kit(), hash: '' }))
      assert.deepStrictEqual(s.model, { route: AppRoute.Kit(), hash: '' })
    })
  )
})
