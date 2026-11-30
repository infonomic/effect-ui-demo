import type { Html } from '@effect/ui/html'
import { RadioGroup as KitRadioGroup } from '@effect/ui-kit'

import {
  type RadioGroupClassOptions,
  type RadioGroupItemClassOptions,
  radioGroupClasses,
} from '@infonomic/uikit/classes/radio-group'

import { defined } from './defined.ts'

/** One radio: its value, its label, and whether it can be picked. */
export interface RadioGroupItem {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface RadioGroupOptions<Msg> {
  readonly key?: string
  /** Names the group for assistive technology. */
  readonly label: string
  /** The form field's name, which also prefixes each radio's id. */
  readonly name: string
  /** The picked value, or `null` for none. The caller owns it. */
  readonly value: string | null
  readonly items: ReadonlyArray<RadioGroupItem>
  /** `column` when left out. */
  readonly direction?: RadioGroupClassOptions['direction']
  /** `primary` when left out. */
  readonly intent?: RadioGroupItemClassOptions['intent']
  readonly disabled?: boolean
  /** The message for a radio the user picked. */
  readonly onPick: (value: string) => Msg
}

/**
 * An @effect/ui-kit RadioGroup drawn with @infonomic/uikit's radio-group
 * classes: each radio a button with a label beside it. The kit owns roving
 * focus and the arrow keys, which move and pick. The dot stays mounted so it
 * animates out.
 */
export const RadioGroup = <Msg>(h: Html.H<Msg>, options: RadioGroupOptions<Msg>) =>
  KitRadioGroup(h, {
    ...defined({ key: options.key }),
    props: {
      value: options.value,
      name: options.name,
      items: options.items.map(({ value, disabled }) => ({ value, ...defined({ disabled }) })),
      ...defined({ disabled: options.disabled }),
    },
    onEmit: { Picked: ({ value }) => options.onPick(value) },
    view: (radioGroup) =>
      radioGroup
        .root(
          h.div
            .class(radioGroupClasses.root(defined({ direction: options.direction })))
            .attr('aria-label', options.label)
        )
        .children(
          options.items.map((item) => {
            const id = `radio-${options.name}-${item.value}`
            return h.div
              .key(item.value)
              .class(radioGroupClasses.itemContainer)
              .children(
                radioGroup
                  .radio({
                    element: h.button
                      .class(radioGroupClasses.item(defined({ intent: options.intent })))
                      .attr('id', id),
                    value: item.value,
                  })
                  .children(
                    radioGroup.indicator({
                      element: h.span.class(radioGroupClasses.indicator),
                      value: item.value,
                      keepMounted: true,
                    })
                  ),
                h.label.class(radioGroupClasses.label).attr('for', id).children(item.label)
              )
          })
        ),
  })
