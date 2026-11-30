import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { CopyInstall, HomePage, HomePageMessage, WaitBeforeResetCopied } from './home-page.ts'

const getStarted = HtmlLocator.role('button', { name: 'Get started' })
const hideInstall = HtmlLocator.role('button', { name: 'Hide install command' })
const installCommand = Locator.text('pnpm add effect @effect/ui@')
const card = (id: string) => Locator.attr('data-now', id)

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

  it.effect('shows the latest message, its handler and the Model in the loop', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(HomePage, {})
      s.expect(card('message'))
        .toHaveText(/No message yet/)
        .expect(card('model'))
        .toHaveText(/installOpen: false/)
        .click(getStarted)
        .expect(card('message'))
        .toHaveText(/^ToggledInstallMessage 1, sent by a press\.$/)
        .expect(card('update'))
        .toHaveText(/^ToggledInstall: \(\$\) =>/)
        .expect(card('model'))
        .toHaveText(/installOpen: true/)
        .expect(card('view'))
        .toHaveText(/^Hide install commandLearn morepnpm add effect…Copy$/)
        .click(hideInstall)
        .expect(card('message'))
        .toHaveText(/Message 2, sent by a press/)
        .expect(card('view'))
        .toHaveText(/^Get startedLearn more$/)
    })
  )

  it.effect('says which Command sent a message', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(HomePage, {})
      s.click(getStarted)
        .click(HtmlLocator.role('button', { name: 'Copy' }))
        .resolve(CopyInstall, HomePageMessage.SucceededCopyInstall())
        .expect(card('message'))
        .toHaveText(/^SucceededCopyInstallMessage 3, sent by the CopyInstall Command\.$/)
        .expect(card('view'))
        .toHaveText(/Copied$/)
        .resolve(WaitBeforeResetCopied, HomePageMessage.CompletedWaitBeforeResetCopied())
        .expect(card('message'))
        .toHaveText(/sent by the WaitBeforeResetCopied Command/)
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
