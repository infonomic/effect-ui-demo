import { Effect, Schema } from 'effect'
import { Html } from '@effect/ui/html'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { describe, it } from '@effect/vitest'

import { CheckboxGroup } from './checkbox.ts'

// Two groups under one parent, sharing a parent label and an item value, one
// of them `parent`, which once would have clashed with the parent box's key.
const items = [
  { value: 'shared', label: 'Shared' },
  { value: 'parent', label: 'Called parent' },
] as const

const TwoGroups = Html.component({
  name: 'TwoGroups',
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    h.div.children(
      CheckboxGroup(h, {
        id: 'first',
        label: 'First',
        value: ['shared'],
        items,
        allLabel: 'All',
        onUpdate: () => undefined as never,
      }),
      CheckboxGroup(h, {
        id: 'second',
        label: 'Second',
        value: [],
        items,
        allLabel: 'All',
        onUpdate: () => undefined as never,
      })
    ),
})

const inGroup = (group: string, name: string) =>
  Locator.inside(Locator.attr('aria-label', group), HtmlLocator.role('checkbox', { name }))

describe('CheckboxGroup scene', () => {
  it.effect('gives each group its own box ids, so labels name the box in their own group', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(TwoGroups, {})
      s.expect(inGroup('First', 'All'))
        .toHaveAttribute('id', 'first-parent')
        .expect(inGroup('Second', 'All'))
        .toHaveAttribute('id', 'second-parent')
        .expect(inGroup('First', 'Shared'))
        .toHaveAttribute('id', 'first-item-shared')
        .expect(inGroup('First', 'Shared'))
        .toBeChecked()
        .expect(inGroup('Second', 'Shared'))
        .toBeChecked(false)
        .expect(inGroup('Second', 'Called parent'))
        .toHaveAttribute('id', 'second-item-parent')
    })
  )
})
