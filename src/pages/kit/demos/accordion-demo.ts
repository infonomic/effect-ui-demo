import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { Accordion } from '../../../components/ui/accordion.ts'
import { DemoPanel } from '../demo-panel.ts'

const questions = [
  {
    value: 'react',
    title: 'Does this ship React?',
    answer: 'No. The classes/* and css/* entries import only their class map and stylesheet.',
  },
  {
    value: 'dark',
    title: 'How does dark mode work?',
    answer:
      'The kit reads a .dark class on <html>. A script in index.html sets it before first paint, from the saved choice or else the OS setting; then the ColorTheme service owns it.',
  },
  {
    value: 'restyle',
    title: 'Can the site restyle a kit component?',
    answer: 'Yes: target the plain infonomic-* hooks from the overrides layer.',
  },
] as const

export const AccordionDemoModel = Schema.Struct({ open: Schema.Array(Schema.String) })
export type AccordionDemoModel = typeof AccordionDemoModel.Type

export const AccordionDemoMessage = UiSchema.TaggedEnum({
  ToggledQuestions: { open: Schema.Array(Schema.String) },
})
export type AccordionDemoMessage = typeof AccordionDemoMessage.Type

export const AccordionDemo = Html.component({
  name: 'AccordionDemo',
  model: AccordionDemoModel,
  message: AccordionDemoMessage,
}).make({
  init: () => ({ open: [] }),
  update: { ToggledQuestions: ($, { open }) => $.evolve({ open }) },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'accordion',
      title: 'Accordion',
      description: 'One question open at a time. The panel height animates from a kit variable.',
      children: [
        Accordion(h, {
          value: model.open,
          items: questions,
          onToggle: (open) => AccordionDemoMessage.ToggledQuestions({ open }),
          panel: (question) => h.p.children(question.answer),
        }),
      ],
    }),
})
