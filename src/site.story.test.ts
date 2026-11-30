import { Effect } from 'effect'
import { Component } from '@effect/ui'
import { Story } from '@effect/ui/testing'
import { assert, describe, it } from '@effect/vitest'

import { AppRoute } from './routes.ts'
import { ChooseTheme, Site, SiteMessage } from './site.ts'

// A Story drives `update` alone: no DOM, no Router, no running streams.
describe('Site story', () => {
  it.effect('starts on the route it was mounted with', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, { route: AppRoute.Kit() })
      assert.deepStrictEqual(s.model, { route: AppRoute.Kit(), hash: '', theme: 'light' })
      assert.include(s.subscriptions, 'theme')
    })
  )

  it.effect('follows the route and the #hash from the Router', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, { route: AppRoute.Home() })
      const route = s.subscriptions.find((key) => key !== 'theme')
      assert.isDefined(route)
      s.subscription(route!, SiteMessage.ChangedRoute({ route: AppRoute.Home(), hash: '#about' }))
      assert.deepStrictEqual(s.model, { route: AppRoute.Home(), hash: '#about', theme: 'light' })
      s.subscription(route!, SiteMessage.ChangedRoute({ route: AppRoute.Kit(), hash: '' }))
      assert.deepStrictEqual(s.model, { route: AppRoute.Kit(), hash: '', theme: 'light' })
    })
  )

  it.effect('mirrors the theme the ColorTheme service reports', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, { route: AppRoute.Home() })
      s.subscription('theme', SiteMessage.ChangedTheme({ theme: 'dark' }))
      assert.strictEqual(s.model.theme, 'dark')
    })
  )

  it.effect('asks for the other theme when the toggle is pressed', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(Site, { route: AppRoute.Home() })
      s.subscription('theme', SiteMessage.ChangedTheme({ theme: 'dark' }))
      s.send(SiteMessage.PressedThemeToggle()).expectExact(ChooseTheme)
      assert.deepStrictEqual(s.pending[0]?.command.args, { theme: 'light' })
      // Silent: the new theme arrives through the subscription, not a result.
      s.resolve(ChooseTheme, Component.noop)
      assert.strictEqual(s.model.theme, 'dark')
    })
  )
})
