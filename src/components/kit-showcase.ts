import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Accordion, AccordionItem, Tabs } from '@effect/ui-kit'

import { accordionClasses } from '@infonomic/uikit/classes/accordion'
import { buttonClasses } from '@infonomic/uikit/classes/button'
import { tabsClasses } from '@infonomic/uikit/classes/tabs'

import { Button } from './ui/button.ts'
import { Modal } from './ui/modal.ts'

const tabs = [
  {
    value: 'behaviour',
    label: 'Behaviour',
    body: '@effect/ui-kit owns the ids, ARIA, keyboard and focus, and writes state as data attributes such as data-open and data-hidden.',
  },
  {
    value: 'styles',
    label: 'Styles',
    body: '@infonomic/uikit supplies the classes and the stylesheets that read those attributes, through its framework-neutral classes/* entries.',
  },
  {
    value: 'layers',
    label: 'Layers',
    body: 'Kit, site and override rules sit in named cascade layers, so a host restyle wins without raising specificity.',
  },
] as const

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

export const KitShowcaseModel = Schema.Struct({
  tab: Schema.String,
  openQuestions: Schema.Array(Schema.String),
  dialogOpen: Schema.Boolean,
})
export type KitShowcaseModel = typeof KitShowcaseModel.Type

export const KitShowcaseMessage = UiSchema.TaggedEnum({
  SelectedShowcaseTab: { value: Schema.String },
  ToggledFaq: { open: Schema.Array(Schema.String) },
  PressedOpenDialog: {},
  PressedCloseDialog: {},
  RequestedCloseDialog: {},
})
export type KitShowcaseMessage = typeof KitShowcaseMessage.Type

/**
 * A few @effect/ui-kit components styled by @infonomic/uikit. It owns its own
 * state, so the Site only places it.
 */
export const KitShowcase = Html.component({
  name: 'KitShowcase',
  model: KitShowcaseModel,
  message: KitShowcaseMessage,
}).make({
  init: () => ({ tab: 'behaviour', openQuestions: [], dialogOpen: false }),
  update: {
    SelectedShowcaseTab: ($, { value }) => $.evolve({ tab: value }),
    ToggledFaq: ($, { open }) => $.evolve({ openQuestions: open }),
    PressedOpenDialog: ($) => $.evolve({ dialogOpen: true }),
    PressedCloseDialog: ($) => $.evolve({ dialogOpen: false }),
    RequestedCloseDialog: ($) => $.evolve({ dialogOpen: false }),
  },
  view: (h, model) =>
    h.section
      .class('kit')
      .attr('id', 'kit')
      .attr('aria-labelledby', 'kit-title')
      .children(
        h.h2.attr('id', 'kit-title').children('Effect UI kit, Infonomic styles'),
        h.p
          .class('kit-intro')
          .children(
            'Headless @effect/ui-kit components, styled by the framework-neutral entries of @infonomic/uikit.'
          ),
        h.div.class('kit-grid').children(
          h.div.children(
            h.h3.children('Tabs'),
            Tabs(h, {
              props: { value: model.tab, tabs: tabs.map(({ value }) => ({ value })) },
              onEmit: {
                Selected: ({ value }) => KitShowcaseMessage.SelectedShowcaseTab({ value }),
              },
              view: (tabsParts) =>
                tabsParts.root(h.div.class(tabsClasses.root)).children(
                  tabsParts.list(h.div.class(tabsClasses.list)).children(
                    tabs.map((tab) =>
                      tabsParts
                        .tab({
                          element: h.button.class(
                            `${buttonClasses({
                              size: 'sm',
                              variant: tab.value === model.tab ? 'filled' : 'outlined',
                            })} ${tabsClasses.trigger}`
                          ),
                          value: tab.value,
                        })
                        .children(tab.label)
                    )
                  ),
                  tabs.map((tab) =>
                    tabsParts
                      .panel({ element: h.div.class(tabsClasses.content), value: tab.value })
                      ?.children(h.p.children(tab.body))
                  )
                ),
            })
          ),
          h.div.children(
            h.h3.children('Accordion'),
            Accordion(h, {
              props: { value: model.openQuestions },
              onEmit: { Toggled: ({ value }) => KitShowcaseMessage.ToggledFaq({ open: value }) },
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
                              .header(h.h4.class(accordionClasses.header))
                              .children(
                                item
                                  .trigger(
                                    h.button.class(`${accordionClasses.trigger} faq-question`)
                                  )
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
            h.h3.class('kit-modal-title').children('Modal'),
            Button(h, {
              variant: 'outlined',
              onPress: KitShowcaseMessage.PressedOpenDialog(),
            }).children('Open a modal'),
            Modal(h, {
              open: model.dialogOpen,
              title: 'Styled by @infonomic/uikit',
              onRequestClose: () => KitShowcaseMessage.RequestedCloseDialog(),
              body: h.p.children(
                'The Effect kit Dialog handles focus, Escape and outside presses; the Modal classes draw it.'
              ),
              actions: Button(h, {
                variant: 'outlined',
                intent: 'noeffect',
                onPress: KitShowcaseMessage.PressedCloseDialog(),
              }).children('Close'),
            })
          )
        )
      ),
})
