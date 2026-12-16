import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { AppRoute } from './routes.ts'
import { Site, SiteMessage } from './site.ts'

const mainNav = HtmlLocator.role('navigation', { name: 'Main' })
const navLink = (name: string) => Locator.inside(mainNav, HtmlLocator.role('link', { name }))
const pageTitle = (name: string) => HtmlLocator.role('heading', { name, level: 1 })

// A Scene drives the view as a user does and checks what it shows.
describe('Site scene', () => {
  it.effect('links each nav entry to its route', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Site, { route: AppRoute.Home() })
      s.expect(navLink('Home'))
        .toHaveAttribute('href', '/')
        .expect(navLink('About'))
        .toHaveAttribute('href', '/#about')
        .expect(navLink('UI Kit'))
        .toHaveAttribute('href', '/kit')
    })
  )

  it.effect('marks the current page, and About for /#about', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Site, { route: AppRoute.Home() })
      const key = s.subscriptions.find((name) => name !== 'theme')
      s.expect(navLink('Home'))
        .toHaveAttribute('aria-current', 'page')
        .subscription(key!, SiteMessage.ChangedRoute({ route: AppRoute.Home(), hash: '#about' }))
        .expect(navLink('About'))
        .toHaveAttribute('aria-current', 'page')
        .expect(navLink('Home'))
        .toHaveAttribute('aria-current', false)
        .subscription(key!, SiteMessage.ChangedRoute({ route: AppRoute.Kit(), hash: '' }))
        .expect(navLink('UI Kit'))
        .toHaveAttribute('aria-current', 'page')
    })
  )

  it.effect('names the theme toggle for the theme it switches to', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Site, { route: AppRoute.Home() })
      s.expect(HtmlLocator.role('button', { name: 'Switch to dark theme' }))
        .toHaveAttribute('class', /\binfonomic-button\b/)
        .subscription('theme', SiteMessage.ChangedTheme({ theme: 'dark' }))
        .expect(HtmlLocator.role('button', { name: 'Switch to light theme' }))
        .toHaveAttribute('aria-label', 'Switch to light theme')
    })
  )

  it.effect('shows a not-found page for an unknown path', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Site, {
        route: AppRoute.NotFound({ params: { '*': 'nope' } }),
      })
      s.expect(pageTitle('Page not found')).toHaveText('Page not found')
    })
  )
})
