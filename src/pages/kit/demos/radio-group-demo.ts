import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { RadioGroup } from '@effect/ui-kit'

import { radioGroupClasses } from '@infonomic/uikit/classes/radio-group'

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
          props: {
            value: model.plan,
            name: 'plan',
            items: plans.map((plan) => ({
              value: plan.value,
              ...('disabled' in plan ? { disabled: plan.disabled } : {}),
            })),
          },
          onEmit: { Picked: ({ value }) => RadioGroupDemoMessage.PickedPlanRadio({ value }) },
          view: (radioGroup) =>
            radioGroup
              .root(
                h.div
                  .class(radioGroupClasses.root({ direction: 'column' }))
                  .attr('aria-label', 'Plan')
              )
              .children(
                plans.map((plan) => {
                  const id = `radio-group-demo-${plan.value}`
                  return h.div
                    .key(plan.value)
                    .class(radioGroupClasses.itemContainer)
                    .children(
                      radioGroup
                        .radio({
                          element: h.button
                            .class(radioGroupClasses.item({ intent: 'primary' }))
                            .attr('id', id),
                          value: plan.value,
                        })
                        .children(
                          radioGroup.indicator({
                            element: h.span.class(radioGroupClasses.indicator),
                            value: plan.value,
                            keepMounted: true,
                          })
                        ),
                      h.label.class(radioGroupClasses.label).attr('for', id).children(plan.label)
                    )
                })
              ),
        }),
      ],
    }),
})
