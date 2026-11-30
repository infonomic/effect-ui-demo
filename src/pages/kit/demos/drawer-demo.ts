import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Drawer } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { drawerClasses } from '@infonomic/uikit/classes/drawer'

import { DemoPanel } from '../demo-panel.ts'

export const DrawerDemoModel = Schema.Struct({ open: Schema.Boolean })
export type DrawerDemoModel = typeof DrawerDemoModel.Type

export const DrawerDemoMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {},
})
export type DrawerDemoMessage = typeof DrawerDemoMessage.Type

/**
 * The Effect kit Drawer drawn with the uikit Drawer anatomy. The uikit panel
 * slides in from the right, so the drawer swipes right to close, and the
 * kit's --drawer-swipe-movement-x moves it while a swipe runs.
 */
export const DrawerDemo = Html.component({
  name: 'DrawerDemo',
  model: DrawerDemoModel,
  message: DrawerDemoMessage,
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenDrawer: ($) => $.evolve({ open: true }),
    RequestedCloseDrawer: ($) => $.evolve({ open: false }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'drawer',
      title: 'Drawer',
      description:
        'A panel from the right edge. Close it with its button, Escape, an outside press or a swipe.',
      children: [
        Drawer(h, {
          props: { open: model.open, swipeDirection: 'right' },
          onEmit: {
            RequestedOpen: () => DrawerDemoMessage.RequestedOpenDrawer(),
            RequestedClose: () => DrawerDemoMessage.RequestedCloseDrawer(),
            Settled: () => undefined,
            Snapped: () => undefined,
          },
          view: (drawer) =>
            h.div.children(
              drawer
                .trigger(h.button.class(buttonClasses({ variant: 'outlined' })))
                .children('Open the drawer'),
              drawer.portal(h.dialog)?.children(
                drawer.backdrop(h.div.class(drawerClasses.backdrop)),
                drawer.popup(h.div.class(drawerClasses.wrapper({ width: 'narrow' }))).children(
                  h.div.class(drawerClasses.container).children(
                    h.div.class(drawerClasses.topActions).children(
                      drawer
                        .close(
                          h.button.class(
                            buttonClasses({
                              variant: 'outlined',
                              intent: 'noeffect',
                              size: 'sm',
                            })
                          )
                        )
                        .children('Close')
                    ),
                    h.div
                      .class(drawerClasses.header)
                      .children(drawer.title(h.h2).children('Settings')),
                    drawer
                      .content(h.div.class(drawerClasses.content))
                      .children(
                        drawer
                          .description(h.p)
                          .children(
                            'The Effect kit Drawer owns focus, dismissal and the swipe; the uikit Drawer classes draw the panel.'
                          )
                      )
                  )
                )
              )
            ),
        }),
      ],
    }),
})
