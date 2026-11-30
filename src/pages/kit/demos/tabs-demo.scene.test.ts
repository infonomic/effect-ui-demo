import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Tabs, TabsEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { TabsDemo } from './tabs-demo.ts'

const tab = (name: string) => HtmlLocator.role('tab', { name })

// What Tabs does with keys and presses is the kit's job. This checks the uikit
// classes on each part, and that the demo stores the tab the kit reports.
describe('TabsDemo scene', () => {
  it.effect('draws the tabs with uikit classes, the active one filled', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(TabsDemo, {})
      s.expect(tab('Behaviour'))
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
})
