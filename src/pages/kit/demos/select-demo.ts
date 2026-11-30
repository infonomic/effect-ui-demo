import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { Select } from '../../../components/ui/select.ts'
import { DemoPanel } from '../demo-panel.ts'

export const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'durian', label: 'Durian (out of season)', disabled: true },
  { value: 'elderberry', label: 'Elderberry' },
] as const

export const SelectDemoModel = Schema.Struct({
  open: Schema.Boolean,
  fruit: Schema.NullOr(Schema.String),
})
export type SelectDemoModel = typeof SelectDemoModel.Type

export const SelectDemoMessage = UiSchema.TaggedEnum({
  RequestedOpenFruitSelect: {},
  RequestedCloseFruitSelect: {},
  PickedFruitSelect: { value: Schema.NullOr(Schema.String) },
})
export type SelectDemoMessage = typeof SelectDemoMessage.Type

/** A fruit picker on the Select adapter, with one option disabled. */
export const SelectDemo = Html.component({
  name: 'SelectDemo',
  model: SelectDemoModel,
  message: SelectDemoMessage,
}).make({
  init: () => ({ open: false, fruit: null }),
  update: {
    RequestedOpenFruitSelect: ($) => $.evolve({ open: true }),
    RequestedCloseFruitSelect: ($) => $.evolve({ open: false }),
    PickedFruitSelect: ($, { value }) => $.evolve({ fruit: value }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'select',
      title: 'Select',
      description:
        'The Effect kit Select: typeahead, arrow keys, and the popup over the trigger. One option is disabled.',
      children: [
        Select(h, {
          label: 'Fruit',
          open: model.open,
          value: model.fruit,
          items: fruits,
          placeholder: 'Pick a fruit',
          name: 'fruit',
          onRequestOpen: () => SelectDemoMessage.RequestedOpenFruitSelect(),
          onRequestClose: () => SelectDemoMessage.RequestedCloseFruitSelect(),
          onPick: (value) => SelectDemoMessage.PickedFruitSelect({ value }),
        }),
      ],
    }),
})
