import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Select, SelectEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { SelectDemo } from './select-demo.ts'

const trigger = HtmlLocator.role('combobox', { name: 'Fruit' })
const option = (name: string) => HtmlLocator.role('option', { name, hidden: true })

describe('SelectDemo scene', () => {
  it.effect('draws the trigger as a uikit button showing the placeholder, then the pick', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(SelectDemo, {})
      s.expect(trigger)
        .toHaveAttribute('class', /\binfonomic-button-outlined\b/)
        .expect(trigger)
        .toHaveText(/Pick a fruit/)
        .childEmit(Select, SelectEvents.RequestedOpen({ reason: 'trigger-press' }))
        .expect(option('Banana'))
        .toHaveAttribute('class', /\binfonomic-select-item\b/)
        .childEmit(Select, SelectEvents.Picked({ value: 'banana', reason: 'item-press' }))
        .expect(trigger)
        .toHaveText(/Banana/)
    })
  )
})
