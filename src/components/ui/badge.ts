import type { Html } from '@effect/ui/html'

import { type BadgeClassOptions, badgeClasses } from '@infonomic/uikit/classes/badge'

/**
 * An @infonomic/uikit badge: a short label or a count. Returns the builder,
 * so the caller adds the text and any attributes, such as an `aria-label` for
 * a bare count.
 */
export const Badge = <M>(h: Html.H<M>, options: BadgeClassOptions = {}) =>
  h.span.class(badgeClasses(options))
