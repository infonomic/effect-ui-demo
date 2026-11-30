import './select-demo.css'

import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Select } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { labelClasses } from '@infonomic/uikit/classes/label'
import { selectClasses } from '@infonomic/uikit/classes/select'

import { DemoPanel } from '../demo-panel.ts'
import { CheckIcon } from './check-icon.ts'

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

const Chevron = (h: Html.H<SelectDemoMessage>) =>
  h.svg
    .attr('viewBox', '0 0 15 15')
    .attr('aria-hidden', 'true')
    .children(
      h.path
        .attr('d', 'M4 6l3.5 3.5L11 6')
        .attr('fill', 'none')
        .attr('stroke', 'currentColor')
        .attr('stroke-width', '1.5')
        .attr('stroke-linecap', 'round')
        .attr('stroke-linejoin', 'round')
    )

/**
 * The Effect kit Select. The trigger is a uikit Button, as in the uikit's own
 * Select, and the popup and items take the select classes.
 */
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
          props: {
            open: model.open,
            value: model.fruit,
            items: fruits.map((fruit) => ({
              value: fruit.value,
              label: fruit.label,
              ...('disabled' in fruit ? { disabled: fruit.disabled } : {}),
            })),
            placeholder: 'Pick a fruit',
            name: 'fruit',
          },
          onEmit: {
            RequestedOpen: () => SelectDemoMessage.RequestedOpenFruitSelect(),
            RequestedClose: () => SelectDemoMessage.RequestedCloseFruitSelect(),
            Picked: ({ value }) =>
              SelectDemoMessage.PickedFruitSelect({
                value: typeof value === 'string' ? value : null,
              }),
            Settled: () => undefined,
          },
          view: (select) =>
            h.div.class(selectClasses.container).children(
              select
                .label(h.div.class(`${labelClasses.root({ size: 'sm' })} select-label`))
                .children('Fruit'),
              select
                .trigger(
                  h.button.class(
                    `${buttonClasses({ variant: 'outlined', intent: 'noeffect' })} select-demo-trigger`
                  )
                )
                .children(
                  select.value(h.span),
                  select.icon(h.span.class('select-demo-chevron')).children(Chevron(h))
                ),
              select.positioner(h.div.class(selectClasses.positioner)).children(
                select.popup(h.div.class(selectClasses.popup({ size: 'sm' }))).children(
                  fruits.map((fruit) =>
                    select
                      .item({ element: h.div.class(selectClasses.item), value: fruit.value })
                      .children(
                        select
                          .itemIndicator({
                            element: h.span.class(selectClasses.itemIndicator),
                            value: fruit.value,
                          })
                          ?.children(CheckIcon(h, 'select-demo-check')),
                        select.itemText(h.div).children(fruit.label)
                      )
                  )
                )
              )
            ),
        }),
      ],
    }),
})
