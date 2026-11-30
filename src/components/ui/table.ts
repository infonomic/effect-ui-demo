import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { tableClasses } from '@infonomic/uikit/classes/table'

/** One body row: a key, its heading cell, and the rest of its cells. */
export interface TableRow<M> {
  readonly key: string
  /** The first cell, drawn as the row's heading. */
  readonly heading: View.Input<M>
  readonly cells: ReadonlyArray<View.Input<M>>
}

export interface TableOptions<M> {
  /** Names the table. Visually hidden unless `showCaption`. */
  readonly caption: string
  readonly showCaption?: boolean
  /** The column headings, the row headings' column first. */
  readonly columns: ReadonlyArray<string>
  readonly rows: ReadonlyArray<TableRow<M>>
  /** A footer line across every column, such as a count. */
  readonly footer?: View.Input<M>
}

/**
 * A table in @infonomic/uikit's container, scroller, header, body and footer.
 * Each row's first cell is its heading; the columns' headings take
 * `scope="col"` and the rows' `scope="row"`.
 */
export const Table = <M>(h: Html.H<M>, options: TableOptions<M>) =>
  h.div.class(tableClasses.container).children(
    h.div.class(tableClasses.scroller).children(
      h.table.class(tableClasses.root).children(
        h.caption.class(options.showCaption === true ? '' : 'sr-only').children(options.caption),
        h.thead
          .class(tableClasses.header)
          .children(
            h.tr
              .class(tableClasses.row)
              .children(
                options.columns.map((column) =>
                  h.th
                    .key(column)
                    .class(tableClasses.headingCell)
                    .attr('scope', 'col')
                    .children(column)
                )
              )
          ),
        h.tbody.class(tableClasses.body).children(
          options.rows.map((row) =>
            h.tr
              .key(row.key)
              .class(tableClasses.row)
              .children(
                h.th.class(tableClasses.headingCell).attr('scope', 'row').children(row.heading),
                row.cells.map((cell, index) =>
                  h.td.key(String(index)).class(tableClasses.cell).children(cell)
                )
              )
          )
        ),
        options.footer === undefined
          ? null
          : h.tfoot
              .class(tableClasses.footer)
              .children(
                h.tr
                  .class(tableClasses.row)
                  .children(
                    h.td
                      .class(tableClasses.cell)
                      .attr('colspan', String(options.columns.length))
                      .children(options.footer)
                  )
              )
      )
    )
  )
