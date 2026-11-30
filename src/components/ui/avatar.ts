import type { Html } from '@effect/ui/html'
import { Avatar as KitAvatar } from '@effect/ui-kit'

import { avatarClasses } from '@infonomic/uikit/classes/avatar'

import { defined } from './defined.ts'

export interface AvatarOptions {
  readonly key?: string
  /** The person's name: the picture's alt text, and the initials' label. */
  readonly name: string
  /** Shown while the picture loads, when there is none, and when it fails. */
  readonly initials: string
  /** The picture's URL. Initials only when left out. */
  readonly src?: string
}

/**
 * An @effect/ui-kit Avatar drawn with @infonomic/uikit's avatar classes. The
 * kit loads the picture and shows the initials until it has. The uikit root
 * fills its box, so size it with a wrapper or a class on its container.
 */
export const Avatar = <M>(h: Html.H<M>, options: AvatarOptions) =>
  KitAvatar(h, {
    ...defined({ key: options.key }),
    props: defined({ src: options.src }),
    view: (avatar) =>
      avatar
        .root(h.span.class(avatarClasses.root))
        .children(
          avatar.image(h.img.class(avatarClasses.image).attr('alt', options.name)),
          avatar
            .fallback(h.span.class(avatarClasses.fallback))
            ?.attr('role', 'img')
            .attr('aria-label', options.name)
            .children(h.span.class(avatarClasses.text).children(options.initials))
        ),
  })
