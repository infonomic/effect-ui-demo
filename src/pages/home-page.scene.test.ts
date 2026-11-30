import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { HomePage } from './home-page.ts'

const getStarted = HtmlLocator.role('button', { name: 'Get started' })
const hideInstall = HtmlLocator.role('button', { name: 'Hide install command' })
const installCommand = Locator.tag('code')

describe('HomePage scene', () => {
  it.effect('shows and hides the install command', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(HomePage, {})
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
      const s = yield* HtmlScene.make(HomePage, {})
      s.expect(HtmlLocator.role('link', { name: 'Learn more' })).toHaveAttribute('href', '#about')
    })
  )
})
