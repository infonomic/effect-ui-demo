import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { Tabs, TabsEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { CodeDemo, CodeDemoMessage, CopyCode, WaitBeforeResetCopied } from './code-demo.ts'

const code = Locator.tag('pre')

describe('CodeDemo scene', () => {
  it.effect('shows the real source of the Tabs panel, highlighted for TypeScript', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(CodeDemo, {})
      s.expect(HtmlLocator.role('tab', { name: 'tabs-demo.ts' }))
        .toHaveAttribute('aria-selected', 'true')
        .expect(code)
        .toHaveAttribute('class', /\blanguage-typescript\b/)
        .expect(code)
        .toHaveText(/export const TabsDemo = Html\.component/)
        .childEmit(Tabs, TabsEvents.Selected({ value: 'button', activationDirection: 'right' }))
        .expect(code)
        .toHaveText(/export const Button = /)
    })
  )

  it.effect('copies when pressed, then shows "Copied" until the wait ends', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(CodeDemo, {})
      s.expect(HtmlLocator.role('button', { name: 'Copy code' }))
        .toHaveAttribute('class', /\binfonomic-copy-button\b/)
        .click(HtmlLocator.role('button', { name: 'Copy code' }))
        .expectExact(CopyCode)
        .resolve(CopyCode, CodeDemoMessage.SucceededCopyCode({ file: 'tabs-demo' }))
        .expect(HtmlLocator.role('button', { name: 'Copied' }))
        .toHaveAttribute('aria-label', 'Copied')
        .resolve(
          WaitBeforeResetCopied,
          CodeDemoMessage.CompletedWaitBeforeResetCopied({ file: 'tabs-demo' })
        )
        .expect(HtmlLocator.role('button', { name: 'Copy code' }))
        .toHaveAttribute('aria-label', 'Copy code')
    })
  )
})
