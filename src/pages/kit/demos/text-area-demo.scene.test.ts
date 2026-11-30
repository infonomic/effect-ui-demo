import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { describe, it } from '@effect/vitest'

import { LIMIT, TextAreaDemo } from './text-area-demo.ts'

const bio = HtmlLocator.role('textbox', { name: 'Bio' })
const alert = HtmlLocator.role('alert')

describe('TextAreaDemo scene', () => {
  it.effect('draws a uikit text area that turns invalid past the limit', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(TextAreaDemo, {})
      s.expect(bio)
        .toHaveAttribute('class', /\binfonomic-text-area\b/)
        .expect(bio)
        .toHaveAttribute('class', /\binfonomic-input\b/)
        .expect(alert)
        .toBeAbsent()
        .type(bio, 'x'.repeat(LIMIT + 1))
        .expect(bio)
        .toHaveAttribute('aria-invalid', 'true')
        .expect(alert)
        .toHaveText(`Keep it to ${LIMIT} characters.`)
    })
  )
})
