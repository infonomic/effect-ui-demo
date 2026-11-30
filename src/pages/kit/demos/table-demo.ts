import type { Html } from '@effect/ui/html'

import { tableClasses } from '@infonomic/uikit/classes/table'

import { DemoPanel } from '../demo-panel.ts'

const rows = [
  { name: 'Tabs', kit: 'Tabs', uikit: 'tabs' },
  { name: 'Accordion', kit: 'Accordion', uikit: 'accordion' },
  { name: 'Modal', kit: 'Dialog', uikit: 'modal' },
  { name: 'Dropdown', kit: 'Menu', uikit: 'dropdown' },
  { name: 'Scroll area', kit: 'ScrollArea', uikit: 'scroll-area' },
] as const

/** A static table in the uikit's container, scroller, header, body and footer. */
export const TableDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'table',
    span: 'full',
    title: 'Table',
    description: 'Which Effect kit component each uikit stylesheet draws on this page.',
    children: [
      h.div.class(tableClasses.container).children(
        h.div.class(tableClasses.scroller).children(
          h.table.class(tableClasses.root).children(
            h.caption.class('sr-only').children('Effect kit components and their uikit styles'),
            h.thead
              .class(tableClasses.header)
              .children(
                h.tr
                  .class(tableClasses.row)
                  .children(
                    ['Component', '@effect/ui-kit', '@infonomic/uikit'].map((heading) =>
                      h.th
                        .key(heading)
                        .class(tableClasses.headingCell)
                        .attr('scope', 'col')
                        .children(heading)
                    )
                  )
              ),
            h.tbody.class(tableClasses.body).children(
              rows.map((row) =>
                h.tr
                  .key(row.name)
                  .class(tableClasses.row)
                  .children(
                    h.th.class(tableClasses.headingCell).attr('scope', 'row').children(row.name),
                    h.td.class(tableClasses.cell).children(h.code.children(row.kit)),
                    h.td.class(tableClasses.cell).children(h.code.children(row.uikit))
                  )
              )
            ),
            h.tfoot
              .class(tableClasses.footer)
              .children(
                h.tr
                  .class(tableClasses.row)
                  .children(
                    h.td
                      .class(tableClasses.cell)
                      .attr('colspan', '3')
                      .children(`${rows.length} components`)
                  )
              )
          )
        )
      ),
    ],
  })
