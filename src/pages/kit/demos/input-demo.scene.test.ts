import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { describe, it } from '@effect/vitest'

import { InputDemo } from './input-demo.ts'

const field = (name: string) => HtmlLocator.role('textbox', { name })
const alert = HtmlLocator.role('alert')

describe('InputDemo scene', () => {
  it.effect('labels each field and gives it the uikit input classes', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(InputDemo, {})
      s.expect(field('Name'))
        .toHaveAttribute('class', /\binfonomic-input\b/)
        .expect(field('Name'))
        .toHaveAttribute('class', /\binfonomic-input-sm\b/)
        .type(field('Name'), 'Ada')
        .expect(field('Name'))
        .toHaveValue('Ada')
        .expect(field('Username'))
        .toHaveAttribute('aria-describedby', /.+/)
        .expect(field('Company'))
        .toBeDisabled()
    })
  )

  it.effect('marks the email invalid, with the uikit error text, until it is an address', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(InputDemo, {})
      s.expect(field('Email'))
        .toHaveAttribute('aria-invalid', 'true')
        .expect(field('Email'))
        .toHaveAttribute('class', /\binfonomic-input-error\b/)
        .expect(alert)
        .toHaveAttribute('class', /\binfonomic-error-text\b/)
        .expect(alert)
        .toHaveText(/ada@example\.com/)
        .type(field('Email'), 'ada@example.com')
        .expect(field('Email'))
        .toHaveAttribute('aria-invalid', false)
        .expect(alert)
        .toBeAbsent()
    })
  )
})
