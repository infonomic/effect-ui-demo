import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { type ShimmerClassOptions, shimmerClasses } from '@infonomic/uikit/classes/shimmer'

export interface ShimmerOptions {
  /** `text` for a line, `circular` for an avatar, `rectangular` for a block. */
  readonly variant: NonNullable<ShimmerClassOptions['variant']>
  /** Any CSS length. */
  readonly width?: string
  /** Any CSS length. A text line takes its height from the uikit when left out. */
  readonly height?: string
}

/**
 * One @infonomic/uikit shimmer placeholder, sized inline. Placeholders are
 * decoration: hide the group that holds them from assistive technology and
 * label the loading region instead.
 */
export const Shimmer = <M>(h: Html.H<M>, options: ShimmerOptions) =>
  h.div.class(shimmerClasses.root({ variant: options.variant })).style({
    width: options.width,
    height: options.height,
  })

/** The uikit's shimmer container: holds a stack of placeholders, such as text lines. */
export const ShimmerGroup = <M, C extends View.Children<M>>(
  h: Html.H<M>,
  options: { readonly children: C }
) => h.div.class(shimmerClasses.container).children(options.children)
