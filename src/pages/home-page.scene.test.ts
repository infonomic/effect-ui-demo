import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { CopyInstall, HomePage, HomePageMessage, WaitBeforeResetCopied } from './home-page.ts'

const getStarted = HtmlLocator.role('button', { name: 'Get started' })
const hideInstall = HtmlLocator.role('button', { name: 'Hide install command' })
const installCommand = Locator.text('pnpm add effect @effect/ui@')
const log = Locator.tag('ol')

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

  it.effect('logs each message in the hero panel, newest first', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(HomePage, {})
      s.expect(Locator.text('Press Get started: the message lands here.'))
        .toHaveText(/Press Get started/)
        .expect(log)
        .toBeAbsent()
        .click(getStarted)
        .expect(log)
        .toHaveText(/^1ToggledInstallinstallOpen: true$/)
        .click(hideInstall)
        .expect(log)
        .toHaveText(/^2ToggledInstallinstallOpen: false1ToggledInstallinstallOpen: true$/)
    })
  )

  it.effect("prints the hero's current Model in the panel", () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(HomePage, {})
      s.expect(Locator.tag('pre'))
        .toHaveText(/installOpen: false/)
        .click(getStarted)
        .expect(Locator.tag('pre'))
        .toHaveText(/installOpen: true/)
    })
  )

  it.effect('copies the install command through the CopyInstall Command', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(HomePage, {})
      s.click(getStarted)
        .click(HtmlLocator.role('button', { name: 'Copy' }))
        .expectExact(CopyInstall)
        .resolve(CopyInstall, HomePageMessage.SucceededCopyInstall())
        .expect(HtmlLocator.role('button', { name: 'Copied' }))
        .toHaveText('Copied')
        .resolve(WaitBeforeResetCopied, HomePageMessage.CompletedWaitBeforeResetCopied())
        .expect(HtmlLocator.role('button', { name: 'Copy' }))
        .toHaveText('Copy')
    })
  )

  it.effect('makes "Learn more" a link to the About section', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(HomePage, {})
      s.expect(HtmlLocator.role('link', { name: 'Learn more' })).toHaveAttribute('href', '#about')
    })
  )
})
