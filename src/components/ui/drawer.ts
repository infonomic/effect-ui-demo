import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { Drawer as KitDrawer } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { type DrawerWrapperClassOptions, drawerClasses } from '@infonomic/uikit/classes/drawer'

import { defined } from './defined.ts'

export interface DrawerOptions<Msg> {
  readonly key?: string
  /** Whether the drawer shows. The caller owns it. */
  readonly open: boolean
  readonly title: string
  /** The trigger button's text. */
  readonly triggerLabel: string
  /** The close button's text: `Close` when left out. */
  readonly closeLabel?: string
  /** The first paragraph, which describes the drawer to assistive technology. */
  readonly description?: string
  /** The rest of the drawer's content, after the description. */
  readonly body?: View.Input<Msg>
  /** The panel's width: `narrow` when left out. */
  readonly width?: DrawerWrapperClassOptions['width']
  readonly onRequestOpen: () => Msg
  readonly onRequestClose: () => Msg
}

/**
 * An @effect/ui-kit Drawer drawn with @infonomic/uikit's Drawer anatomy: an
 * outlined trigger button, then a backdrop and a panel from the right edge
 * with a close button, the title and the body. The uikit panel slides in from
 * the right, so the drawer swipes right to close, and the kit's
 * `--drawer-swipe-movement-x` moves it while a swipe runs. The kit owns focus,
 * dismissal (Escape, an outside press) and the swipe.
 */
export const Drawer = <Msg>(h: Html.H<Msg>, options: DrawerOptions<Msg>) =>
  KitDrawer(h, {
    ...defined({ key: options.key }),
    props: { open: options.open, swipeDirection: 'right' },
    onEmit: {
      RequestedOpen: () => options.onRequestOpen(),
      RequestedClose: () => options.onRequestClose(),
      Settled: () => undefined,
      Snapped: () => undefined,
    },
    view: (drawer) =>
      h.div.children(
        drawer
          .trigger(h.button.class(buttonClasses({ variant: 'outlined' })))
          .children(options.triggerLabel),
        drawer
          .portal(h.dialog)
          ?.children(
            drawer.backdrop(h.div.class(drawerClasses.backdrop)),
            drawer
              .popup(h.div.class(drawerClasses.wrapper(defined({ width: options.width }))))
              .children(
                h.div
                  .class(drawerClasses.container)
                  .children(
                    h.div
                      .class(drawerClasses.topActions)
                      .children(
                        drawer
                          .close(
                            h.button.class(
                              buttonClasses({ variant: 'outlined', intent: 'noeffect', size: 'sm' })
                            )
                          )
                          .children(options.closeLabel ?? 'Close')
                      ),
                    h.div
                      .class(drawerClasses.header)
                      .children(drawer.title(h.h2).children(options.title)),
                    drawer
                      .content(h.div.class(drawerClasses.content))
                      .children(
                        options.description === undefined
                          ? null
                          : drawer.description(h.p).children(options.description),
                        options.body ?? null
                      )
                  )
              )
          )
      ),
  })
