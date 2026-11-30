import './checkbox-demo.css'

import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Checkbox, CheckboxGroup } from '@effect/ui-kit'

import { checkboxClasses } from '@infonomic/uikit/classes/checkbox'
import { checkboxGroupClasses } from '@infonomic/uikit/classes/checkbox-group'

import { DemoPanel } from '../demo-panel.ts'
import { CheckIcon } from './check-icon.ts'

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

interface CheckboxRowOptions {
  readonly key: string
  readonly label: string
  readonly checked?: boolean
  readonly disabled?: boolean
  /** A group member's value. */
  readonly value?: string
  /** The group's parent checkbox. */
  readonly parent?: boolean
  readonly onToggle?: (checked: boolean) => CheckboxDemoMessage
}

/**
 * One checkbox and its label, in the uikit's markup: the box is the Effect kit
 * Checkbox's root, and the label is a sibling pointing at it, as the uikit's
 * `.infonomic-checkbox ~ .infonomic-checkbox-label` rules expect.
 */
const CheckboxRow = (h: Html.H<CheckboxDemoMessage>, options: CheckboxRowOptions) => {
  const id = `checkbox-demo-${options.key}`
  return h.div.class(checkboxClasses.container).children(
    h.div.class(checkboxClasses.component()).children(
      Checkbox(h, {
        key: options.key,
        props: {
          id,
          ...(options.checked === undefined ? {} : { checked: options.checked }),
          ...(options.disabled === undefined ? {} : { disabled: options.disabled }),
          ...(options.value === undefined ? {} : { value: options.value }),
          ...(options.parent === undefined ? {} : { parent: options.parent }),
        },
        ...(options.onToggle === undefined
          ? {}
          : { onEmit: { Toggled: ({ checked }) => options.onToggle?.(checked) } }),
        view: (checkbox) =>
          checkbox
            .root(h.button.class(checkboxClasses.root({ variant: 'outlined', size: 'sm' })))
            .children(
              checkbox
                .indicator(h.span.class(checkboxClasses.indicator))
                .children(CheckIcon(h, checkboxClasses.icon, checkbox.indeterminate))
            ),
      }),
      h.label.class(checkboxClasses.label).attr('for', id).children(options.label)
    )
  )
}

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
        CheckboxRow(h, {
          key: 'newsletter',
          label: 'Send me the newsletter',
          checked: model.newsletter,
          onToggle: (checked) => CheckboxDemoMessage.ToggledNewsletterCheckbox({ checked }),
        }),
        CheckboxRow(h, { key: 'locked', label: 'Disabled', checked: true, disabled: true }),
        CheckboxGroup(h, {
          props: { value: model.toppings, allValues: toppings.map(({ value }) => value) },
          onEmit: {
            Updated: ({ value }) => CheckboxDemoMessage.UpdatedToppingsGroup({ value }),
          },
          view: (checkboxGroup) =>
            checkboxGroup
              .root(h.div.class(checkboxGroupClasses.root).attr('aria-label', 'Toppings'))
              .children(
                CheckboxRow(h, { key: 'all', label: 'All toppings', parent: true }),
                toppings.map((topping) =>
                  CheckboxRow(h, { key: topping.value, label: topping.label, value: topping.value })
                )
              ),
        }),
      ],
    }),
})
