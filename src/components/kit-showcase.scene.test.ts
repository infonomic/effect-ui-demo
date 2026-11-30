import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { Tabs, TabsEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { KitShowcase } from './kit-showcase.ts'

const tab = (name: string) => HtmlLocator.role('tab', { name })
const openModal = HtmlLocator.role('button', { name: 'Open a modal' })
const modalTitle = HtmlLocator.role('heading', { name: 'Styled by @infonomic/uikit' })

// What the kit components do with keys and presses is the kit's job. These
// check what the showcase draws and the uikit classes it puts on each part.
describe('KitShowcase scene', () => {
  it.effect('draws the tabs with uikit classes, the active one filled', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(KitShowcase, {})
      s.expect(Locator.tag('section'))
        .toHaveAttribute('id', 'kit')
        .expect(tab('Behaviour'))
        .toHaveAttribute('aria-selected', 'true')
        .expect(tab('Behaviour'))
        .toHaveAttribute('class', /\binfonomic-tabs-trigger\b/)
        .expect(tab('Behaviour'))
        .toHaveAttribute('class', /\binfonomic-button-filled\b/)
        .expect(tab('Styles'))
        .toHaveAttribute('class', /\binfonomic-button-outlined\b/)
        .childEmit(Tabs, TabsEvents.Selected({ value: 'styles', activationDirection: 'right' }))
        .expect(tab('Styles'))
        .toHaveAttribute('aria-selected', 'true')
        .expect(tab('Styles'))
        .toHaveAttribute('class', /\binfonomic-button-filled\b/)
    })
  )

  it.effect('opens the modal from its button', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(KitShowcase, {})
      s.expect(modalTitle).toBeAbsent().click(openModal).expect(modalTitle).toHaveText(/uikit/)
    })
  )
})
