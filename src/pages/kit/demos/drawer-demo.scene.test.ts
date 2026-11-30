import { Effect } from 'effect'
import { HtmlLocator, HtmlScene } from '@effect/ui/html/testing'
import { Locator } from '@effect/ui/testing'
import { Drawer, DrawerEvents } from '@effect/ui-kit'
import { describe, it } from '@effect/vitest'

import { DrawerDemo } from './drawer-demo.ts'

const open = HtmlLocator.role('button', { name: 'Open the drawer' })
const heading = HtmlLocator.role('heading', { name: 'Settings' })
// The popup, which carries the swipe direction.
const panel = Locator.attr('data-swipe-direction', 'right')

// Opening and closing on presses is the Drawer's job; this checks what the
// demo draws while open, and that it stores the close the Drawer asks for.
describe('DrawerDemo scene', () => {
  it.effect('draws the uikit drawer anatomy while open and closes on request', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(DrawerDemo, {})
      s.expect(open)
        .toHaveAttribute('class', /\binfonomic-button-outlined\b/)
        .expect(heading)
        .toBeAbsent()
        .given({ open: true })
        .expect(heading)
        .toHaveText('Settings')
        .expect(panel)
        .toHaveAttribute('class', /\binfonomic-drawer-wrapper\b.*\binfonomic-drawer-narrow\b/)
        .childEmit(Drawer, DrawerEvents.RequestedClose({ reason: 'close-press' }))
        .expect(heading)
        .toBeAbsent()
    })
  )
})
