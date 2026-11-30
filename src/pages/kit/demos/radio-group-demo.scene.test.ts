import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { RadioGroup, RadioGroupEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { RadioGroupDemo } from './radio-group-demo.ts'

const radio = (name: string) => HtmlLocator.role('radio', { name })

describe('RadioGroupDemo scene', () => {
  it.effect('draws uikit radios named by their labels, and stores the pick', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(RadioGroupDemo, {})
      s.expect(HtmlLocator.role('radiogroup', { name: 'Plan' }))
        .toHaveAttribute('class', /\binfonomic-radio-group-column\b/)
        .expect(radio('Team'))
        .toBeChecked()
        .expect(radio('Team'))
        .toHaveAttribute('class', /\binfonomic-radio-group-item\b/)
        .expect(radio('Enterprise (contact us)'))
        .toHaveAttribute('data-disabled', '')
        .childEmit(RadioGroup, RadioGroupEvents.Picked({ value: 'hobby' }))
        .expect(radio('Hobby'))
        .toBeChecked()
        .expect(radio('Team'))
        .toBeChecked(false)
    })
  )
})
