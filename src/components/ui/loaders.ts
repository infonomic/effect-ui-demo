import type { Html } from '@effect/ui/html'

import { loaderEllipsisClasses, loaderEllipsisVariables } from '@infonomic/uikit/classes/ellipses'
import { loaderRingClasses, loaderRingVariables } from '@infonomic/uikit/classes/ring'
import { loaderSpinnerClasses, loaderSpinnerVariables } from '@infonomic/uikit/classes/spinner'

import { defined } from './defined.ts'

export interface LoaderOptions {
  /** What is loading, for assistive technology: `Loading` when left out. */
  readonly label?: string
  /** The loader's size: pixels, or any CSS length. The uikit's default when left out. */
  readonly size?: number | string
  /** The loader's colour, such as `var(--primary)`. The uikit's default when left out. */
  readonly color?: string
}

const times = (count: number) => Array.from({ length: count }, (_, index) => index)

const status = <M>(h: Html.H<M>, label: string | undefined) =>
  h.div.attr('role', 'status').attr('aria-label', label ?? 'Loading')

/** The uikit's ring loader: four arcs turning, sized and coloured by its CSS variables. */
export const LoaderRing = <M>(h: Html.H<M>, options: LoaderOptions = {}) =>
  status(h, options.label)
    .class(loaderRingClasses.root)
    .style(loaderRingVariables(defined({ size: options.size, color: options.color })))
    .children(times(4).map((index) => h.div.key(String(index)).class(loaderRingClasses.arc)))

/** The uikit's ellipsis loader: four dots, sized and coloured by its CSS variables. */
export const LoaderEllipsis = <M>(h: Html.H<M>, options: LoaderOptions = {}) =>
  status(h, options.label)
    .class(loaderEllipsisClasses.root)
    .style(loaderEllipsisVariables(defined({ size: options.size, color: options.color })))
    .children(times(4).map((index) => h.div.key(String(index)).class(loaderEllipsisClasses.dot)))

/** The uikit's spinner: twelve blades, sized and coloured by its CSS variables. */
export const LoaderSpinner = <M>(h: Html.H<M>, options: LoaderOptions = {}) =>
  status(h, options.label)
    .class(loaderSpinnerClasses.root)
    .style(loaderSpinnerVariables(defined({ size: options.size, color: options.color })))
    .children(
      times(12).map((index) =>
        h.div
          .key(String(index))
          .class(loaderSpinnerClasses.blade)
          .children(h.div.class(loaderSpinnerClasses.bladeInner))
      )
    )
