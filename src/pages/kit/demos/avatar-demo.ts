import './avatar-demo.css'

import type { Html } from '@effect/ui/html'
import { Avatar } from '@effect/ui-kit'

import { avatarClasses } from '@infonomic/uikit/classes/avatar'

import { DemoPanel } from '../demo-panel.ts'

// An inline picture, so the demo makes no network request.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c3aed"/><stop offset="1" stop-color="#06b6d4"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="26" r="11" fill="#fff" fill-opacity=".9"/><path d="M12 60c3-12 11-18 20-18s17 6 20 18z" fill="#fff" fill-opacity=".9"/></svg>'
)}`

const people = [
  { id: 'picture', name: 'Ada Lovelace', initials: 'AL', src: picture },
  { id: 'initials', name: 'Grace Hopper', initials: 'GH', src: undefined },
  { id: 'broken', name: 'Alan Turing', initials: 'AT', src: 'data:image/png;base64,' },
] as const

/**
 * The Effect kit Avatar: it loads the picture and shows the initials while it
 * loads, when there is none, and when it fails (the third has a broken source).
 */
export const AvatarDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'avatar',
    title: 'Avatar',
    description: 'A loaded picture, initials with no picture, and initials for a broken one.',
    children: [
      h.div.class('demo-row').children(
        people.map((person) =>
          h.span
            .key(person.id)
            .class('demo-avatar')
            .children(
              Avatar(h, {
                key: person.id,
                props: person.src === undefined ? {} : { src: person.src },
                view: (avatar) =>
                  avatar
                    .root(h.span.class(avatarClasses.root))
                    .children(
                      avatar.image(h.img.class(avatarClasses.image).attr('alt', person.name)),
                      avatar
                        .fallback(h.span.class(avatarClasses.fallback))
                        ?.attr('role', 'img')
                        .attr('aria-label', person.name)
                        .children(h.span.class(avatarClasses.text).children(person.initials))
                    ),
              })
            )
        )
      ),
    ],
  })
