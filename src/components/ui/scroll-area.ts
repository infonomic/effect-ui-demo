import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { ScrollArea as KitScrollArea } from '@effect/ui-kit'

import { scrollAreaClasses } from '@infonomic/uikit/classes/scroll-area'

import { defined } from './defined.ts'

export interface ScrollAreaOptions<M, C extends View.Children<M>> {
  readonly key?: string
  /** Names the scrolling region for assistive technology. */
  readonly label: string
  /** Another class on the root. The uikit root takes its size from the host: set a height here. */
  readonly className?: string
  readonly children: C
}

/**
 * An @effect/ui-kit ScrollArea, which measures the content and drives custom
 * scrollbars over a native scroller, drawn with @infonomic/uikit's
 * scroll-area classes. Drag the thumb, or focus it and use the keys.
 */
export const ScrollArea = <M, C extends View.Children<M>>(
  h: Html.H<M>,
  options: ScrollAreaOptions<M, C>
) =>
  KitScrollArea(h, {
    ...defined({ key: options.key }),
    view: (scrollArea) =>
      scrollArea
        .root(
          h.div.class(
            options.className === undefined
              ? scrollAreaClasses.root
              : `${scrollAreaClasses.root} ${options.className}`
          )
        )
        .children(
          scrollArea
            .viewport(h.div.class(scrollAreaClasses.viewport).attr('aria-label', options.label))
            .children(scrollArea.content(h.div).children(options.children)),
          scrollArea.scrollbar({
            element: h.div.class(scrollAreaClasses.scrollbar),
            thumb: h.div.class(scrollAreaClasses.thumb),
          }),
          scrollArea.corner(h.div.class(scrollAreaClasses.corner))
        ),
  })
