import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { TooltipDemo } from './tooltip-demo.ts'

const bold = HtmlLocator.role('button', { name: 'Bold' })
const boldTip = Locator.text('Bold', { exact: true })

describe('TooltipDemo scene', () => {
  it.effect('draws uikit buttons as triggers and the uikit tooltip as the popup', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(TooltipDemo, {})
      s.expect(bold)
        .toHaveAttribute('class', /\binfonomic-button-outlined\b/)
        .given({ open: 'bold' })
        .expect(boldTip)
        .toHaveAttribute('class', /\binfonomic-tooltip\b/)
        .expect(boldTip)
        .toHaveAttribute('data-open', '')
    })
  )
})
