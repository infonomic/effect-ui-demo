import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { Drawer } from '../../../components/ui/drawer.ts'
import { DemoPanel } from '../demo-panel.ts'

export const DrawerDemoModel = Schema.Struct({ open: Schema.Boolean })
export type DrawerDemoModel = typeof DrawerDemoModel.Type

export const DrawerDemoMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {},
})
export type DrawerDemoMessage = typeof DrawerDemoMessage.Type

/** A settings panel on the Drawer adapter, from the right edge. */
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
          open: model.open,
          title: 'Settings',
          triggerLabel: 'Open the drawer',
          description:
            'The Effect kit Drawer owns focus, dismissal and the swipe; the uikit Drawer classes draw the panel.',
          onRequestOpen: () => DrawerDemoMessage.RequestedOpenDrawer(),
          onRequestClose: () => DrawerDemoMessage.RequestedCloseDrawer(),
        }),
      ],
    }),
})
