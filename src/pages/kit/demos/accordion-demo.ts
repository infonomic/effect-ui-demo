import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Accordion, AccordionItem } from '@effect/ui-kit'

import { accordionClasses } from '@infonomic/uikit/classes/accordion'

import { DemoPanel } from '../demo-panel.ts'

const questions = [
  {
    id: 'react',
    question: 'Does this ship React?',
    answer: 'No. The classes/* and css/* entries import only their class map and stylesheet.',
  },
  {
    id: 'dark',
    question: 'How does dark mode work?',
    answer:
      'The kit reads a .dark class on <html>; a small script in index.html follows the OS setting.',
  },
  {
    id: 'restyle',
    question: 'Can the site restyle a kit component?',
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
          props: { value: model.open },
          onEmit: {
            Toggled: ({ value }) => AccordionDemoMessage.ToggledQuestions({ open: value }),
          },
          view: (accordion) =>
            accordion.root(h.div.class(accordionClasses.root)).children(
              questions.map((entry, index) =>
                AccordionItem(h, {
                  key: entry.id,
                  props: { value: entry.id, index },
                  view: (item) =>
                    item
                      .root(h.div.class(accordionClasses.item))
                      .children(
                        item
                          .header(h.h3.class(accordionClasses.header))
                          .children(
                            item
                              .trigger(h.button.class(`${accordionClasses.trigger} faq-question`))
                              .children(entry.question)
                          ),
                        item
                          .panel(h.div.class(`${accordionClasses.content} faq-answer`))
                          ?.children(h.p.children(entry.answer))
                      ),
                })
              )
            ),
        }),
      ],
    }),
})
