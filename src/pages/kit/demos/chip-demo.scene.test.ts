import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { describe, it } from '@effect/vitest'

import { ChipDemo } from './chip-demo.ts'

const chip = (name: string) => HtmlLocator.role('button', { name })

describe('ChipDemo scene', () => {
  it.effect('fills a chip when it is pressed, and empties it when pressed again', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(ChipDemo, {})
      s.expect(chip('Headless'))
        .toHaveAttribute('aria-pressed', 'true')
        .expect(chip('Headless'))
        .toHaveAttribute('class', /\binfonomic-chip-filled\b/)
        .expect(chip('Typed'))
        .toHaveAttribute('aria-pressed', 'false')
        .expect(chip('Typed'))
        .toHaveAttribute('class', /\binfonomic-chip-outlined\b/)
        .click(chip('Typed'))
        .expect(chip('Typed'))
        .toHaveAttribute('aria-pressed', 'true')
        .expect(chip('Typed'))
        .toHaveAttribute('class', /\binfonomic-chip-filled\b/)
        .click(chip('Headless'))
        .expect(chip('Headless'))
        .toHaveAttribute('class', /\binfonomic-chip-outlined\b/)
    })
  )
})
