import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { Site, SiteMessage } from './site.ts'

const mainNav = HtmlLocator.role('navigation', { name: 'Main' })
const navLink = (name: string) => Locator.inside(mainNav, HtmlLocator.role('link', { name }))
const getStarted = HtmlLocator.role('button', { name: 'Get started' })
const hideInstall = HtmlLocator.role('button', { name: 'Hide install command' })
const installCommand = Locator.tag('code')

// A Scene drives the view as a user does and checks what it shows.
describe('Site scene', () => {
  it.effect('marks the current section in the main nav', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Site, {})
      s.expect(navLink('Home'))
        .toHaveAttributes({ href: '#home', 'aria-current': 'page' })
        .expect(navLink('About'))
        .toHaveAttributes({ href: '#about', 'aria-current': false })
        .subscription('hash', SiteMessage.SelectedSection({ section: 'about' }))
        .expect(navLink('About'))
        .toHaveAttribute('aria-current', 'page')
        .expect(navLink('Home'))
        .toHaveAttribute('aria-current', false)
    })
  )

  it.effect('shows and hides the install command', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Site, {})
      s.expect(getStarted)
        .toHaveAttribute('aria-expanded', 'false')
        .expect(installCommand)
        .toBeAbsent()
        .click(getStarted)
        .expect(hideInstall)
        .toHaveAttribute('aria-expanded', 'true')
        .expect(installCommand)
        .toHaveText(/^pnpm add effect @effect\/ui@/)
        .click(hideInstall)
        .expect(installCommand)
        .toBeAbsent()
    })
  )

  it.effect('makes "Learn more" a link to the About section', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Site, {})
      s.expect(HtmlLocator.role('link', { name: 'Learn more' })).toHaveAttribute('href', '#about')
    })
  )
})
