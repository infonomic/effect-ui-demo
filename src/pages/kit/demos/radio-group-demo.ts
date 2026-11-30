import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { RadioGroup } from '../../../components/ui/radio-group.ts'
import { DemoPanel } from '../demo-panel.ts'

export const plans = [
  { value: 'hobby', label: 'Hobby' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise (contact us)', disabled: true },
] as const

export const RadioGroupDemoModel = Schema.Struct({ plan: Schema.NullOr(Schema.String) })
export type RadioGroupDemoModel = typeof RadioGroupDemoModel.Type

export const RadioGroupDemoMessage = UiSchema.TaggedEnum({
  PickedPlanRadio: { value: Schema.String },
})
export type RadioGroupDemoMessage = typeof RadioGroupDemoMessage.Type

/** A radio group with one disabled option. Arrow keys move and pick. */
export const RadioGroupDemo = Html.component({
  name: 'RadioGroupDemo',
  model: RadioGroupDemoModel,
  message: RadioGroupDemoMessage,
}).make({
  init: () => ({ plan: 'team' }),
  update: { PickedPlanRadio: ($, { value }) => $.evolve({ plan: value }) },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'radio-group',
      title: 'Radio group',
      description:
        'The Effect kit RadioGroup: roving focus, arrow keys pick. The dot stays mounted so it animates out.',
      children: [
        RadioGroup(h, {
          label: 'Plan',
          name: 'plan',
          value: model.plan,
          items: plans,
          onPick: (value) => RadioGroupDemoMessage.PickedPlanRadio({ value }),
        }),
      ],
    }),
})
