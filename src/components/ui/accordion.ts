import './accordion.css'

import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { AccordionItem, Accordion as KitAccordion } from '@effect/ui-kit'

import { accordionClasses } from '@infonomic/uikit/classes/accordion'

import { defined } from './defined.ts'

/** One section: its value, the text on its trigger, and whether it can be opened. */
export interface AccordionSection {
  readonly value: string
  readonly title: string
  readonly disabled?: boolean
}

export interface AccordionOptions<Msg, T extends AccordionSection> {
  readonly key?: string
  /** The open sections' values. The caller owns them. */
  readonly value: ReadonlyArray<string>
  readonly items: ReadonlyArray<T>
  /** Lets more than one section stay open. One at a time when left out. */
  readonly multiple?: boolean
  /** The message for a press that asks for a new set of open sections. */
  readonly onToggle: (value: ReadonlyArray<string>) => Msg
  /** An open section's panel content. Closed panels aren't drawn. */
  readonly panel: (item: T) => View.Input<Msg>
  /** The heading level of each trigger's header: `h3` when left out. */
  readonly heading?: 'h2' | 'h3' | 'h4'
}

/**
 * An @effect/ui-kit Accordion drawn with @infonomic/uikit's accordion classes:
 * each trigger a heading's button with a plus or minus, each panel below it.
 * The kit owns the ids, ARIA and keys; the panel height animates from a uikit
 * variable.
 */
export const Accordion = <Msg, T extends AccordionSection>(
  h: Html.H<Msg>,
  options: AccordionOptions<Msg, T>
) =>
  KitAccordion(h, {
    ...defined({ key: options.key }),
    props: { value: options.value, ...defined({ multiple: options.multiple }) },
    onEmit: { Toggled: ({ value }) => options.onToggle(value) },
    view: (accordion) =>
      accordion.root(h.div.class(accordionClasses.root)).children(
        options.items.map((item, index) =>
          AccordionItem(h, {
            key: item.value,
            props: { value: item.value, index, ...defined({ disabled: item.disabled }) },
            view: (accordionItem) =>
              accordionItem
                .root(h.div.class(accordionClasses.item))
                .children(
                  accordionItem
                    .header(h[options.heading ?? 'h3'].class(accordionClasses.header))
                    .children(
                      accordionItem
                        .trigger(h.button.class(`${accordionClasses.trigger} accordion-trigger`))
                        .children(item.title)
                    ),
                  accordionItem
                    .panel(h.div.class(`${accordionClasses.content} accordion-panel`))
                    ?.children(options.panel(item))
                ),
          })
        )
      ),
  })
