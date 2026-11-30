import './dropdown-demo.css'

import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { Dropdown } from '../../../components/ui/dropdown.ts'
import { DemoPanel } from '../demo-panel.ts'

const groups = [
  [
    { value: 'new', label: 'New file' },
    { value: 'duplicate', label: 'Duplicate' },
    { value: 'rename', label: 'Rename', disabled: true },
  ],
  [{ value: 'delete', label: 'Delete' }],
] as const

const labelOf = (value: string) =>
  groups.flat().find((item) => item.value === value)?.label ?? value

export const DropdownDemoModel = Schema.Struct({
  open: Schema.Boolean,
  picked: Schema.NullOr(Schema.String),
})
export type DropdownDemoModel = typeof DropdownDemoModel.Type

export const DropdownDemoMessage = UiSchema.TaggedEnum({
  RequestedOpenDropdown: {},
  RequestedCloseDropdown: {},
  PickedDropdownItem: { value: Schema.String },
})
export type DropdownDemoMessage = typeof DropdownDemoMessage.Type

export const DropdownDemo = Html.component({
  name: 'DropdownDemo',
  model: DropdownDemoModel,
  message: DropdownDemoMessage,
}).make({
  init: () => ({ open: false, picked: null }),
  update: {
    RequestedOpenDropdown: ($) => $.evolve({ open: true }),
    RequestedCloseDropdown: ($) => $.evolve({ open: false }),
    PickedDropdownItem: ($, { value }) => $.evolve({ picked: value }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'dropdown',
      title: 'Dropdown',
      description:
        'The Effect kit Menu with uikit dropdown classes. Arrow keys, typeahead and a disabled item.',
      children: [
        Dropdown(h, {
          open: model.open,
          triggerLabel: 'File actions',
          groups,
          onRequestOpen: () => DropdownDemoMessage.RequestedOpenDropdown(),
          onRequestClose: () => DropdownDemoMessage.RequestedCloseDropdown(),
          onPick: (value) => DropdownDemoMessage.PickedDropdownItem({ value }),
        }),
        h.p
          .class('dropdown-picked')
          .attr('aria-live', 'polite')
          .children(
            model.picked === null ? 'Nothing picked yet.' : `Picked: ${labelOf(model.picked)}`
          ),
      ],
    }),
})
