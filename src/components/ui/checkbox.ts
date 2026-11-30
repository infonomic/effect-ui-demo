import type { Html } from '@effect/ui/html'
import { Checkbox as KitCheckbox, CheckboxGroup as KitCheckboxGroup } from '@effect/ui-kit'

import { checkboxClasses } from '@infonomic/uikit/classes/checkbox'
import { checkboxGroupClasses } from '@infonomic/uikit/classes/checkbox-group'

import { CheckIcon } from './check-icon.ts'
import { defined } from './defined.ts'

export interface CheckboxOptions<Msg> {
  /** Keys the checkbox among its siblings. */
  readonly key: string
  /** The box's id, which the label points at. `checkbox-<key>` when left out. */
  readonly id?: string
  readonly label: string
  /** Whether the box is ticked. Left out inside a `CheckboxGroup`, which owns it. */
  readonly checked?: boolean
  readonly disabled?: boolean
  /** A group member's value. */
  readonly value?: string
  /** The group's parent box: ticked, unticked or mixed from the group's value. */
  readonly parent?: boolean
  /** The message for a press that asks for `checked`. */
  readonly onToggle?: (checked: boolean) => Msg
}

/**
 * An @effect/ui-kit Checkbox and its label, in @infonomic/uikit's markup: the
 * box is the kit Checkbox's root, and the label is a sibling pointing at it,
 * as the uikit's `.infonomic-checkbox ~ .infonomic-checkbox-label` rules
 * expect. The kit owns the checked state's ARIA and the indeterminate parent.
 */
export const Checkbox = <Msg>(h: Html.H<Msg>, options: CheckboxOptions<Msg>) => {
  const id = options.id ?? `checkbox-${options.key}`
  const onToggle = options.onToggle
  return h.div.class(checkboxClasses.container).children(
    h.div.class(checkboxClasses.component()).children(
      KitCheckbox(h, {
        key: options.key,
        props: {
          id,
          ...defined({
            checked: options.checked,
            disabled: options.disabled,
            value: options.value,
            parent: options.parent,
          }),
        },
        ...(onToggle === undefined
          ? {}
          : { onEmit: { Toggled: ({ checked }) => onToggle(checked) } }),
        view: (checkbox) =>
          checkbox
            .root(h.button.class(checkboxClasses.root({ variant: 'outlined', size: 'sm' })))
            .children(
              checkbox
                .indicator(h.span.class(checkboxClasses.indicator))
                .children(CheckIcon(h, checkboxClasses.icon))
            ),
      }),
      h.label.class(checkboxClasses.label).attr('for', id).children(options.label)
    )
  )
}

/** One box in a `CheckboxGroup`. */
export interface CheckboxGroupItem {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface CheckboxGroupOptions<Msg> {
  /**
   * Unique on the page: it keys the group, and prefixes the ids and keys of
   * its boxes, so two groups never share a box id or a label target.
   */
  readonly id: string
  /** Names the group for assistive technology. */
  readonly label: string
  /** The ticked values. The caller owns them. */
  readonly value: ReadonlyArray<string>
  readonly items: ReadonlyArray<CheckboxGroupItem>
  /** The label of a parent box that ticks or clears them all. No parent when left out. */
  readonly allLabel?: string
  readonly disabled?: boolean
  /** The message for a press that asks for a new set of ticked values. */
  readonly onUpdate: (value: ReadonlyArray<string>) => Msg
}

/**
 * An @effect/ui-kit CheckboxGroup drawn with the uikit checkbox-group classes,
 * with an optional parent box, which the kit marks mixed while only some
 * items are ticked. The boxes report to the group's caller, so their keys
 * share the caller's other children's: each starts with the group's `id`, as
 * `<id>-parent` and `<id>-item-<value>`, and serves as its id too.
 */
export const CheckboxGroup = <Msg>(h: Html.H<Msg>, options: CheckboxGroupOptions<Msg>) =>
  KitCheckboxGroup(h, {
    key: options.id,
    props: {
      value: options.value,
      allValues: options.items.map(({ value }) => value),
      ...defined({ disabled: options.disabled }),
    },
    onEmit: { Updated: ({ value }) => options.onUpdate(value) },
    view: (checkboxGroup) =>
      checkboxGroup
        .root(h.div.class(checkboxGroupClasses.root).attr('aria-label', options.label))
        .children(
          options.allLabel === undefined
            ? null
            : Checkbox(h, {
                key: `${options.id}-parent`,
                id: `${options.id}-parent`,
                label: options.allLabel,
                parent: true,
              }),
          options.items.map((item) =>
            Checkbox(h, {
              key: `${options.id}-item-${item.value}`,
              id: `${options.id}-item-${item.value}`,
              label: item.label,
              value: item.value,
              ...defined({ disabled: item.disabled }),
            })
          )
        ),
  })
