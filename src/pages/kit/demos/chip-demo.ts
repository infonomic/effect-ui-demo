import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Toggle } from '@effect/ui-kit'

import { chipClasses } from '@infonomic/uikit/classes/chip'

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

const Check = <M>(h: Html.H<M>) =>
  h.span
    .class(chipClasses.iconWrapper)
    .children(
      h.svg
        .class(chipClasses.icon)
        .attr('viewBox', '0 0 24 24')
        .attr('fill', 'none')
        .attr('stroke', 'currentColor')
        .attr('stroke-width', '2.5')
        .attr('aria-hidden', 'true')
        .children(h.path.attr('d', 'M5 12.5l4.5 4.5L19 7.5'))
    )

/**
 * Filter chips: each is the Effect kit Toggle (a button with aria-pressed),
 * drawn with chipClasses. A selected chip is the filled one, with a check, as
 * in the React Chip.
 */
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
            filters.map((filter) => {
              const selected = model.selected.includes(filter.id)
              return Toggle(h, {
                props: { pressed: selected },
                onToggle: ({ pressed }) =>
                  ChipDemoMessage.ToggledFilter({ id: filter.id, pressed }),
              })
                .key(filter.id)
                .class(
                  chipClasses.root({
                    intent: filter.intent,
                    size: 'sm',
                    selected,
                  })
                )
                .children(
                  selected ? Check(h) : null,
                  h.span.class(chipClasses.label).children(filter.label)
                )
            })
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
