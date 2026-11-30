import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { cardClasses } from '@infonomic/uikit/classes/card'

export interface DemoPanelOptions<M, C extends View.Children<M>> {
  /** The panel's id, for links such as `/kit#tabs`. */
  readonly id: string
  readonly title: string
  readonly description: string
  /** Spans two columns of the grid where there is room: for tables, rows of alerts. */
  readonly wide?: boolean
  readonly children: C
}

/**
 * One demo on the Kit page: a uikit Card with a title, a line about what the
 * demo shows, and a stage for the components.
 */
export const DemoPanel = <M, C extends View.Children<M>>(
  h: Html.H<M>,
  options: DemoPanelOptions<M, C>
) =>
  h.section
    .class(`${cardClasses.root()} demo-panel${options.wide === true ? ' demo-panel-wide' : ''}`)
    .attr('id', options.id)
    .attr('aria-labelledby', `${options.id}-title`)
    .children(
      h.div
        .class(cardClasses.header)
        .children(
          h.h2.class(cardClasses.title).attr('id', `${options.id}-title`).children(options.title),
          h.p.class(cardClasses.description).children(options.description)
        ),
      h.div.class(`${cardClasses.content} demo-stage`).children(options.children)
    )
