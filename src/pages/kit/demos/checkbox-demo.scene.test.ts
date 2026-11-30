import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Checkbox, CheckboxEvents, CheckboxGroup, CheckboxGroupEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { CheckboxDemo } from './checkbox-demo.ts'

const checkbox = (name: string) => HtmlLocator.role('checkbox', { name })

// What a checkbox does with presses is the kit's job. This checks the uikit
// classes, the label wiring, and what the demo stores from the kit's events.
describe('CheckboxDemo scene', () => {
  it.effect('draws a uikit checkbox named by its sibling label', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(CheckboxDemo, {})
      s.expect(checkbox('Send me the newsletter'))
        .toBeChecked()
        .expect(checkbox('Send me the newsletter'))
        .toHaveAttribute('class', /\binfonomic-checkbox-outlined\b/)
        .childEmit(Checkbox, 'newsletter', CheckboxEvents.Toggled({ checked: false }))
        .expect(checkbox('Send me the newsletter'))
        .toBeChecked(false)
        .expect(checkbox('Disabled'))
        .toHaveAttribute('data-disabled', '')
    })
  )

  it.effect('marks the parent mixed while some toppings are ticked, and ticked with all', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(CheckboxDemo, {})
      s.expect(checkbox('All toppings'))
        .toHaveAttribute('aria-checked', 'mixed')
        .expect(checkbox('All toppings'))
        .toHaveAttribute('data-indeterminate', '')
        .childEmit(
          CheckboxGroup,
          'toppings',
          CheckboxGroupEvents.Updated({ value: ['cheese', 'olives', 'basil'] })
        )
        .expect(checkbox('All toppings'))
        .toBeChecked()
        .expect(checkbox('Olives'))
        .toBeChecked()
    })
  )
})
