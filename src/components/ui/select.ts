import './select.css'

import type { Html } from '@effect/ui/html'
import { Select as KitSelect } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { labelClasses } from '@infonomic/uikit/classes/label'
import { selectClasses } from '@infonomic/uikit/classes/select'

import { CheckIcon } from './check-icon.ts'

/** One option: its value, its label, and whether it can be picked. */
export interface SelectOption {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface SelectOptions<Msg> {
  readonly key?: string
  /** The visible label, which names the trigger. */
  readonly label: string
  /** Whether the popup shows. The caller owns it. */
  readonly open: boolean
  /** The selected value, or `null` for none. The caller owns it. */
  readonly value: string | null
  readonly items: ReadonlyArray<SelectOption>
  /** The trigger's text while nothing is selected. */
  readonly placeholder?: string
  /** The form field's name. */
  readonly name?: string
  readonly disabled?: boolean
  readonly onRequestOpen: () => Msg
  readonly onRequestClose: () => Msg
  /** The message for a picked option, or `null` when the selection is cleared. */
  readonly onPick: (value: string | null) => Msg
}

const Chevron = <Msg>(h: Html.H<Msg>) =>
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
 * An @effect/ui-kit Select drawn with @infonomic/uikit classes. The trigger is
 * an outlined uikit Button, as in the uikit's own Select, with a chevron that
 * turns while the popup is open; the popup and items take the select classes,
 * and the selected item shows a check. The kit owns typeahead, the arrow keys,
 * placement and the form input.
 */
export const Select = <Msg>(h: Html.H<Msg>, options: SelectOptions<Msg>) =>
  KitSelect(h, {
    ...(options.key === undefined ? {} : { key: options.key }),
    props: {
      open: options.open,
      value: options.value,
      items: options.items.map(({ value, label, disabled }) =>
        disabled === undefined ? { value, label } : { value, label, disabled }
      ),
      ...(options.placeholder === undefined ? {} : { placeholder: options.placeholder }),
      ...(options.name === undefined ? {} : { name: options.name }),
      ...(options.disabled === undefined ? {} : { disabled: options.disabled }),
    },
    onEmit: {
      RequestedOpen: () => options.onRequestOpen(),
      RequestedClose: () => options.onRequestClose(),
      // Single selection: the value is a string, or null when cleared.
      Picked: ({ value }) => options.onPick(typeof value === 'string' ? value : null),
      Settled: () => undefined,
    },
    view: (select) =>
      h.div.class(selectClasses.container).children(
        select
          .label(h.div.class(`${labelClasses.root({ size: 'md' })} select-label`))
          .children(options.label),
        select
          .trigger(
            h.button.class(
              `${buttonClasses({ variant: 'outlined', intent: 'noeffect' })} select-trigger`
            )
          )
          .children(
            select.value(h.span),
            select.icon(h.span.class('select-chevron')).children(Chevron(h))
          ),
        select.positioner(h.div.class(selectClasses.positioner)).children(
          select.popup(h.div.class(selectClasses.popup({ size: 'md' }))).children(
            options.items.map((item) =>
              select.item({ element: h.div.class(selectClasses.item), value: item.value }).children(
                select
                  .itemIndicator({
                    element: h.span.class(selectClasses.itemIndicator),
                    value: item.value,
                  })
                  ?.children(CheckIcon(h, 'select-check')),
                select.itemText(h.div).children(item.label)
              )
            )
          )
        )
      ),
  })
