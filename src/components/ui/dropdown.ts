import './dropdown.css'

import type { Html } from '@effect/ui/html'
import { Menu, type Positioning } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { dropdownClasses } from '@infonomic/uikit/classes/dropdown'

import { defined } from './defined.ts'

/** One menu item: its value, its label, and whether it can be picked. */
export interface DropdownItem {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface DropdownOptions<Msg> {
  readonly key?: string
  /** Whether the menu shows. The caller owns it. */
  readonly open: boolean
  /** The trigger button's text. */
  readonly triggerLabel: string
  /** The items, in groups with a separator between each group. */
  readonly groups: ReadonlyArray<ReadonlyArray<DropdownItem>>
  /** The side of the trigger the menu shows on: `bottom` when left out. */
  readonly side?: Positioning.Side
  /** How the menu lines up with the trigger: `start` when left out. */
  readonly align?: Positioning.Align
  readonly onRequestOpen: () => Msg
  readonly onRequestClose: () => Msg
  /** The message for an item the user picked. */
  readonly onPick: (value: string) => Msg
}

/**
 * An @effect/ui-kit Menu drawn as an @infonomic/uikit dropdown: an outlined
 * trigger button, then the dropdown content with its items and separators.
 * The kit owns the arrow keys, typeahead, placement and dismissal.
 */
export const Dropdown = <Msg>(h: Html.H<Msg>, options: DropdownOptions<Msg>) =>
  Menu(h, {
    ...defined({ key: options.key }),
    props: {
      open: options.open,
      items: options.groups.flat().map(({ value, label, disabled }) => ({
        value,
        label,
        ...defined({ disabled }),
      })),
      sideOffset: 6,
      align: options.align ?? 'start',
      ...defined({ side: options.side }),
    },
    onEmit: {
      RequestedOpen: () => options.onRequestOpen(),
      RequestedClose: () => options.onRequestClose(),
      Picked: ({ value }) => options.onPick(value),
      Highlighted: () => undefined,
      RequestedQuery: () => undefined,
      Settled: () => undefined,
    },
    view: (menu) =>
      h.div.children(
        menu
          .trigger({
            element: h.button.class(
              `${buttonClasses({ variant: 'outlined' })} ${dropdownClasses.trigger}`
            ),
          })
          .children(options.triggerLabel),
        menu
          .positioner(h.div.class('dropdown-positioner'))
          .children(
            menu
              .popup(h.div.class(dropdownClasses.content))
              .children(
                options.groups.flatMap((group, index) => [
                  index === 0
                    ? null
                    : menu
                        .separator(h.div.class(dropdownClasses.separator))
                        .key(`separator-${index}`),
                  ...group.map((item) =>
                    menu
                      .item({ element: h.div.class(dropdownClasses.item), value: item.value })
                      .children(item.label)
                  ),
                ])
              )
          )
      ),
  })
