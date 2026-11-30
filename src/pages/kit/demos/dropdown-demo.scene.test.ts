import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { Menu, MenuEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { DropdownDemo } from './dropdown-demo.ts'

const trigger = HtmlLocator.role('button', { name: 'File actions' })
const item = (name: string) => HtmlLocator.role('menuitem', { name })

describe('DropdownDemo scene', () => {
  it.effect('draws the menu with uikit dropdown classes and shows the picked item', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(DropdownDemo, {})
      s.expect(trigger)
        .toHaveAttribute('class', /\binfonomic-dropdown-trigger\b/)
        .expect(Locator.text('Nothing picked yet.'))
        .toHaveText('Nothing picked yet.')
        .given({ open: true, picked: null })
        .expect(item('Duplicate'))
        .toHaveAttribute('class', /\binfonomic-dropdown-item\b/)
        .expect(item('Rename'))
        .toHaveAttribute('data-disabled', '')
        .childEmit(Menu, MenuEvents.Picked({ value: 'duplicate' }))
        .expect(Locator.text('Picked: Duplicate'))
        .toHaveText('Picked: Duplicate')
    })
  )
})
