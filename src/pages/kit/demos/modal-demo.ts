import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { Button } from '../../../components/ui/button.ts'
import { Modal } from '../../../components/ui/modal.ts'
import { DemoPanel } from '../demo-panel.ts'

export const ModalDemoModel = Schema.Struct({ open: Schema.Boolean })
export type ModalDemoModel = typeof ModalDemoModel.Type

export const ModalDemoMessage = UiSchema.TaggedEnum({
  PressedOpenModal: {},
  PressedCloseModal: {},
  RequestedCloseModal: {},
})
export type ModalDemoMessage = typeof ModalDemoMessage.Type

export const ModalDemo = Html.component({
  name: 'ModalDemo',
  model: ModalDemoModel,
  message: ModalDemoMessage,
}).make({
  init: () => ({ open: false }),
  update: {
    PressedOpenModal: ($) => $.evolve({ open: true }),
    PressedCloseModal: ($) => $.evolve({ open: false }),
    RequestedCloseModal: ($) => $.evolve({ open: false }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'modal',
      title: 'Modal',
      description:
        'The Effect kit Dialog with the uikit Modal anatomy. Escape or an outside press closes it.',
      children: [
        Button(h, {
          variant: 'outlined',
          onPress: ModalDemoMessage.PressedOpenModal(),
        }).children('Open a modal'),
        Modal(h, {
          open: model.open,
          title: 'Styled by @infonomic/uikit',
          onRequestClose: () => ModalDemoMessage.RequestedCloseModal(),
          body: h.p.children(
            'The Effect kit Dialog handles focus, Escape and outside presses; the Modal classes draw it.'
          ),
          actions: Button(h, {
            variant: 'outlined',
            intent: 'noeffect',
            size: 'sm',
            onPress: ModalDemoMessage.PressedCloseModal(),
          }).children('Close'),
        }),
      ],
    }),
})
