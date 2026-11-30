import './dropdown-demo.css'

import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Menu } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { dropdownClasses } from '@infonomic/uikit/classes/dropdown'

import { DemoPanel } from '../demo-panel.ts'

const fileItems = [
  { value: 'new', label: 'New file' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'rename', label: 'Rename', disabled: true },
] as const
const dangerItems = [{ value: 'delete', label: 'Delete' }] as const
const items = [...fileItems, ...dangerItems]

const labelOf = (value: string) => items.find((item) => item.value === value)?.label ?? value

export const DropdownDemoModel = Schema.Struct({
  open: Schema.Boolean,
  picked: Schema.NullOr(Schema.String),
})
export type DropdownDemoModel = typeof DropdownDemoModel.Type

export const DropdownDemoMessage = UiSchema.TaggedEnum({
  RequestedOpenDropdown: {},
  RequestedCloseDropdown: {},
  PickedDropdownItem: { value: Schema.String },
})
export type DropdownDemoMessage = typeof DropdownDemoMessage.Type

export const DropdownDemo = Html.component({
  name: 'DropdownDemo',
  model: DropdownDemoModel,
  message: DropdownDemoMessage,
}).make({
  init: () => ({ open: false, picked: null }),
  update: {
    RequestedOpenDropdown: ($) => $.evolve({ open: true }),
    RequestedCloseDropdown: ($) => $.evolve({ open: false }),
    PickedDropdownItem: ($, { value }) => $.evolve({ picked: value }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'dropdown',
      title: 'Dropdown',
      description:
        'The Effect kit Menu with uikit dropdown classes. Arrow keys, typeahead and a disabled item.',
      children: [
        Menu(h, {
          props: { open: model.open, items, sideOffset: 6, align: 'start' },
          onEmit: {
            RequestedOpen: () => DropdownDemoMessage.RequestedOpenDropdown(),
            RequestedClose: () => DropdownDemoMessage.RequestedCloseDropdown(),
            Picked: ({ value }) => DropdownDemoMessage.PickedDropdownItem({ value }),
            Highlighted: () => undefined,
            RequestedQuery: () => undefined,
            Settled: () => undefined,
          },
          view: (fileMenu) =>
            h.div.children(
              fileMenu
                .trigger({
                  element: h.button.class(
                    `${buttonClasses({ variant: 'outlined' })} ${dropdownClasses.trigger}`
                  ),
                })
                .children('File actions'),
              fileMenu.positioner(h.div.class('dropdown-positioner')).children(
                fileMenu.popup(h.div.class(dropdownClasses.content)).children(
                  fileItems.map((item) =>
                    fileMenu
                      .item({ element: h.div.class(dropdownClasses.item), value: item.value })
                      .children(item.label)
                  ),
                  fileMenu.separator(h.div.class(dropdownClasses.separator)),
                  dangerItems.map((item) =>
                    fileMenu
                      .item({ element: h.div.class(dropdownClasses.item), value: item.value })
                      .children(item.label)
                  )
                )
              )
            ),
        }),
        h.p
          .class('dropdown-picked')
          .attr('aria-live', 'polite')
          .children(
            model.picked === null ? 'Nothing picked yet.' : `Picked: ${labelOf(model.picked)}`
          ),
      ],
    }),
})
