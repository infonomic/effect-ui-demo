import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { Chip } from '../../../components/ui/chip.ts'
import { DemoPanel } from '../demo-panel.ts'

const filters = [
  { id: 'headless', label: 'Headless', intent: 'primary' },
  { id: 'typed', label: 'Typed', intent: 'info' },
  { id: 'tested', label: 'Tested', intent: 'success' },
  { id: 'experimental', label: 'Experimental', intent: 'warning' },
] as const

export const ChipDemoModel = Schema.Struct({ selected: Schema.Array(Schema.String) })
export type ChipDemoModel = typeof ChipDemoModel.Type

export const ChipDemoMessage = UiSchema.TaggedEnum({
  ToggledFilter: { id: Schema.String, pressed: Schema.Boolean },
})
export type ChipDemoMessage = typeof ChipDemoMessage.Type

/** Filter chips on the Chip adapter, and a line naming the selected ones. */
export const ChipDemo = Html.component({
  name: 'ChipDemo',
  model: ChipDemoModel,
  message: ChipDemoMessage,
}).make({
  init: () => ({ selected: ['headless'] }),
  update: {
    ToggledFilter: ($, { id, pressed }) =>
      $.evolve({
        selected: (selected) =>
          pressed
            ? selected.includes(id)
              ? selected
              : [...selected, id]
            : selected.filter((each) => each !== id),
      }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'chip',
      title: 'Chip',
      description:
        'Filter chips: the Effect kit Toggle with chipClasses. Selected chips are filled.',
      children: [
        h.div
          .class('demo-row')
          .attr('role', 'group')
          .attr('aria-label', 'Filters')
          .children(
            filters.map((filter) =>
              Chip(h, {
                label: filter.label,
                intent: filter.intent,
                selected: model.selected.includes(filter.id),
                onToggle: (pressed) => ChipDemoMessage.ToggledFilter({ id: filter.id, pressed }),
              }).key(filter.id)
            )
          ),
        h.p
          .class('demo-note')
          .attr('aria-live', 'polite')
          .children(
            model.selected.length === 0
              ? 'No filters selected.'
              : `Selected: ${model.selected.join(', ')}`
          ),
      ],
    }),
})
