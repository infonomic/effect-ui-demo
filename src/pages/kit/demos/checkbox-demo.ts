import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { Checkbox, CheckboxGroup } from '../../../components/ui/checkbox.ts'
import { DemoPanel } from '../demo-panel.ts'

export const toppings = [
  { value: 'cheese', label: 'Cheese' },
  { value: 'olives', label: 'Olives' },
  { value: 'basil', label: 'Basil' },
] as const

export const CheckboxDemoModel = Schema.Struct({
  newsletter: Schema.Boolean,
  toppings: Schema.Array(Schema.String),
})
export type CheckboxDemoModel = typeof CheckboxDemoModel.Type

export const CheckboxDemoMessage = UiSchema.TaggedEnum({
  ToggledNewsletterCheckbox: { checked: Schema.Boolean },
  UpdatedToppingsGroup: { value: Schema.Array(Schema.String) },
})
export type CheckboxDemoMessage = typeof CheckboxDemoMessage.Type

/** A checkbox, a disabled one, and a group with a parent "all" checkbox. */
export const CheckboxDemo = Html.component({
  name: 'CheckboxDemo',
  model: CheckboxDemoModel,
  message: CheckboxDemoMessage,
}).make({
  init: () => ({ newsletter: true, toppings: ['cheese'] }),
  update: {
    ToggledNewsletterCheckbox: ($, { checked }) => $.evolve({ newsletter: checked }),
    UpdatedToppingsGroup: ($, { value }) => $.evolve({ toppings: value }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'checkbox',
      title: 'Checkbox',
      description:
        'The Effect kit Checkbox and CheckboxGroup. The parent box is indeterminate while some toppings are ticked.',
      children: [
        Checkbox(h, {
          key: 'newsletter',
          label: 'Send me the newsletter',
          checked: model.newsletter,
          onToggle: (checked) => CheckboxDemoMessage.ToggledNewsletterCheckbox({ checked }),
        }),
        Checkbox(h, { key: 'locked', label: 'Disabled', checked: true, disabled: true }),
        CheckboxGroup(h, {
          id: 'toppings',
          label: 'Toppings',
          value: model.toppings,
          items: toppings,
          allLabel: 'All toppings',
          onUpdate: (value) => CheckboxDemoMessage.UpdatedToppingsGroup({ value }),
        }),
      ],
    }),
})
